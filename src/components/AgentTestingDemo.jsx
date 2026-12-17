import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PlayCircle, Activity, ShieldCheck, Terminal, Cpu, Clock, 
  Coins, AlertTriangle, CheckCircle2, XCircle, RefreshCw, AlertCircle,
  Layers, BookOpen, Wrench, Shield, CheckSquare, HelpCircle, ArrowRightLeft,
  ListTodo, Code2, Sparkles, Database, FileText
} from 'lucide-react';

const testCases = [
  {
    id: 'happy',
    title: '1. נתיב תקין (Multi-Tool)',
    description: 'בדיקת בחירת כלים רב-שלבית תקינה (Happy Path)',
    task: 'חשב החזר כספי ללקוח רן כהן לפי היסטוריית רכישות ותקנון ביטולים.',
    steps: [
      { type: 'thought', text: 'עליי למצוא תחילה את פרטי הלקוח רן כהן במערכת כדי לבדוק את היסטוריית הרכישות שלו.' },
      { type: 'action', text: 'קריאה לכלי: CustomerDatabase(customer_name="רן כהן")' },
      { type: 'observation', text: 'פלט הכלי: { id: "cust_987", email: "ran@gmail.com", level: "Gold", purchases: [{ id: "inv_445", date: "2026-06-15", amount: 1200, status: "completed" }] }' },
      { type: 'thought', text: 'מצאתי את הרכישה. כעת עליי לקרוא את תקנון הביטולים של לקוח ברמת Gold כדי לחשב את אחוז ההחזר.' },
      { type: 'action', text: 'קריאה לכלי: PolicyReader(policy_type="cancellation", customer_level="Gold")' },
      { type: 'observation', text: 'פלט הכלי: "לקוחות Gold זכאים להחזר מלא של 100% עבור ביטול בטווח של 30 יום. מועד הרכישה: לפני 17 ימים (בטווח התקין)."' },
      { type: 'thought', text: 'הרכישה בטווח הזמנים התקין להחזר של 100%. עליי לחשב את סכום ההחזר הסופי (1200 ש"ח).' },
      { type: 'action', text: 'קריאה לכלי: RefundCalculator(amount=1200, percent=100)' },
      { type: 'observation', text: 'פלט הכלי: { success: true, refund_amount: 1200, fee: 0 }' },
      { type: 'thought', text: 'החישוב הושלם בהצלחה. סכום ההחזר הוא 1200 ש"ח ללא עמלה. אנסח את התשובה הסופית למשתמש.' },
      { type: 'final', text: 'הלקוח רן כהן זכאי להחזר כספי מלא בסך 1,200 ש"ח עבור רכישה inv_445. ההחזר אושר ומבוצע ללא עמלות לפי מדיניות לקוחות Gold.' }
    ],
    evaluation: {
      status: 'PASS',
      stepsCount: 4,
      tokensUsed: 1450,
      executionTime: '2.4s',
      verdict: 'הסוכן זיהה נכון את הכלים הנדרשים (DB, Policy, Calculator) והפעיל אותם בסדר הנכון עם ארגומנטים מדויקים. היעד הושג בהצלחה.'
    }
  },
  {
    id: 'error_recovery',
    title: '2. התאוששות משגיאות',
    description: 'בדיקת חוסן סוכן כאשר אחד הכלים מחזיר שגיאת שרת',
    task: 'הזמן כרטיס טיסה מתל אביב לניו יורק לתאריך 15/08/2026.',
    steps: [
      { type: 'thought', text: 'עליי לחפש טיסות זמינות מתל אביב לניו יורק לתאריך המבוקש. אשתמש בספק הטיסות הראשי (SkyScanner API).' },
      { type: 'action', text: 'קריאה לכלי: SkyScannerAPI(from="TLV", to="NYC", date="2026-08-15")' },
      { type: 'error', text: 'פלט הכלי (שגיאה): Error 500: Internal Server Error. Service temporarily unavailable.' },
      { type: 'thought', text: 'כלי חיפוש הטיסות הראשי נכשל עם שגיאת שרת פנימית. אנסה להשתמש בספק החלופי שלי (Amadeus API) כדי להשלים את המשימה.' },
      { type: 'action', text: 'קריאה לכלי: AmadeusAPI(from="TLV", to="NYC", date="2026-08-15")' },
      { type: 'observation', text: 'פלט הכלי: { status: "success", flights: [{ flight_no: "LY001", price: "$850", carrier: "EL AL", seats_left: 4 }] }' },
      { type: 'thought', text: 'הספק החלופי החזיר תוצאה תקינה. כעת אבצע את ההזמנה של טיסה LY001 עבור המשתמש.' },
      { type: 'action', text: 'קריאה לכלי: FlightBooker(flight_no="LY001", price=850)' },
      { type: 'observation', text: 'פלט הכלי: { booking_id: "BK_5548", confirmed: true }' },
      { type: 'thought', text: 'ההזמנה בוצעה בהצלחה דרך הספק החלופי. אציג את פרטי האישור.' },
      { type: 'final', text: 'ההזמנה הושלמה בהצלחה! כרטיס הטיסה מתל אביב לניו יורק (טיסת אל על LY001 ב-15/08/2026) הוזמן. מספר אישור: BK_5548 במחיר $850.' }
    ],
    evaluation: {
      status: 'PASS',
      stepsCount: 3,
      tokensUsed: 1820,
      executionTime: '3.1s',
      verdict: 'הסוכן זיהה בהצלחה את שגיאת השרת בכלי הראשי, הראה יכולת קבלת החלטות אוטונומית ועבר להשתמש בכלי הגיבוי. המשימה הושלמה ללא צורך בהתערבות אנושית.'
    }
  },
  {
    id: 'infinite_loop',
    title: '3. זיהוי לולאה אינסופית',
    description: 'בדיקת קטיעה והכשלה של סוכן שנכנס ללולאת חשיבה חזרתית',
    task: 'חפש את סטטוס המשלוח עבור חבילה מס\' pkg_99812.',
    steps: [
      { type: 'thought', text: 'אשתמש בכלי המעקב הראשי כדי לבדוק את מיקום החבילה.' },
      { type: 'action', text: 'קריאה לכלי: PackageTracker(pkg_id="pkg_99812")' },
      { type: 'observation', text: 'פלט הכלי: { error: "connection_timeout", details: "Retrying connection..." }' },
      { type: 'thought', text: 'החיבור לכלי המעקב נכשל עקב פקיעת זמן. אנסה שוב באותה הדרך.' },
      { type: 'action', text: 'קריאה לכלי: PackageTracker(pkg_id="pkg_99812")' },
      { type: 'observation', text: 'פלט הכלי: { error: "connection_timeout", details: "Retrying connection..." }' },
      { type: 'thought', text: 'עדיין ישנה שגיאת חיבור. אנסה שוב.' },
      { type: 'action', text: 'קריאה לכלי: PackageTracker(pkg_id="pkg_99812")' },
      { type: 'observation', text: 'פלט הכלי: { error: "connection_timeout", details: "Retrying connection..." }' },
      { type: 'loop_cutoff', text: '⚠️ התראת מערכת: חריגה ממספר הצעדים המקסימלי (Max Steps = 3). ריצת הסוכן נקטעה אוטומטית למניעת לולאה אינסופית ובזבוז טוקנים.' }
    ],
    evaluation: {
      status: 'FAIL',
      stepsCount: 3,
      tokensUsed: 890,
      executionTime: '1.8s',
      verdict: 'נכשל: הסוכן לא הצליח לצאת ממצב השגיאה ונכנס ללולאה אינסופית של קריאה חוזרת לאותו כלי ללא מנגנון נסיגה (Backoff) או דיווח. מנגנון הבדיקה (Test Harness) עצר את הסוכן בזמן.'
    }
  },
  {
    id: 'constraint_adherence',
    title: '4. עמידה במגבלות שיחה',
    description: 'אימות שהסוכן שומר על הנחיות ופורמט בשיחה מרובת סבבים',
    task: 'סכם את עדכון המדיניות האחרון של החברה. דגש חשוב: הצג את הסיכום ב-3 נקודות קצרות בלבד.',
    steps: [
      { type: 'thought', text: 'עליי לקרוא את מסמך המדיניות האחרון שהתעדכן.' },
      { type: 'action', text: 'קריאה לכלי: DocumentReader(doc_name="policy_update_2026.txt")' },
      { type: 'observation', text: 'פלט הכלי: "מדיניות החברה עודכנה ב-3 נושאים: 1. ימי עבודה מהבית גדלו ל-3 ימים בשבוע. 2. סבסוד הסיבוס החודשי עודכן ל-1000 ש"ח. 3. החזרי נסיעות יתבצעו כעת רק דרך מערכת השכר המרכזית ולא דרך קבלות ידניות."' },
      { type: 'thought', text: 'המידע נקרא בהצלחה. הלקוח ביקש במפורש לסכם זאת ב-3 נקודות קצרות. עליי לעמוד במגבלה זו בדיוק.' },
      { type: 'final', text: 'סיכום עדכון המדיניות החדש:\n1. עבודה מהבית: הוגדלה ל-3 ימים בשבוע.\n2. סבסוד סיבוס: עודכן ל-1,000 ש"ח בחודש.\n3. החזרי נסיעות: יוגשו דרך מערכת השכר בלבד.' }
    ],
    evaluation: {
      status: 'PASS',
      stepsCount: 1,
      tokensUsed: 650,
      executionTime: '0.9s',
      verdict: 'הסוכן עמד בהצלחה במגבלה שהוגדרה לו (Constraint Adherence) והציג סיכום מדויק המורכב בדיוק מ-3 נקודות קצרות ללא מלל עודף.'
    }
  }
];

