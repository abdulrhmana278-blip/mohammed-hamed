import { useState } from "react";
import {
  ArrowDown, ArrowLeft, ArrowUpLeft, Atom, BookOpen, Check, ChevronDown,
  CircleHelp, ClipboardCheck, FileText, GraduationCap, Mail,
  Menu, MoveLeft, Play, Sparkles, Target, Waves, X,
} from "lucide-react";

const WHATSAPP_NUMBER = "201026058975";
const WHATSAPP_DISPLAY = "0102 605 8975";
const WHATSAPP_TEXT = "السلام عليكم يا مستر محمد، جاي من الموقع وعايز أعرف عن الحصص";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
const CONTACT_EMAIL = "mohamedhamedh6@gmail.com";
const EMAIL_LINK = `mailto:${CONTACT_EMAIL}`;

type Grade = "first" | "second" | "third";

const grades: { id: Grade; numeral: string; name: string; eyebrow: string; note: string; color: string }[] = [
  { id: "first", numeral: "01", name: "أولى ثانوي", eyebrow: "بداية قوية", note: "افهم الأساسيات وابنِ طريقتك في الحل خطوة بخطوة.", color: "mint" },
  { id: "second", numeral: "02", name: "تانية ثانوي", eyebrow: "كمّل بثبات", note: "رتّب أفكارك واربط بين الدرس وتطبيقاته.", color: "coral" },
  { id: "third", numeral: "03", name: "تالتة ثانوي", eyebrow: "سنة الحسم", note: "تدريب منظّم على الفهم والمسائل والأفكار المتنوعة.", color: "blue" },
];

const features = [
  { icon: Play, title: "محاضرات مسجّلة", text: "ارجع للشرح في أي وقت، وامشِ مع الدروس بترتيب واضح.", className: "feature-mint" },
  { icon: ClipboardCheck, title: "امتحانات تفاعلية", text: "اختبر فهمك، جرّب أفكارًا مختلفة، واعرف الإجابة مع تفسيرها.", className: "feature-coral" },
  { icon: FileText, title: "مذكرات وملخصات", text: "مراجعة مركّزة وملفات PDF تساعدك ترتّب مذاكرتك.", className: "feature-blue" },
  { icon: Waves, title: "متابعة مستمرة", text: "خليك على تواصل، واسأل عن النقطة اللي وقفت معاك.", className: "feature-yellow" },
];

