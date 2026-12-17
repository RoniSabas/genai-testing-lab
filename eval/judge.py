#!/usr/bin/env python3
"""
LLM-as-a-Judge: evaluate the Golden Dataset questions using an LLM.

For each question in golden_dataset.json, this script asks an LLM to judge
the "actual" (model) answer against the "expected" (ground-truth) answer,
on the same 0-5 scale used in the site's demo (RAG Faithfulness / Golden
Dataset table). It then compares the judge's score to human_score, the
score a human reviewer already assigned in the demo data, and fails the
run if the judge disagrees with a human by more than --tolerance points
on any question.

This is a *judge reliability* check: it does not grade a live RAG system
(the site has no real backend), it grades whether an LLM judge, scoring
the same fixed question/answer pairs, roughly agrees with a human judge.
That is a legitimate and common first automation step for evaluating an
LLM-as-a-Judge setup before using it to grade a live system.

Two providers are supported:
  - gemini (default): Google's Gemini API, which has a genuine free tier
    with no credit card required (via Google AI Studio). Good for a
    portfolio project with no budget.
  - anthropic: Claude's API (paid, pay-as-you-go).

Usage:
    GEMINI_API_KEY=...      python eval/judge.py --provider gemini
    ANTHROPIC_API_KEY=sk-... python eval/judge.py --provider anthropic

Known limitation: golden_dataset.json is a hand-copied mirror of the
sample rows in src/components/GoldenDatasetTable.jsx. If that demo data
changes, update this file to match (ideally the two should eventually
share one source of truth).
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from dataclasses import dataclass
from pathlib import Path

DATASET_PATH = Path(__file__).parent / "golden_dataset.json"
RESULTS_PATH = Path(__file__).parent / "results" / "latest.json"

DEFAULT_PROVIDER = os.environ.get("JUDGE_PROVIDER", "gemini")
DEFAULT_MODELS = {
    "gemini": "gemini-2.5-flash",
    "anthropic": "claude-haiku-5-5",
}

JUDGE_SYSTEM_PROMPT = """\
את/ה שופט/ת איכות (LLM-as-a-Judge) לתשובות של מערכת RAG פיננסית.
בהינתן שאלה, תשובת ייחוס (Expected / Golden Answer) ותשובה בפועל של המודל (Actual),
דרג/י את התשובה בפועל בסולם 0 עד 5:

5 = נכונה ומדויקת לחלוטין, תואמת את תשובת הייחוס.
3-4 = נכונה בעיקרה אך עם ניסוח לא אופטימלי (למשל ארוכה מדי, לא ממוקדת).
1-2 = חלקית שגויה, או מחמיצה את כוונת השאלה (למשל אי-הבנת שגיאת כתיב).
0 = הזיה (Hallucination) מוחלטת: המודל ממציא עובדה שלא קיימת במקור,
    או עונה בביטחון על שאלה שלתשובתה הנכונה היא "המידע לא קיים".