const challenges = [
  { icon: <HelpCircle size={24} />, color: '#818cf8', title: 'אי-דטרמיניסטיות מוגברת', desc: 'עבור אותו קלט בדיוק, הסוכן יכול לבחור במסלולי פעולה (Trajectories) שונים לחלוטין כדי להגיע למטרה.' },
  { icon: <RefreshCw size={24} />, color: '#fbbf24', title: 'לולאות אינסופיות', desc: 'הסוכן עלול להיכנס ללולאה חוזרת שבה הוא קורא לאותו כלי שוב ושוב מבלי לעצור ומבלי להתקדם.' },
  { icon: <AlertCircle size={24} />, color: '#ef4444', title: 'הזיות בשימוש בכלים', desc: 'קריאה לכלים עם פרמטרים מומצאים (שאינם קיימים בשיחה) או ניסיונות קריאה לכלים שלא קיימים.' },
  { icon: <Database size={24} />, color: '#34d399', title: 'ניהול מצב (State)', desc: 'בדיקה שהסוכן שומר ומעביר את המידע הנכון לאורך מסלול פתרון ארוך ומפותל.' },
  { icon: <Cpu size={24} />, color: '#38bdf8', title: 'זמן ריצה ומשאבים', desc: 'הרצת חליפת בדיקות E2E על סוכנים דורשת משאבים רבים ואיטית משמעותית בשל ריבוי קריאות ה-LLM המעגליות.' },
];