const faqs = [
  { question: "المنصة مناسبة لأي صفوف؟", answer: "المنصة موجّهة لطلاب أولى وتانية وتالتة ثانوي عام، وتقدر تختار صفك من الصفحة لتبدأ من المسار المناسب." },
  { question: "أسجّل حساب جديد منين؟", answer: "التسجيل والدخول هيفتحوا مع أول دفعة. دلوقتي تقدر تتواصل مع المستر على واتساب 0102 605 8975 أو الإيميل mohamedhamedh6@gmail.com وتحدد تفاصيل الحصص معاه." },
  { question: "هل المحاضرات والملخصات متاحة كلها الآن؟", answer: "المحتوى بيتجهّز دلوقتي. اللي متاح فورًا هو التواصل المباشر مع المستر على واتساب للاستفسار عن المتاح في مسارك، وروابط المحاضرات وملفات PDF هتظهر هنا أول ما تكون جاهزة." },
  { question: "هل أقدر أذاكر من الموبايل؟", answer: "نعم، صُممت الصفحة لتعمل على الهاتف والكمبيوتر، ويمكنك متابعة الأقسام واختيار صفك من أي شاشة." },
  { question: "أتواصل مع المستر إزاي؟", answer: "واتساب 0102 605 8975، أو إيميل mohamedhamedh6@gmail.com. أزرار الواتساب في الصفحة بتفتح المحادثة برسالة جاهزة، وتقدر تكتب فيها سؤالك." },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.7" />
        <ellipse cx="24" cy="24" rx="21" ry="8.3" stroke="currentColor" strokeWidth="1.5" transform="rotate(-35 24 24)" />
        <circle cx="36.7" cy="11.7" r="3.4" fill="currentColor" />
        <path d="M16 25.5c3.5-7.3 6.1 7.4 9.6 0 1.7-3.5 3.7-3.5 6-1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function PhysicsIllustration() {
  return (
    <div className="physics-board" aria-label="رسم توضيحي لموجة ومعادلات فيزيائية">
      <div className="board-topline"><span className="board-live"><i /> رحلة الفهم تبدأ من هنا</span><span className="board-coordinate">PHYSICS · 01</span></div>
      <div className="board-orbit orbit-one" /><div className="board-orbit orbit-two" />
      <div className="formula formula-main"><span>قانون الحركة</span><strong>F = m × a</strong></div>
      <div className="formula formula-small formula-left"><span>السرعة</span><strong>v = d / t</strong></div>
      <div className="formula formula-small formula-bottom"><span>الشغل</span><strong>W = F · d</strong></div>
      <svg className="wave-graphic" viewBox="0 0 440 150" role="img" aria-label="موجة جيبية توضح الحركة الدورية">
        <defs><linearGradient id="waveGradient" x1="0" x2="1"><stop stopColor="#55D7BA" /><stop offset="1" stopColor="#F3B76C" /></linearGradient></defs>
        <path className="wave-grid" d="M0 38H440M0 75H440M0 112H440M55 0V150M165 0V150M275 0V150M385 0V150" />
        <path className="wave-path wave-back" d="M0 75 C35 75 35 25 72 25 S108 125 146 125 183 25 220 25 256 125 293 125 330 25 367 25 405 75 440 75" />
        <path className="wave-path" d="M0 75 C35 75 35 25 72 25 S108 125 146 125 183 25 220 25 256 125 293 125 330 25 367 25 405 75 440 75" />
        <circle cx="220" cy="25" r="4" fill="#F3B76C" />
      </svg>
      <div className="board-axis"><span>الفكرة</span><span className="axis-line" /><span>التطبيق</span><span className="axis-arrow">←</span></div>
      <div className="board-stamp"><Atom size={15} /><span>نفهمها<br />مش نحفظها</span></div>
      <div className="board-footer"><span>شرح مبسّط</span><span>حلّ خطوة بخطوة</span><span>أفكار متنوعة</span></div>
    </div>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.19-.24-.57-.48-.5-.66-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45s1.06 2.84 1.2 3.04c.15.2 2.07 3.17 5.02 4.44.7.3 1.25.48 1.68.62.7.22 1.34.19 1.85.12.55-.08 1.75-.71 2-1.4.25-.7.25-1.28.17-1.4-.07-.12-.27-.2-.57-.35z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.25-4.36c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z" />
    </svg>
  );
}