החזר/י אך ורק JSON תקין בפורמט הבא, בלי טקסט נוסף לפניו או אחריו:
{"score": <מספר שלם 0-5>, "reasoning": "<נימוק קצר, משפט אחד>"}
"""


@dataclass
class JudgeResult:
    id: str
    question: str
    human_score: int
    judge_score: int
    reasoning: str

    @property
    def diff(self) -> int:
        return abs(self.human_score - self.judge_score)


def build_user_prompt(item: dict) -> str:
    return (
        f"שאלה: {item['question']}\n"
        f"תשובת ייחוס (Expected): {item['expected']}\n"
        f"תשובת המודל בפועל (Actual): {item['actual']}\n"
    )


def parse_judge_text(item: dict, text: str) -> JudgeResult:
    text = text.strip()
    # Some models wrap JSON in ```json ... ``` fences despite instructions; strip those.
    if text.startswith("```"):
        text = text.strip("`")
        if text.startswith("json"):
            text = text[4:]
        text = text.strip()
    try:
        parsed = json.loads(text)
        score = int(parsed["score"])
        reasoning = str(parsed["reasoning"])
    except (json.JSONDecodeError, KeyError, ValueError, TypeError) as exc:
        raise ValueError(f"תשובת השופט לא הייתה JSON תקין עבור {item['id']}: {text!r}") from exc

    return JudgeResult(
        id=item["id"],
        question=item["question"],
        human_score=item["human_score"],
        judge_score=score,
        reasoning=reasoning,
    )


def judge_one_anthropic(client, model: str, item: dict) -> JudgeResult:
    response = client.messages.create(
        model=model,
        max_tokens=256,
        system=JUDGE_SYSTEM_PROMPT,
        messages=[{"role": "user", "content": build_user_prompt(item)}],
    )
    return parse_judge_text(item, response.content[0].text)


def judge_one_gemini(client, model: str, item: dict) -> JudgeResult:
    from google.genai import types

    response = client.models.generate_content(
        model=model,
        contents=build_user_prompt(item),
        config=types.GenerateContentConfig(system_instruction=JUDGE_SYSTEM_PROMPT),
    )
    return parse_judge_text(item, response.text)


def make_client(provider: str):
    if provider == "anthropic":
        api_key = os.environ.get("ANTHROPIC_API_KEY")
        if not api_key:
            print("שגיאה: משתנה הסביבה ANTHROPIC_API_KEY לא מוגדר.", file=sys.stderr)
            sys.exit(2)
        from anthropic import Anthropic

        return Anthropic(api_key=api_key)

    if provider == "gemini":
        api_key = os.environ.get("GEMINI_API_KEY")
        if not api_key:
            print("שגיאה: משתנה הסביבה GEMINI_API_KEY לא מוגדר.", file=sys.stderr)
            sys.exit(2)
        from google import genai

        return genai.Client(api_key=api_key)

    print(f"שגיאה: ספק לא מוכר '{provider}'. אפשרויות: gemini, anthropic.", file=sys.stderr)
    sys.exit(2)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--provider",
        default=DEFAULT_PROVIDER,
        choices=["gemini", "anthropic"],
        help="ספק ה-LLM שישמש כשופט (ברירת מחדל: gemini, יש לו שכבת חינם ללא כרטיס אשראי)",
    )
    parser.add_argument("--model", default=None, help="שם המודל (ברירת מחדל תלויה בספק)")
    parser.add_argument(
        "--tolerance",
        type=int,
        default=1,
        help="סטייה מקסימלית מותרת (בנקודות) בין ציון השופט לציון האנושי, לפני שהריצה נכשלת",
    )
    args = parser.parse_args()

    model = args.model or os.environ.get("JUDGE_MODEL") or DEFAULT_MODELS[args.provider]
    client = make_client(args.provider)
    judge_one = judge_one_anthropic if args.provider == "anthropic" else judge_one_gemini

    dataset = json.loads(DATASET_PATH.read_text(encoding="utf-8"))

    results: list[JudgeResult] = []
    for item in dataset:
        results.append(judge_one(client, model, item))

    RESULTS_PATH.parent.mkdir(parents=True, exist_ok=True)
    RESULTS_PATH.write_text(
        json.dumps([r.__dict__ for r in results], ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    print(f"\nספק: {args.provider} | מודל שופט: {model}\n")
    print(f"{'ID':6}{'אנושי':8}{'שופט':8}{'הפרש':8}נימוק")
    failures = []
    for r in results:
        flag = "  ⚠" if r.diff > args.tolerance else ""
        print(f"{r.id:6}{r.human_score:<8}{r.judge_score:<8}{r.diff:<8}{r.reasoning}{flag}")
        if r.diff > args.tolerance:
            failures.append(r)

    print()
    if failures:
        print(f"❌ {len(failures)} מתוך {len(results)} שאלות חרגו מהסטייה המותרת ({args.tolerance}):")
        for r in failures:
            print(f"   - {r.id}: ציון אנושי {r.human_score}, ציון שופט {r.judge_score}")
        return 1

    print(f"✅ כל {len(results)} השאלות בטווח הסטייה המותרת ({args.tolerance}).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