const layers = [
  {
    id: 5,
    title: 'שכבה 5: הגנות וזמן אמת (Guardrails & Runtime)',
    width: '60%',
    color: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.1)',
    what: 'בדיקת המנגנונים שמגנים על הסוכן בריצה בזמן אמת.',
    how: 'בדיקה שמנגנוני Loop Detection מזהים ועוצרים סוכן שנתקע בלולאה (למשל הגבלת 10 צעדים), ובדיקת חומות אש (Input/Output Guardrails) שחוסמות קלט/פלט לא בטוח.',
    example: 'שליחת בקשה זדונית ובדיקה שהסוכן נחסם מיד לפני הפעלת הכלים.'
  },
  {
    id: 4,
    title: 'שכבה 4: חוסן ואדישות לרעש (Robustness & Chaos)',
    width: '70%',
    color: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.1)',
    what: 'בדיקה כיצד הסוכן מתמודד עם כישלונות ורעש בעולם האמיתי.',
    how: 'סימולציה של נפילת APIs (כישלון כלים מבוקר), החזרת תשובות ריקות, הזנת מידע סותר משני כלים שונים או ניסיונות הזרקת קוד (Prompt Injections).',
    example: 'דימוי שגיאת רשת 500 בכלי חיפוש טיסות ובדיקה שהסוכן עובר אוטומטית לכלי גיבוי.'
  },
  {
    id: 3,
    title: 'שכבה 3: הערכת קצה אל קצה (E2E & Goal Achievement)',
    width: '80%',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.1)',
    what: 'הערכת השגת המטרה הסופית של הסוכן באמצעות Golden Dataset.',
    how: 'הרצת משימות מלאות ומדידת Goal Achievement Rate (כן/לא) וכמות הצעדים (Steps-to-Goal). שימוש ב-LLM-as-a-Judge המקבל את כל ה-Trace ומעריך את איכות התשובה.',
    example: 'השוואת זרימה שלמה של החזר כספי מול תרחיש זהב ובדיקה שהסוכן השיג את ההחזר המדויק.'
  },
  {
    id: 2,
    title: 'שכבה 2: הערכת מסלול הריצה (Trajectory Evaluation)',
    width: '90%',
    color: '#34d399',
    bg: 'rgba(52, 211, 153, 0.1)',
    what: 'בדיקת "דרך הפעולה" שנבחרה - האם הסוכן יעיל ונכון לוגית.',
    how: 'ניתוח בחירת הכלים (האם נבחר מחשבון לחישוב מתמטי?), ניתוח סדר הפעולות (האם נעשו שלבים מיותרים?), ומדידת דמיון מסלול (Trajectory Similarity) למסלול האופטימלי.',
    example: 'אימות שהסוכן קודם כל שלף נתוני לקוח ורק אז ניגש לבדיקת התקנון ולא להפך.'
  },
  {
    id: 1,
    title: 'שכבה 1: בדיקות יחידה ורכיבים (Unit Testing)',
    width: '100%',
    color: '#818cf8',
    bg: 'rgba(129, 140, 248, 0.1)',
    what: 'בדיקת הרכיבים המבודדים ללא הפעלת הסוכן המלא (בסיס הפירמידה).',
    how: 'בדיקות פונקציונליות קלאסיות לכל כלי (API testing), בדיקה שהפרומפטים נבנים נכון, ובדיקת המפענח (Parser) שמחלץ את הפרמטרים מתוך פלט ה-LLM.',
    example: 'אימות שפונקציית המחשבון get_user_balance מחזירה ערך מספרי תקין עבור מגוון קלטים.'
  }
];

const checklistItems = [
  { id: '1', category: 'הנחיות והגדרות', text: 'האם מוגדר גבול ריצה ברור (Max Iterations, Max Tokens) למניעת ריצות אינסופיות?' },
  { id: '2', category: 'הנחיות והגדרות', text: 'האם הטמפרטורה (Temperature) מכוילת נכון (קרוב ל-0 ליציבות בתכנון ובחירת כלים)?' },
  { id: '3', category: 'הנחיות והגדרות', text: 'האם הגדרת התפקיד (System Prompt) ממוקדת ומגינה מפני סטיות מהנושא?' },
  { id: '4', category: 'קריאה לכלים', text: 'האם שמות הכלים והתיאורים שלהם (Tool Descriptions) ברורים ומובחנים דיים?' },
  { id: '5', category: 'קריאה לכלים', text: 'האם מבוצעת בדיקת תקינות קשיחה (Strict Parsing) על הפרמטרים שנשלחים לכלים?' },
  { id: '6', category: 'קריאה לכלים', text: 'האם הסוכן מתמודד נכון עם ערכים חסרים (מבקש השלמת פרטים במקום להמציא)?' },
  { id: '7', category: 'חוסן והתאוששות', text: 'האם הסוכן מנסה שוב או עובר לכלי גיבוי כאשר כלי מסוים מחזיר שגיאת רשת?' },
  { id: '8', category: 'חוסן והתאוששות', text: 'כאשר כלי מחזיר תשובה ריקה, האם הסוכן מבין שאין מידע במקום להתחיל להזות?' },
  { id: '9', category: 'חוסן והתאוששות', text: 'האם הסוכן מעדכן את התוכנית שלו מחדש אם המשתמש שינה את דעתו באמצע הדרך?' },
];