export default function Home() {
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);
  const activeGrade = grades.find((grade) => grade.id === selectedGrade) ?? null;

  const chooseGrade = (grade: Grade) => {
    setSelectedGrade(grade);
    setMobileMenu(false);
  };
  const quizOptions = ["٠٫٥ متر/ثانية", "١ متر/ثانية", "٢ متر/ثانية", "٣٠ متر/ثانية"];

  return (
    <div className="site-shell" dir="rtl">
      <div className="announcement-bar"><Sparkles size={14} /><span>فيزياء الثانوية العامة بطريقة أقرب ليك</span><span className="announcement-separator">·</span><span>من أول الفكرة لحد الحل</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="مستر محمد حامد — الرئيسية"><BrandMark /><span className="brand-copy"><strong>مستر محمد حامد</strong><small>فيزياء الثانوية العامة</small></span></a>
        <nav className={mobileMenu ? "main-nav nav-open" : "main-nav"} aria-label="التنقل الرئيسي">
          <a href="#path" onClick={() => setMobileMenu(false)}>مسارات الصفوف</a><a href="#features" onClick={() => setMobileMenu(false)}>محتوى المنصة</a><a href="#practice" onClick={() => setMobileMenu(false)}>جرّب سؤال</a><a href="#faq" onClick={() => setMobileMenu(false)}>أسئلة شائعة</a>
        </nav>
        <div className="header-actions"><a className="header-whatsapp" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label={`تواصل على واتساب ${WHATSAPP_DISPLAY}`}><WhatsAppIcon size={19} /></a><a className="header-login" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">دخول الطالب</a><a className="header-cta" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">ابدأ رحلتك <ArrowUpLeft size={16} /></a></div>
        <button className="mobile-menu-button" type="button" aria-label={mobileMenu ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={mobileMenu} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> منصة الأستاذ محمد حامد <span className="eyebrow-line" /> للثانوية العامة</div>
            <h1>الفيزياء مش<br /><span className="headline-mark">حفظ معادلات.</span><br />دي فهم <em>بيوصّلك</em> للحل.</h1>
            <p className="hero-description">شرح مبسّط بالنظام الحديث، أفكار متنوعة على المسائل، ومتابعة تخليك فاهم كل خطوة — مش بترددها وخلاص.</p>
            <div className="hero-actions"><a className="button-primary" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">دخول الطالب / حساب جديد <ArrowLeft size={18} /></a><a className="button-quiet" href="#path">شوف مسارات الصفوف <ArrowDown size={16} /></a></div>
            <div className="hero-proof"><div className="proof-icon"><Check size={15} /></div><span>أولى · تانية · تالتة ثانوي عام</span><span className="proof-divider" /><span>كل اللي محتاجه في مكان واحد</span></div>
          </div>
          <div className="hero-visual"><div className="visual-orbit-bg" /><PhysicsIllustration /><div className="hero-note"><span className="note-icon"><Target size={17} /></span><span><b>من الفكرة للحل</b><small>خطوة مفهومة في كل مرة</small></span><ArrowLeft className="note-arrow" size={17} /></div><div className="floating-formula">Δv / Δt <i>→</i></div></div>
          <a className="scroll-cue" href="#path"><span>كمّل واختار صفك</span><ArrowDown size={14} /></a>
        </section>

        <section className="trust-strip" aria-label="ما تقدمه المنصة"><div><span className="trust-number">٣</span><span><b>صفوف دراسية</b><small>مسار لكل مرحلة</small></span></div><div><BookOpen size={21} /><span><b>شرح منظّم</b><small>على النظام الحديث</small></span></div><div><Target size={21} /><span><b>أفكار متنوعة</b><small>تطبيق وفهم للمسائل</small></span></div><div><GraduationCap size={23} /><span><b>متابعة مستمرة</b><small>مشوارك مش لوحدك</small></span></div></section>

        <section className="section section-path" id="path">
          <div className="section-heading"><div><span className="section-kicker">مسارك يبدأ من صفك</span><h2>أنت في سنة كام؟<span className="heading-period"> اختار، وابدأ صح.</span></h2></div><p>كل مرحلة ليها احتياجها. اختار صفك عشان نوجّهك للمسار المناسب.</p></div>
          <div className="grade-grid">{grades.map((grade) => <button key={grade.id} className={`grade-card grade-${grade.color} ${selectedGrade === grade.id ? "grade-active" : ""}`} type="button" onClick={() => chooseGrade(grade.id)} aria-pressed={selectedGrade === grade.id}>
            <div className="grade-top"><span className="grade-numeral">{grade.numeral}</span><span className="grade-arrow"><ArrowLeft size={17} /></span></div><span className="grade-eyebrow">{grade.eyebrow}</span><h3>{grade.name}</h3><p>{grade.note}</p><span className="grade-select">{selectedGrade === grade.id ? <><Check size={15} /> مسارك الحالي</> : <>اختار الصف <MoveLeft size={15} /></>}</span>
          </button>)}</div>
          <div className="selected-path"><div className="selected-grade-mark"><GraduationCap size={21} /></div><div className="selected-grade-copy"><span>المسار المختار دلوقتي</span><strong>{activeGrade ? activeGrade.name : "اختار صفك"}</strong></div><div className="selected-path-detail">هنرتّب الشرح والتدريب والمراجعة في مسار واحد واضح.</div><a className="selected-path-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">ادخل على مسارك <ArrowLeft size={16} /></a></div>
        </section>

        <section className="section features-section" id="features">
          <div className="section-heading"><div><span className="section-kicker">كل اللي محتاجه في مكان واحد</span><h2>ذاكر على طريقتك.<br /><span className="heading-period">والمنصة تجمع لك الباقي.</span></h2></div><p>شرح وممارسة ومراجعة ومتابعة — مكونات تساعدك تخلي وقت المذاكرة أوضح وأكثر تركيزًا.</p></div>
          <div className="features-layout"><div className="features-intro"><div className="features-orbit"><Atom size={39} strokeWidth={1.2} /><span className="orbit-dot orbit-dot-one" /><span className="orbit-dot orbit-dot-two" /></div><span className="intro-label">مع الأستاذ محمد حامد</span><h3>مش هتتنقل<br />بين ألف مكان.</h3><p>خطوات مذاكرتك الأساسية مترتبة قدامك — من الشرح إلى التدريب ثم المراجعة.</p><a className="text-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">اتعرف على المنصة <ArrowLeft size={16} /></a></div><div className="feature-cards">{features.map(({ icon: Icon, title, text, className }, index) => <article className={`feature-card ${className}`} key={title}><div className="feature-card-top"><span className="feature-icon"><Icon size={20} /></span><span className="feature-index">0{index + 1}</span></div><h3>{title}</h3><p>{text}</p><span className="feature-accent" /></article>)}</div></div>
          <div className="content-note"><CircleHelp size={17} /><span>المحتوى بيتجهّز دلوقتي. اسأل على واتساب عن المتاح في مسارك، والملفات هتتضاف هنا أول ما تكون جاهزة.</span></div>
        </section>

        <section className="practice-section" id="practice"><div className="practice-grid-bg" /><div className="practice-copy"><span className="section-kicker">فكّر فيها الأول</span><h2>مشاهدة الشرح بداية.<br /><em>التطبيق هو اللي يثبّت.</em></h2><p>جرّب سؤالًا سريعًا في الحركة، وشوف طريقة التفكير في الإجابة.</p><div className="practice-tag"><ClipboardCheck size={16} /> تدريب قصير — اختار إجابة</div></div><div className="quiz-card"><div className="quiz-head"><span><span className="quiz-dot" /> سؤال تجريبي</span><span className="quiz-level">حركة · سرعة</span></div><div className="quiz-question">جسم قطع <b>٦٠ مترًا</b> في <b>٣٠ ثانية</b>، ما سرعته المتوسطة؟</div><div className="quiz-options">{quizOptions.map((option, index) => <button className={`quiz-option ${answer === index ? "quiz-selected" : ""} ${answer !== null && index === 2 ? "quiz-correct" : ""} ${answer === index && index !== 2 ? "quiz-wrong" : ""}`} type="button" key={option} onClick={() => setAnswer(index)} aria-pressed={answer === index}><span className="option-letter">{["أ", "ب", "ج", "د"][index]}</span><span>{option}</span>{answer !== null && index === 2 && <Check size={16} className="option-check" />}{answer === index && index !== 2 && <X size={16} className="option-check" />}</button>)}</div>{answer !== null && <div className={`quiz-feedback ${answer === 2 ? "feedback-correct" : "feedback-wrong"}`} role="status">{answer === 2 ? "بالضبط! السرعة = المسافة ÷ الزمن = ٦٠ ÷ ٣٠ = ٢ متر/ثانية." : "مش هي دي؛ اقسم المسافة (٦٠ مترًا) على الزمن (٣٠ ثانية)."}</div>}<div className="quiz-foot"><span>اختر إجابة واحدة</span><span>تدريب توضيحي</span></div></div></section>

        <section className="section routine-section"><div className="routine-heading"><span className="section-kicker">خطوة ورا خطوة</span><h2>لما طريقة المذاكرة تبقى واضحة،<br /><span className="heading-period">كل جلسة ليها معنى.</span></h2><p>مسار بسيط تقدر ترجع له في أي درس وأي وحدة.</p></div><div className="routine-steps"><article><span className="step-number">١</span><div className="step-symbol"><Play size={19} /></div><h3>افهم الدرس</h3><p>ابدأ بشرح مرتب يوضّح الفكرة قبل تفاصيلها.</p></article><span className="step-connector" /><article><span className="step-number">٢</span><div className="step-symbol"><Target size={19} /></div><h3>طبّق بإيدك</h3><p>حل أسئلة وأفكار مختلفة على اللي فهمته.</p></article><span className="step-connector" /><article><span className="step-number">٣</span><div className="step-symbol"><FileText size={19} /></div><h3>راجع وثبّت</h3><p>استخدم الملخص، واسأل وقت ما تحتاج.</p></article></div><a className="routine-cta" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">ابدأ بالخطوة الأولى <ArrowLeft size={17} /></a></section>

        <section className="notes-banner"><div className="notes-icon"><FileText size={25} /></div><div className="notes-copy"><span className="notes-eyebrow">مراجعتك في جيبك</span><h2>مذكرات وملخصات PDF<br />وقت ما تحتاج ترجع.</h2><p>مواد مراجعة مرتبة للصفوف الثلاثة. اسأل على واتساب عن المتاح لمسارك، وهنقولك إيه الجاهز دلوقتي.</p></div><div className="notes-action"><div className="notes-mini-stack"><span>قوانين</span><span>ملخص الوحدة</span><span>تدريب</span></div><a className="notes-action-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">انضم واعرف المتاح <ArrowLeft size={16} /></a><small>المكتبة بتتحدّث مع تجهيز الملفات</small></div></section>

        <section className="section faq-section" id="faq"><div className="faq-heading"><span className="section-kicker">إجابات سريعة</span><h2>قبل ما تبدأ،<br /><span className="heading-period">إحنا معاك.</span></h2><p>التسجيل بيفتح مع أول دفعة. لحد ساعتها، التواصل المباشر على واتساب أو إيميل.</p><a className="text-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">دخول الطالب على واتساب <ArrowLeft size={16} /></a></div><div className="faq-list">{faqs.map((item, index) => <article className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={item.question}><button type="button" className="faq-question" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{item.question}</span><span className="faq-toggle"><ChevronDown size={17} /></span></button>{openFaq === index && <p className="faq-answer">{item.answer}</p>}</article>)}</div></section>

        <section className="section contact-section" id="contact">
          <div className="contact-heading"><span className="section-kicker">تواصل مباشر</span><h2>عايز تعرف عن الحصص؟<br /><span className="heading-period">كلّمنا على واتساب.</span></h2><p>التسجيل بيفتح مع أول دفعة، ودلوقتي كل الأسئلة والتفاصيل بتيجي على واتساب أو إيميل، وبرد بنفسه.</p></div>
          <div className="contact-cards">
            <a className="contact-card contact-whatsapp" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><WhatsAppIcon size={22} /></span><span className="contact-body"><span className="contact-label">واتساب</span><strong className="contact-value" dir="ltr">{WHATSAPP_DISPLAY}</strong><span className="contact-hint">افتح المحادثة برسالة جاهزة</span></span><span className="contact-arrow"><ArrowUpLeft size={17} /></span></a>
            <a className="contact-card contact-email" href={EMAIL_LINK}><span className="contact-icon"><Mail size={20} /></span><span className="contact-body"><span className="contact-label">إيميل</span><strong className="contact-value" dir="ltr">{CONTACT_EMAIL}</strong><span className="contact-hint">للاستفسارات والملفات</span></span><span className="contact-arrow"><ArrowUpLeft size={17} /></span></a>
          </div>
        </section>

        <section className="final-cta"><div className="final-cta-orbit" /><div className="final-cta-text"><span>جاهز تبدأ بشكل مختلف؟</span><h2>خلّي الفيزياء مفهومة.<br /><em>مش معادلات وخلاص.</em></h2><p>اختار صفك، وكلّمنا على واتساب لمعرفة تفاصيل الحصص.</p></div><a className="final-cta-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">دخول الطالب / حساب جديد <ArrowLeft size={18} /></a><span className="final-cta-mark"><BrandMark /></span></section>
      </main>
      <footer className="site-footer"><a className="footer-brand" href="#home"><BrandMark /><span><strong>مستر محمد حامد</strong><small>فيزياء الثانوية العامة</small></span></a><p>شرح أبسط. أفكار أكتر. خطوة أقرب للفهم.</p><div className="footer-contact"><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} /><span>واتساب</span><b dir="ltr">{WHATSAPP_DISPLAY}</b></a><a href={EMAIL_LINK}><Mail size={16} /><span>إيميل</span><b dir="ltr">{CONTACT_EMAIL}</b></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} منصة الأستاذ محمد حامد</span><a href="#home">فوق تاني ↑</a><span className="footer-subject"><Waves size={14} /> الفيزياء أقرب مما تتخيّل</span></div></footer>
    </div>
  );
}