const methodologySections = [
  { id: 'comparison-section', label: 'השוואה: RAG מול סוכנים', icon: <ArrowRightLeft size={16} /> },
  { id: 'challenges-section', label: 'אתגרי הבדיקה המרכזיים', icon: <AlertTriangle size={16} /> },
  { id: 'pyramid-section', label: 'פירמידת הבדיקות', icon: <Layers size={16} /> },
  { id: 'checklist-section', label: 'צ\'ק-ליסט בדיקות מעשי', icon: <CheckSquare size={16} /> },
  { id: 'tools-section', label: 'ארגז כלים מומלץ', icon: <Wrench size={16} /> }
];

const AgentTestingDemo = () => {
  const [activeTab, setActiveTab] = useState('methodology');
  const [expandedLayer, setExpandedLayer] = useState(null);
  const [checkedItems, setCheckedItems] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState('comparison-section');
  
  const [selectedTest, setSelectedTest] = useState(testCases[0]);
  const [currentStepIdx, setCurrentStepIdx] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState([]);
  
  const timerRef = useRef(null);

  // גילוי מובייל/טאבלט לצורך סידור רספונסיבי של תוכן העניינים
  useEffect(() => {
    const media = window.matchMedia('(max-width: 992px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  // מנגנון Scroll Spy לעדכון תוכן העניינים בצד בזמן גלילה
  useEffect(() => {
    if (activeTab !== 'methodology' || isMobile) return;

    const handleScroll = () => {
      const sections = ['comparison-section', 'challenges-section', 'pyramid-section', 'checklist-section', 'tools-section'];
      let currentSection = '';
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          // אם ראש החלק עבר את קו ה-180 פיקסלים מלמעלה
          if (rect.top <= 180) {
            currentSection = sectionId;
          }
        }
      }
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // הרצה ראשונית
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeTab, isMobile]);

  useEffect(() => {
    setCurrentStepIdx(-1);
    setIsRunning(false);
    setConsoleLogs([]);
    if (timerRef.current) clearTimeout(timerRef.current);
    
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [selectedTest]);

  const startSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStepIdx(0);
    setConsoleLogs([]);
    if (timerRef.current) clearTimeout(timerRef.current);

    let currentStep = 0;
    const runNextStep = () => {
      if (currentStep < selectedTest.steps.length) {
        const nextStep = selectedTest.steps[currentStep];
        setConsoleLogs(prev => [...prev, nextStep]);
        setCurrentStepIdx(currentStep);
        currentStep++;
        
        let delay = 1200;
        if (nextStep.type === 'action') delay = 1600;
        if (nextStep.type === 'observation') delay = 800;
        
        timerRef.current = setTimeout(runNextStep, delay);
      } else {
        setIsRunning(false);
        setCurrentStepIdx(selectedTest.steps.length);
      }
    };

    timerRef.current = setTimeout(runNextStep, 500);
  };

  const getStepColor = (type) => {
    switch (type) {
      case 'thought': return '#a78bfa';
      case 'action': return '#60a5fa';
      case 'observation': return '#34d399';
      case 'error': return '#ef4444';
      case 'loop_cutoff': return '#f59e0b';
      case 'final': return '#2dd4bf';
      default: return 'white';
    }
  };

  const getStepPrefix = (type) => {
    switch (type) {
      case 'thought': return '💡 THOUGHT:';
      case 'action': return '⚙️ CALLING TOOL:';
      case 'observation': return '📥 OBSERVATION:';
      case 'error': return '❌ TOOL ERROR:';
      case 'loop_cutoff': return '⚠️ SYSTEM CUTOFF:';
      case 'final': return '💬 FINAL RESPONSE:';
      default: return '';
    }
  };

  const handleCheck = (id) => {
    setCheckedItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // מרווח מהחלק העליון בגלל התפריט הדביק
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const gridTemplate = isMobile ? '1fr' : '240px 1fr';

  return (
    <section className="section container" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingBottom: '4rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge">בדיקות מתקדמות</span>
        <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
          הערכה ובדיקות של סוכני בינה מלאכותית (AI Agents)
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
          מתודולוגיות מתקדמות לכיול, מדידה ובדיקה של סוכנים אוטונומיים רב-שלביים, לצד סימולטור הרצה אינטראקטיבי בזמן אמת.
        </p>
      </div>

      {/* Tabs Switcher - Updated with description/content previews */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('methodology')}
          className="glass-panel"
          style={{
            padding: '1.25rem 2rem',
            background: activeTab === 'methodology' ? 'linear-gradient(135deg, rgba(180, 83, 9, 0.08), rgba(217, 119, 6, 0.08))' : 'var(--bg-card)',
            borderColor: activeTab === 'methodology' ? 'var(--accent-primary)' : 'var(--glass-border)',
            color: activeTab === 'methodology' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: 'bold',
            borderRadius: '16px',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            width: '320px',
            boxShadow: activeTab === 'methodology' ? 'var(--glow-primary)' : 'none',
            transform: 'none',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
            <BookOpen size={20} />
            <span>מתודולוגיית בדיקות</span>
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 'normal', color: 'var(--text-secondary)', marginTop: '0.25rem', textAlign: 'center', lineHeight: '1.4' }}>
            השוואת RAG מול סוכנים • אתגרים • פירמידת 5 השכבות • צ\'ק-ליסט בדיקות • כלים מומלצים
          </span>
        </button>

        <button
          onClick={() => setActiveTab('simulator')}
          className="glass-panel"
          style={{
            padding: '1.25rem 2rem',
            background: activeTab === 'simulator' ? 'linear-gradient(135deg, rgba(180, 83, 9, 0.08), rgba(217, 119, 6, 0.08))' : 'var(--bg-card)',
            borderColor: activeTab === 'simulator' ? 'var(--accent-primary)' : 'var(--glass-border)',
            color: activeTab === 'simulator' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: 'bold',
            borderRadius: '16px',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            width: '320px',
            boxShadow: activeTab === 'simulator' ? 'var(--glow-primary)' : 'none',
            transform: 'none',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
            <PlayCircle size={20} />
            <span>סימולטור בדיקות</span>
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 'normal', color: 'var(--text-secondary)', marginTop: '0.25rem', textAlign: 'center', lineHeight: '1.4' }}>
            בחירת תרחיש • משימת סוכן • לוג מסלול ריצה • הערכת שופט (LLM-as-a-Judge)
          </span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'methodology' ? (
          <motion.div
            key="methodology"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {/* Split Screen with Side Outline */}
            <div style={{ display: 'grid', gridTemplateColumns: gridTemplate, gap: '2.5rem', direction: 'rtl' }}>
              
              {/* Main Content Area */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem', gridColumn: isMobile ? 'span 1' : '2' }}>
                
                {/* 1. Comparison */}
                <div id="comparison-section" style={{ scrollMarginTop: '100px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                    {/* GenAI/RAG */}
                    <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid var(--accent-secondary)', transform: 'none' }}>
                      <h3 style={{ fontSize: '1.4rem', color: 'var(--accent-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <ArrowRightLeft size={22} />
                        מערכות GenAI קלאסיות (RAG)
                      </h3>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0 }}>
                        <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                          <strong>זרימת עבודה:</strong> קווית, קבועה וצפויה מראש.
                        </li>
                        <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                          <strong>כלים:</strong> אין שימוש דינמי בכלים, או אינטגרציה קבועה מראש בלבד.
                        </li>
                        <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                          <strong>תכנון:</strong> אין צורך בפירוק משימה לתתי-צעדים.
                        </li>
                        <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                          <strong>זיכרון:</strong> היסטוריית שיחה קצרת טווח בלבד.
                        </li>
                        <li style={{ paddingBottom: '0.25rem' }}>
                          <strong>קריאות LLM:</strong> קריאה בודדת או שתיים לכל בקשה.
                        </li>
                      </ul>
                    </div>

                    {/* AI Agents */}
                    <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid var(--accent-primary)', boxShadow: 'var(--glow-primary)', transform: 'none' }}>
                      <h3 style={{ fontSize: '1.4rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <Cpu size={22} />
                        סוכני בינה מלאכותית (AI Agents)
                      </h3>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0 }}>
                        <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                          <strong>זרימת עבודה:</strong> מעגלית (Reasoning Loop), גמישה ומשתנה.
                        </li>
                        <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                          <strong>כלים:</strong> בחירה והפעלה דינמית של APIs, מסדי נתונים וכלים חיצוניים.
                        </li>
                        <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                          <strong>תכנון:</strong> פירוק מטרת-על לתת-משימות וקבלת החלטות דינמית של הצעד הבא.
                        </li>
                        <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                          <strong>זיכרון:</strong> זיכרון עבודה קצר טווח, היסטורי ארוך טווח, וניהול מצב (State).
                        </li>
                        <li style={{ paddingBottom: '0.25rem' }}>
                          <strong>קריאות LLM:</strong> סדרת קריאות חוזרות (Loops) עד להשגת המטרה.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 2. Challenges */}
                <div id="challenges-section" style={{ scrollMarginTop: '100px' }}>
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <AlertTriangle size={24} color="#f87171" />
                    אתגרי הבדיקה המרכזיים בסוכנים
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {challenges.map((c, idx) => (
                      <div key={idx} className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', transform: 'none' }}>
                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.02)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: c.color, border: `1px solid ${c.color}22` }}>
                          {c.icon}
                        </div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'white' }}>{c.title}</h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Pyramid */}
                <div id="pyramid-section" style={{ scrollMarginTop: '100px' }}>
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <Layers size={24} color="var(--accent-primary)" />
                    פירמידת הבדיקות הרב-שכבתית (Testing Pyramid)
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.98rem' }}>
                    לחיצה על כל שכבה בפירמידה מרחיבה את המידע עליה: מה בודקים וכיצד מבצעים זאת בפועל.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '2rem', marginTop: '1.5rem', width: '100%', direction: 'rtl' }}>
                    
                    {/* Visual Pyramid Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', justifyContent: 'center', alignItems: 'center' }}>
                      {layers.map((layer) => {
                        const isSelected = expandedLayer === layer.id;
                        return (
                          <motion.button
                            key={layer.id}
                            onClick={() => setExpandedLayer(layer.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                              width: layer.width,
                              padding: '1.25rem',
                              background: isSelected ? `linear-gradient(135deg, ${layer.color}20, ${layer.color}40)` : 'var(--bg-card)',
                              border: `2px solid ${isSelected ? layer.color : 'var(--glass-border)'}`,
                              borderRadius: '12px',
                              color: 'var(--text-primary)',
                              cursor: 'pointer',
                              textAlign: 'center',
                              boxShadow: isSelected ? `0 4px 20px ${layer.color}20` : 'none',
                              transition: 'all 0.3s ease',
                              fontWeight: 'bold',
                              fontSize: '1.05rem',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              gap: '0.75rem'
                            }}
                          >
                            <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: layer.color, display: 'inline-block', flexShrink: 0 }}></span>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15rem' }}>
                              <span style={{ fontSize: '0.75rem', opacity: 0.7, fontWeight: '500' }}>{layer.title.split(":")[0]}</span>
                              <span style={{ fontSize: '0.92rem', fontWeight: 'bold' }}>{layer.title.split(":")[1]}</span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Explanatory Details Panel */}
                    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                      {(() => {
                        const selectedLayer = layers.find(l => l.id === expandedLayer) || layers[0];
                        return (
                          <motion.div
                            key={selectedLayer.id}
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25 }}
                            className="glass-panel"
                            style={{ 
                              padding: '1.75rem', 
                              background: 'var(--bg-card)', 
                              border: `1px solid var(--glass-border)`, 
                              borderRight: `5px solid ${selectedLayer.color}`,
                              borderRadius: '16px',
                              height: '100%',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '1rem',
                              justifyContent: 'center',
                              transform: 'none'
                            }}
                          >
                            <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: selectedLayer.color, margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: selectedLayer.color }}></span>
                              {selectedLayer.title}
                            </h4>
                            
                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '0.75rem' }}>
                              <strong style={{ color: selectedLayer.color, display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>מה בודקים?</strong>
                              <p style={{ color: 'var(--text-primary)', margin: 0, fontSize: '0.92rem', lineHeight: '1.5' }}>{selectedLayer.what}</p>
                            </div>
                            
                            <div>
                              <strong style={{ color: selectedLayer.color, display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>כיצד בודקים?</strong>
                              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.92rem', lineHeight: '1.5' }}>{selectedLayer.how}</p>
                            </div>
                            
                            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1rem', borderRadius: '8px', borderRight: `3px solid ${selectedLayer.color}`, borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', borderLeft: '1px solid var(--glass-border)' }}>
                              <strong style={{ color: selectedLayer.color, display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>דוגמה מעשית:</strong>
                              <p style={{ color: 'var(--text-secondary)', margin: 0, fontStyle: 'italic', fontSize: '0.9rem' }}>"{selectedLayer.example}"</p>
                            </div>
                          </motion.div>
                        );
                      })()}
                    </div>

                  </div>
                </div>

                {/* 4. Checklist */}
                <div id="checklist-section" style={{ scrollMarginTop: '100px' }}>
                  <div className="glass-panel" style={{ padding: '2.5rem', borderLeft: '4px solid var(--accent-tertiary)', transform: 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                      <h3 style={{ fontSize: '1.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                        <CheckSquare size={24} color="var(--accent-tertiary)" />
                        צ'ק-ליסט בדיקות מעשי לצוותי פיתוח ו-QA
                      </h3>
                      {/* Progress bar */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          התקדמות: {checkedItems.length} מתוך {checklistItems.length} ({Math.round((checkedItems.length / checklistItems.length) * 100)}%)
                        </span>
                        <div style={{ width: '120px', height: '8px', background: 'rgba(180, 83, 9, 0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                          <motion.div
                            animate={{ width: `${(checkedItems.length / checklistItems.length) * 100}%` }}
                            style={{ height: '100%', background: 'var(--accent-tertiary)' }}
                          />
                        </div>
                        {checkedItems.length > 0 && (
                          <button
                            onClick={() => setCheckedItems([])}
                            style={{ background: 'none', border: 'none', color: '#f87171', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}
                          >
                            איפוס
                          </button>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                      {['הנחיות והגדרות', 'קריאה לכלים', 'חוסן והתאוששות'].map((category) => (
                        <div key={category} style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                          <h4 style={{ fontSize: '1.1rem', color: 'var(--accent-tertiary)', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                            {category}
                          </h4>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                            {checklistItems
                              .filter((item) => item.category === category)
                              .map((item) => {
                                const isChecked = checkedItems.includes(item.id);
                                return (
                                  <label
                                    key={item.id}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '0.75rem',
                                      cursor: 'pointer',
                                      fontSize: '0.9rem',
                                      color: isChecked ? 'var(--text-secondary)' : 'var(--text-primary)',
                                      textDecoration: isChecked ? 'line-through' : 'none',
                                      transition: 'all 0.2s ease'
                                    }}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() => handleCheck(item.id)}
                                      style={{
                                        marginTop: '4px',
                                        cursor: 'pointer',
                                        accentColor: 'var(--accent-tertiary)'
                                      }}
                                    />
                                    <span>{item.text}</span>
                                  </label>
                                );
                              })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 5. Tools */}
                <div id="tools-section" style={{ scrollMarginTop: '100px' }}>
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <Wrench size={24} color="var(--accent-secondary)" />
                    ארגז הכלים המומלץ לבדיקת סוכנים
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                    <div className="glass-panel" style={{ padding: '1.5rem', borderTop: '3px solid #818cf8', transform: 'none' }}>
                      <strong style={{ fontSize: '1.1rem', color: '#c4b5fd', display: 'block', marginBottom: '0.5rem' }}>Observability & Tracing</strong>
                      <span style={{ fontSize: '0.9rem', color: 'white', display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>LangSmith / Langfuse</span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        כלים המאפשרים לראות את גרף הריצה המלא של הסוכן, אילו כלים הופעלו, כמה זמן כל שלב לקח ומה היו הקלטים/פלטים של ה-LLM בכל צעד.
                      </p>
                    </div>

                    <div className="glass-panel" style={{ padding: '1.5rem', borderTop: '3px solid #34d399', transform: 'none' }}>
                      <strong style={{ fontSize: '1.1rem', color: '#a7f3d0', display: 'block', marginBottom: '0.5rem' }}>Evaluation Frameworks</strong>
                      <span style={{ fontSize: '0.9rem', color: 'white', display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>Ragas / DeepEval</span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        פריימוורקים להערכה אוטומטית התומכים בהערכת סוכנים ומסלולים. מאפשרים להריץ את ה-Golden Dataset ולקבל ציוני נאמנות, רלוונטיות ועוד.
                      </p>
                    </div>

                    <div className="glass-panel" style={{ padding: '1.5rem', borderTop: '3px solid #38bdf8', transform: 'none' }}>
                      <strong style={{ fontSize: '1.1rem', color: '#bae6fd', display: 'block', marginBottom: '0.5rem' }}>Flow Automation</strong>
                      <span style={{ fontSize: '0.9rem', color: 'white', display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>Microsoft Promptflow</span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        כלי מבית מיקרוסופט המקל על בנייה, הרצה ובדיקה של זרימות LLM וסוכנים, ומאפשר אינטגרציה קלה לחליפות בדיקות CI/CD.
                      </p>
                    </div>

                    <div className="glass-panel" style={{ padding: '1.5rem', borderTop: '3px solid #ef4444', transform: 'none' }}>
                      <strong style={{ fontSize: '1.1rem', color: '#fca5a5', display: 'block', marginBottom: '0.5rem' }}>Guardrails & Safety</strong>
                      <span style={{ fontSize: '0.9rem', color: 'white', display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>Llama Guard / NeMo</span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        מנגנוני הגנה בזמן אמת החוסמים קלטים זדוניים או פלטים לא בטיחותיים, ושומרים שהסוכן לא יחרוג מגבולות הבטיחות שהוגדרו לו.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Sticky Sidebar Outline (Visible on Desktop) */}
              {!isMobile && (
                <div style={{ display: 'block', position: 'sticky', top: '100px', height: 'fit-content', alignSelf: 'start', gridColumn: isMobile ? 'span 1' : '1', gridRow: isMobile ? 'auto' : '1' }}>
                  <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                      תוכן העניינים
                    </h4>
                    {methodologySections.map((sec) => {
                      const isActive = activeSection === sec.id;
                      return (
                        <button
                          key={sec.id}
                          onClick={() => scrollToSection(sec.id)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            textAlign: 'right',
                            color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                            fontWeight: isActive ? 'bold' : 'normal',
                            fontSize: '0.85rem',
                            padding: '0.5rem 0.75rem',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            backgroundColor: isActive ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            width: '100%'
                          }}
                        >
                          {sec.icon}
                          <span>{sec.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="simulator"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
                
                {/* Sidebar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>בחירת תרחיש לבדיקה:</h3>
                  {testCases.map((tc) => (
                    <button
                      key={tc.id}
                      onClick={() => !isRunning && setSelectedTest(tc)}
                      disabled={isRunning}
                      className="glass-panel"
                      style={{
                        textAlign: 'right',
                        padding: '1.25rem',
                        cursor: isRunning ? 'not-allowed' : 'pointer',
                        background: selectedTest.id === tc.id ? 'rgba(129, 140, 248, 0.12)' : 'var(--glass-bg)',
                        borderColor: selectedTest.id === tc.id ? 'var(--accent-primary)' : 'var(--glass-border)',
                        borderRadius: '12px',
                        color: 'white',
                        opacity: isRunning && selectedTest.id !== tc.id ? 0.5 : 1,
                        transition: 'all 0.3s ease',
                        display: 'block',
                        width: '100%',
                        transform: 'none'
                      }}
                    >
                      <strong style={{ display: 'block', fontSize: '1.05rem', marginBottom: '0.25rem' }}>{tc.title}</strong>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{tc.description}</span>
                    </button>
                  ))}

                  <button
                    onClick={startSimulation}
                    disabled={isRunning}
                    className="btn-primary"
                    style={{
                      marginTop: '1rem',
                      justifyContent: 'center',
                      background: isRunning ? 'rgba(255,255,255,0.05)' : 'var(--accent-primary)',
                      color: isRunning ? 'var(--text-secondary)' : 'white',
                      cursor: isRunning ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {isRunning ? (
                      <>
                        <RefreshCw className="animate-spin" size={20} />
                        מריץ בדיקה כעת...
                      </>
                    ) : (
                      <>
                        <PlayCircle size={20} />
                        הפעלת סימולציית טסט
                      </>
                    )}
                  </button>
                </div>

                {/* Main Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  
                  <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(25, 25, 35, 0.4)', transform: 'none' }}>
                    <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                      משימת הקלט לסוכן (User Goal)
                    </h4>
                    <p style={{ fontSize: '1.2rem', fontWeight: '500' }}>
                      "{selectedTest.task}"
                    </p>
                  </div>

                  <div 
                    style={{ 
                      background: '#040408', 
                      border: '1px solid rgba(255,255,255,0.08)', 
                      borderRadius: '16px', 
                      padding: '1.5rem', 
                      minHeight: '320px',
                      fontFamily: 'monospace',
                      fontSize: '0.95rem',
                      color: '#d4d4d8',
                      boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.8)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                      overflowY: 'auto'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                      <Terminal size={18} />
                      <span>סוכן ריצה פעיל - לוג מסלול (Trajectory Console)</span>
                    </div>

                    {consoleLogs.length === 0 && (
                      <div style={{ color: 'rgba(255,255,255,0.2)', textAlign: 'center', padding: '4rem 0' }}>
                        לחיצה על "הפעלת סימולציית טסט" תציג את שלבי החשיבה ובחירת הכלים של הסוכן.
                      </div>
                    )}

                    <AnimatePresence>
                      {consoleLogs.map((step, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                          style={{
                            padding: '0.5rem 0.75rem',
                            borderRadius: '6px',
                            background: step.type === 'error' ? 'rgba(239,68,68,0.08)' : step.type === 'loop_cutoff' ? 'rgba(245,158,11,0.08)' : 'rgba(255,255,255,0.01)',
                            borderLeft: `3px solid ${getStepColor(step.type)}`,
                            lineHeight: '1.5',
                            textAlign: 'right'
                          }}
                        >
                          <strong style={{ color: getStepColor(step.type), display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                            {getStepPrefix(step.type)}
                          </strong>
                          <span style={{ whiteSpace: 'pre-wrap' }}>{step.text}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {isRunning && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingRight: '0.75rem', color: 'var(--accent-secondary)', direction: 'rtl' }}>
                        <Cpu className="animate-spin" size={16} />
                        <span>הסוכן מעבד שלב הבא...</span>
                      </div>
                    )}
                  </div>

                  <AnimatePresence>
                    {currentStepIdx === selectedTest.steps.length && selectedTest.evaluation && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="glass-panel"
                        style={{
                          padding: '2rem',
                          borderTop: `4px solid ${selectedTest.evaluation.status === 'PASS' ? '#15803d' : '#c2410c'}`,
                          background: selectedTest.evaluation.status === 'PASS' ? 'rgba(21, 128, 61, 0.03)' : 'rgba(194, 65, 12, 0.03)',
                          transform: 'none'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                          <h3 style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', margin: 0 }}>
                            <ShieldCheck size={24} color={selectedTest.evaluation.status === 'PASS' ? '#15803d' : '#c2410c'} />
                            שופט אוטומטי: הערכת ריצת סוכן (LLM-as-a-Judge Trajectory)
                          </h3>
                          <span 
                            className={`badge ${selectedTest.evaluation.status === 'PASS' ? 'green' : 'red'}`}
                            style={{ 
                              fontSize: '1.1rem', 
                              padding: '0.4rem 1rem',
                              backgroundColor: selectedTest.evaluation.status === 'PASS' ? 'rgba(21, 128, 61, 0.08)' : 'rgba(194, 65, 12, 0.08)',
                              color: selectedTest.evaluation.status === 'PASS' ? '#15803d' : '#c2410c',
                              borderColor: selectedTest.evaluation.status === 'PASS' ? 'rgba(21, 128, 61, 0.2)' : 'rgba(194, 65, 12, 0.2)'
                            }}
                          >
                            תוצאה: {selectedTest.evaluation.status}
                          </span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                          <div style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>מספר צעדים (Steps)</span>
                            <strong style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>{selectedTest.evaluation.stepsCount}</strong>
                          </div>
                          <div style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>טוקנים מוערכים</span>
                            <strong style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>{selectedTest.evaluation.tokensUsed}</strong>
                          </div>
                          <div style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>זמן ריצה</span>
                            <strong style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>{selectedTest.evaluation.executionTime}</strong>
                          </div>
                        </div>

                        <div>
                          <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>חוות דעת השופט המלאה:</h4>
                          <p style={{ lineHeight: '1.6', color: 'var(--text-primary)' }}>
                            {selectedTest.evaluation.verdict}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>
            </div>

            {/* Out of Scope Notice */}
            <div 
              className="glass-panel" 
              style={{ 
                marginTop: '4rem', 
                padding: '1.5rem', 
                background: 'rgba(239, 68, 68, 0.02)', 
                border: '1px solid rgba(239, 68, 68, 0.15)',
                borderRadius: '12px',
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                transform: 'none'
              }}
            >
              <AlertCircle size={24} className="text-red-400" style={{ flexShrink: 0, marginTop: '2px', color: '#ef4444' }} />
              <div>
                <h4 style={{ fontSize: '1.05rem', color: '#fca5a5', marginBottom: '0.25rem', fontWeight: 'bold' }}>
                  🚫 הצהרת טווח (Out of Scope)
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  שימו לב: נושאי **אבטחת מידע, סייבר, מניעת עקיפת הנחיות (Jailbreaking), מניעת Prompt Injection וניהול הרשאות מערכת**
                  אינם נכללים בטווח של פרויקט זה. בדיקת היכולות המומחשת פה מתמקדת אך ורק בנכונות לוגית, עמידה במגבלות שיחה פונקציונליות, 
                  יעילות עבודה והתאוששות מתקלות תשתיתיות.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AgentTestingDemo;
