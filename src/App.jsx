import React, { useEffect, useMemo, useState } from 'react';

const TEXT = {
  en: {
    brandSub: 'YOUR PERSONAL VISION SCREENING EXPERIENCE', welcome: 'Understand your vision. Take a simple check.', intro: 'Explore your eyes, try an educational vision check and review your previous results.', name: 'Your name', namePh: 'Enter your name', language: 'Language', start: 'Get started', vision: 'Vision Check', about: 'About Your Eye', history: 'Your History', checkTitle: 'Check Your Vision', checkDesc: 'Identify changing letters and numbers as they gradually become smaller.', begin: 'Begin Test', sample: 'A   7   K   3', right: 'Right eye', left: 'Left eye', coverLeft: 'Gently cover your left eye without pressing on it. Keep the phone at a comfortable, steady distance.', coverRight: 'Gently cover your right eye without pressing on it. Keep the phone at the same distance.', ready: 'I am ready', identify: 'Which letter or number can you see?', answer: 'Type the character', submit: 'Submit answer', cannot: "I can't identify it", progress: 'Progress', challenge: 'Size level', answered: 'Answered', lens: 'Virtual Lens', openLens: 'Open Lens', lensInfo: 'Adjust this simple visual effect to explore how on-screen clarity can change. It is not a real lens and does not estimate a glasses prescription.', lensPower: 'Illustrative adjustment', resetLens: 'Reset', close: 'Close', correct: 'Correct — next symbol is smaller.', incorrect: 'Try again at this size.', eyeDone: 'Eye check completed', nextEye: 'Continue to left eye', result: 'Your Screening Summary', resultsNote: 'These are responses from an educational prototype, not a clinical eye examination.', rightScore: 'Right eye responses correct', leftScore: 'Left eye responses correct', date: 'Date and time', report: 'Print / Save PDF', newTest: 'Start another check', back: 'Back', noHistory: 'No saved checks yet.', historyHint: 'Previous checks saved on this device.', noAnswer: 'Enter one letter/number or choose “I can’t identify it”.', aboutIntro: 'Learn the basics of eye health. This information is educational and does not replace advice from an eye-care professional.', know: 'Know About Your Eyes', knowText: 'Your eyes work together to collect light and send visual information to your brain. The cornea and lens focus light onto the retina. The retina converts light into signals that travel through the optic nerve to the brain.', disease: 'Common Eye Conditions, Precautions & Care', improve: 'How to Maintain Healthy Eyesight', improveText: 'You cannot reliably improve or reverse a refractive error with eye exercises. You can support eye comfort and general eye health by taking screen breaks, using good lighting, wearing UV-protective sunglasses outdoors, eating a balanced diet, sleeping well and arranging regular eye examinations.', caution: 'Seek prompt professional care for sudden vision loss, severe eye pain, flashes or many new floaters, an eye injury, or sudden double vision. Do not self-prescribe glasses or eye drops.', saved: 'Saved on this device only.', limitation: 'VisionCheck is an educational screening prototype. It cannot diagnose eye disease, measure clinical visual acuity or determine a glasses prescription. Screen size, brightness, viewing distance and lighting affect the experience. Consult an optometrist or ophthalmologist for an eye examination.', finish: 'Finish this eye', resultInfo: 'Your answers are saved locally in this browser.', deleteHistory: 'Clear history', clearConfirm: 'Clear all saved history on this device?', viewReport: 'View report', screening: 'Screening observation', notDiagnosis: 'This is not a diagnosis or a prescription.'
  },
  hi: {
    brandSub: 'आपकी दृष्टि जाँच का अनुभव', welcome: 'अपनी दृष्टि को समझें। एक सरल जाँच करें।', intro: 'आँखों के बारे में जानें, एक शैक्षिक दृष्टि जाँच करें और पुराने परिणाम देखें।', name: 'आपका नाम', namePh: 'अपना नाम लिखें', language: 'भाषा', start: 'शुरू करें', vision: 'दृष्टि जाँच', about: 'आपकी आँखों के बारे में', history: 'आपका इतिहास', checkTitle: 'अपनी दृष्टि जाँचें', checkDesc: 'बदलते हुए अक्षरों और अंकों को पहचानें। वे धीरे-धीरे छोटे होते जाएँगे।', begin: 'जाँच शुरू करें', sample: 'A   7   K   3', right: 'दायीं आँख', left: 'बायीं आँख', coverLeft: 'बायीं आँख को बिना दबाव डाले ढकें। फोन को आरामदायक और एक समान दूरी पर रखें।', coverRight: 'दायीं आँख को बिना दबाव डाले ढकें। फोन की दूरी समान रखें।', ready: 'मैं तैयार हूँ', identify: 'आपको कौन-सा अक्षर या अंक दिखाई दे रहा है?', answer: 'अक्षर या अंक लिखें', submit: 'जवाब दें', cannot: 'मुझे पहचान नहीं आ रहा', progress: 'प्रगति', challenge: 'आकार स्तर', answered: 'जवाब दिए', lens: 'वर्चुअल लेंस', openLens: 'लेंस खोलें', lensInfo: 'स्क्रीन पर स्पष्टता का दृश्य प्रभाव देखने के लिए इसे बदलें। यह असली लेंस नहीं है और चश्मे का नंबर नहीं बताता।', lensPower: 'दर्शनीय बदलाव', resetLens: 'रीसेट', close: 'बंद करें', correct: 'सही — अगला चिन्ह छोटा होगा।', incorrect: 'फिर कोशिश करें, आकार वही रहेगा।', eyeDone: 'आँख की जाँच पूरी हुई', nextEye: 'बायीं आँख की जाँच करें', result: 'आपकी स्क्रीनिंग का सारांश', resultsNote: 'ये शैक्षिक प्रोटोटाइप के जवाब हैं, चिकित्सकीय जाँच नहीं।', rightScore: 'दायीं आँख के सही जवाब', leftScore: 'बायीं आँख के सही जवाब', date: 'तारीख और समय', report: 'प्रिंट / PDF सेव करें', newTest: 'नई जाँच शुरू करें', back: 'वापस', noHistory: 'अभी कोई जाँच सेव नहीं है।', historyHint: 'पुरानी जाँच इसी डिवाइस पर सेव होती हैं।', noAnswer: 'एक अक्षर/अंक लिखें या “मुझे पहचान नहीं आ रहा” चुनें।', aboutIntro: 'आँखों के स्वास्थ्य की बुनियादी जानकारी जानें। यह जानकारी शैक्षिक है और विशेषज्ञ की सलाह का विकल्प नहीं है।', know: 'अपनी आँखों के बारे में जानें', knowText: 'आपकी आँखें रोशनी को ग्रहण करके जानकारी मस्तिष्क तक पहुँचाती हैं। कॉर्निया और लेंस रोशनी को रेटिना पर केंद्रित करते हैं। रेटिना इसे संकेतों में बदलता है, जो ऑप्टिक नर्व के माध्यम से मस्तिष्क तक जाते हैं।', disease: 'आँखों की सामान्य समस्याएँ, सावधानियाँ और देखभाल', improve: 'आँखों को स्वस्थ कैसे रखें', improveText: 'आँखों के व्यायाम से चश्मे का नंबर भरोसेमंद तरीके से कम या समाप्त नहीं होता। स्क्रीन से बीच-बीच में विराम लें, अच्छी रोशनी रखें, बाहर UV सुरक्षा वाला चश्मा पहनें, संतुलित भोजन करें, पर्याप्त नींद लें और नियमित आँखों की जाँच कराएँ।', caution: 'अचानक दृष्टि कम होना, तेज दर्द, रोशनी की चमक या अचानक बहुत सारे धब्बे दिखना, आँख में चोट या दोहरा दिखना हो तो तुरंत विशेषज्ञ से संपर्क करें। खुद से चश्मे का नंबर या आई ड्रॉप तय न करें।', saved: 'केवल इसी डिवाइस पर सेव होता है।', limitation: 'VisionCheck एक शैक्षिक स्क्रीनिंग प्रोटोटाइप है। यह आँखों की बीमारी का निदान, चिकित्सकीय दृष्टि माप या चश्मे का नंबर निर्धारित नहीं कर सकता। स्क्रीन का आकार, चमक, दूरी और रोशनी अनुभव को प्रभावित करते हैं। आँखों की जाँच के लिए ऑप्टोमेट्रिस्ट या नेत्र रोग विशेषज्ञ से मिलें।', finish: 'इस आँख की जाँच पूरी करें', resultInfo: 'आपके जवाब इसी ब्राउज़र में सेव होते हैं।', deleteHistory: 'इतिहास मिटाएँ', clearConfirm: 'क्या इस डिवाइस का पूरा इतिहास मिटाना है?', viewReport: 'रिपोर्ट देखें', screening: 'स्क्रीनिंग अवलोकन', notDiagnosis: 'यह निदान या चश्मे का नंबर नहीं है।'
  }
};

const SYMBOLS = 'ABCDEFGHJKLMNPRSTUVWXYZ23456789';
const SIZES = [76, 64, 54, 46, 39, 33, 28, 24, 20, 17, 14, 12, 10, 9, 8, 7];
const getHistory = () => { try { return JSON.parse(localStorage.getItem('vc-history-v6') || '[]'); } catch { return []; } };
const nextSymbol = (previous = '') => { let value = previous; while (value === previous) value = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]; return value; };
const score = (items = []) => items.length ? Math.round(items.filter(item => item.correct).length / items.length * 100) : 0;


function EyeAnatomy({ lang }) {
  const hi = lang === 'hi';
  return <div className="edu-visual anatomy-visual">
    <div className="edu-visual-title">{hi ? 'आँख की बनावट' : 'Inside the human eye'}</div>
    <svg viewBox="0 0 720 360" role="img" aria-label={hi ? 'आँख की बनावट का चित्र' : 'Colourful cross-section diagram of the human eye'}>
      <defs>
        <linearGradient id="eyewall" x1="0" x2="1"><stop stopColor="#6EE7F9"/><stop offset="1" stopColor="#3987D8"/></linearGradient>
        <radialGradient id="eyeball"><stop stopColor="#F8FCFF"/><stop offset=".72" stopColor="#D7F3FA"/><stop offset="1" stopColor="#77B9D9"/></radialGradient>
        <linearGradient id="retina"><stop stopColor="#FFB45C"/><stop offset="1" stopColor="#F36B76"/></linearGradient>
      </defs>
      <ellipse cx="350" cy="177" rx="230" ry="135" fill="url(#eyeball)" stroke="#54C8E8" strokeWidth="12"/>
      <path d="M120 105 Q40 177 120 249 Q150 220 150 177 Q150 134 120 105" fill="#9CE7F2" stroke="#37AFCB" strokeWidth="7"/>
      <path d="M145 116 Q180 177 145 238" fill="none" stroke="#168DB2" strokeWidth="13"/>
      <ellipse cx="190" cy="177" rx="32" ry="59" fill="#9B83E8" stroke="#6E5BC1" strokeWidth="6"/>
      <ellipse cx="192" cy="177" rx="10" ry="31" fill="#172B56"/>
      <path d="M572 83 Q620 177 572 271" fill="none" stroke="url(#retina)" strokeWidth="17" strokeLinecap="round"/>
      <path d="M575 177 L674 177" stroke="#F5C15D" strokeWidth="23" strokeLinecap="round"/>
      <path d="M225 177 Q360 120 540 177" fill="none" stroke="#F7B84B" strokeWidth="5" strokeDasharray="9 8"/>
      <path d="M225 177 Q360 234 540 177" fill="none" stroke="#F7B84B" strokeWidth="5" strokeDasharray="9 8"/>
      <g className="edu-label"><path d="M104 70 L65 35" /><text x="12" y="28">{hi?'कॉर्निया':'Cornea'}</text></g>
      <g className="edu-label"><path d="M190 105 L180 45"/><text x="140" y="30">{hi?'आइरिस':'Iris'}</text></g>
      <g className="edu-label"><path d="M350 48 L350 17"/><text x="310" y="13">{hi?'लेंस':'Lens'}</text></g>
      <g className="edu-label"><path d="M570 95 L620 45"/><text x="615" y="35">{hi?'रेटिना':'Retina'}</text></g>
      <g className="edu-label"><path d="M655 177 L690 230"/><text x="620" y="254">{hi?'ऑप्टिक नर्व':'Optic nerve'}</text></g>
      <g fill="#F7B84B"><circle cx="240" cy="177" r="7"/><circle cx="300" cy="160" r="5"/><circle cx="390" cy="177" r="5"/></g>
    </svg>
    <div className="diagram-legend"><span><i className="dot-cyan"/> {hi?'कॉर्निया और पुतली':'Cornea & pupil'}</span><span><i className="dot-violet"/> {hi?'आइरिस':'Iris'}</span><span><i className="dot-coral"/> {hi?'रेटिना':'Retina'}</span></div>
  </div>;
}

function EyeProcess({ lang }) {
  const hi = lang === 'hi';
  const steps = hi ? ['रोशनी आँख में प्रवेश करती है','कॉर्निया और लेंस रोशनी को केंद्रित करते हैं','रेटिना संकेत बनाती है','ऑप्टिक नर्व संकेत मस्तिष्क तक पहुँचाती है'] : ['Light enters through the cornea and pupil','The cornea and lens focus light','The retina converts light into signals','The optic nerve carries signals to the brain'];
  return <div className="process-flow">{steps.map((step,i)=><React.Fragment key={step}><div className={`process-step process-${i+1}`}><div className="process-icon">{['☀','◉','✦','⌁'][i]}</div><b>{hi?`चरण ${i+1}`:`Step ${i+1}`}</b><span>{step}</span></div>{i<3&&<div className="process-arrow">→</div>}</React.Fragment>)}</div>;
}

function ConditionArt({ kind }) {
  const colors = { myopia:['#5CE1D2','#247F9C'], hyperopia:['#FFCA76','#E97867'], astigmatism:['#B5A1FF','#6759B8'], cataract:['#C5D7E8','#718BA8'], glaucoma:['#F3A2B7','#B85E8C'], conjunctivitis:['#FF9B88','#C75D68'] };
  const c=colors[kind]||colors.myopia;
  return <div className="condition-art" style={{'--condition-a':c[0],'--condition-b':c[1]}}>
    <svg viewBox="0 0 180 100" aria-hidden="true">
      <path d="M12 50 Q90 -12 168 50 Q90 112 12 50Z" fill="#F4FAFF" stroke={c[1]} strokeWidth="5"/>
      <circle cx="90" cy="50" r="29" fill={c[0]}/><circle cx="90" cy="50" r="15" fill="#193B5A"/><circle cx="81" cy="40" r="6" fill="#fff" opacity=".9"/>
      {kind==='cataract'&&<circle cx="90" cy="50" r="24" fill="#fff" opacity=".65"/>}
      {kind==='astigmatism'&&<path d="M55 50 Q90 22 125 50" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>}
      {kind==='glaucoma'&&<path d="M90 50 L145 50" stroke="#E15A8D" strokeWidth="9" strokeLinecap="round"/>}
      {kind==='conjunctivitis'&&<path d="M17 50 Q90 -12 163 50" fill="none" stroke="#E76F78" strokeWidth="8"/>}
    </svg>
  </div>;
}

function CareIllustration({ type }) {
  const icons={screen:'◷',sun:'☀',clean:'✧',food:'✿',sleep:'☾',check:'✓'};
  const colors={screen:'#65D9E8',sun:'#FFD078',clean:'#9F91F5',food:'#7AD7A0',sleep:'#B8A5F5',check:'#FF9C91'};
  return <div className="care-illustration" style={{'--care-color':colors[type]||'#65D9E8'}}><span>{icons[type]||'✦'}</span></div>;
}

export default function App() {
  const [lang, setLang] = useState('en');
  const t = TEXT[lang];
  const [name, setName] = useState('');
  const [page, setPage] = useState('welcome');
  const [eye, setEye] = useState('right');
  const [symbol, setSymbol] = useState('A');
  const [answer, setAnswer] = useState('');
  const [level, setLevel] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [rightAnswers, setRightAnswers] = useState([]);
  const [rightLensLog, setRightLensLog] = useState([]);
  const [session, setSession] = useState(null);
  const [lensOpen, setLensOpen] = useState(false);
  const [lensPower, setLensPower] = useState(0);
  const [lensLog, setLensLog] = useState([]);
  const [history, setHistory] = useState(getHistory);
  const [notice, setNotice] = useState('');
  // Profiles are separated by a normalized name (trimmed, case-insensitive).
  const profileKey = value => (value || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase();
  const profileHistory = history.filter(item => profileKey(item.name) === profileKey(name));
  const blur = useMemo(() => Math.max(0, 2.4 - Math.min(Math.abs(lensPower), 6) * 0.34), [lensPower]);

  useEffect(() => { localStorage.setItem('vc-history-v6', JSON.stringify(history)); }, [history]);

  const startCheck = () => {
    setEye('right'); setLevel(0); setAnswers([]); setRightAnswers([]); setRightLensLog([]); setLensPower(0); setLensLog([]);
    setSymbol(nextSymbol()); setAnswer(''); setNotice(''); setLensOpen(false); setPage('instructions');
  };
  const beginEye = () => { setLevel(0); setAnswers([]); setLensPower(0); setLensLog([]); setSymbol(nextSymbol()); setAnswer(''); setNotice(''); setPage('test'); };
  const recordAnswer = (value) => {
    const entry = { eye, level, shown: symbol, answer: value, correct: value.toUpperCase() === symbol, lensPower };
    const next = [...answers, entry]; setAnswers(next); setAnswer(''); setNotice(entry.correct ? t.correct : t.incorrect);
    if (next.length >= 12) { window.setTimeout(() => setPage('eyeDone'), 350); return; }
    if (entry.correct) setLevel(current => Math.min(current + 1, SIZES.length - 1));
    setSymbol(nextSymbol(symbol));
  };
  const submit = () => {
    if (!answer.trim()) { setNotice(t.noAnswer); return; }
    recordAnswer(answer.trim().slice(0, 1).toUpperCase());
  };
  const finishEye = () => {
    if (eye === 'right') {
      setRightAnswers(answers); setRightLensLog(lensLog); setEye('left'); setLevel(0); setAnswers([]); setLensPower(0); setLensLog([]); setSymbol(nextSymbol()); setAnswer(''); setNotice(''); setPage('instructions');
    } else {
      const record = { id: Date.now(), name: name.trim(), date: new Date().toLocaleString(), rightAnswers, leftAnswers: answers, rightLensLog, leftLensLog: lensLog };
      setSession(record); setHistory(old => [record, ...old].slice(0, 50)); setPage('result');
    }
  };
  const changeLens = (value) => {
    const power = Number(value); setLensPower(power);
    setLensLog(old => old.includes(power) ? old : [...old, power]);
  };
  const printReport = () => window.print();
  const resetToDashboard = () => { setPage('home'); setSession(null); setLensOpen(false); setNotice(''); };
  const nav = (target) => { setPage(target); setSession(null); };
  const isAboutPage = page === 'about' || page.startsWith('about-');
  const isDashboard = ['home', 'about', 'history'].includes(page) || page.startsWith('about-');

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={() => page === 'welcome' ? setPage('welcome') : nav('home')}><span className="brand-mark">V</span><span><b>VisionCheck</b><small>{t.brandSub}</small></span></button>
      <div className="top-actions">
        {page !== 'welcome' && <select aria-label={t.language} value={lang} onChange={e => setLang(e.target.value)}><option value="en">English</option><option value="hi">हिन्दी</option></select>}
      </div>
    </header>

    {isDashboard && <nav className="main-tabs" aria-label="Main navigation">
      <button className={page === 'home' ? 'active' : ''} onClick={() => nav('home')}>◉ {t.vision}</button>
      <button className={isAboutPage ? 'active' : ''} onClick={() => nav('about')}>◎ {t.about}</button>
      <button className={page === 'history' ? 'active' : ''} onClick={() => nav('history')}>◷ {t.history}</button>
    </nav>}

    <main className="main-wrap">
      {page === 'welcome' && <section className="welcome-grid">
        <div className="hero-copy"><div className="eyebrow"><span/> SMART VISION SCREENING</div><h1>{t.welcome}</h1><p>{t.intro}</p><div className="feature-pills"><span>✦ {lang === 'en' ? 'Changing letters & numbers' : 'बदलते अक्षर और अंक'}</span><span>◉ {lang === 'en' ? 'Both eyes separately' : 'दोनों आँखों की अलग जाँच'}</span><span>⌁ {lang === 'en' ? 'Virtual lens demo' : 'वर्चुअल लेंस डेमो'}</span></div></div>
        <div className="panel welcome-panel"><div className="panel-icon">◉</div><h2>{lang === 'en' ? 'Let’s get started' : 'शुरू करते हैं'}</h2><label>{t.name}</label><input value={name} onChange={e => setName(e.target.value)} placeholder={t.namePh} maxLength={50}/><label>{t.language}</label><select value={lang} onChange={e => setLang(e.target.value)}><option value="en">English</option><option value="hi">हिन्दी</option></select><button className="primary full" disabled={!name.trim()} onClick={() => setPage('home')}>{t.start} <span>→</span></button><p className="micro-note">{t.limitation}</p></div>
      </section>}

      {page === 'home' && <section>
        <div className="page-heading"><div><div className="eyebrow"><span/> VISION SCREENING</div><h1>{lang === 'en' ? `Welcome, ${name || 'there'}` : `स्वागत है, ${name || ''}`}</h1><p>{t.checkDesc}</p></div><span className="home-user-chip">{name}</span></div>
        <article className="single-check-card"><div className="check-card-copy"><span className="card-tag">01 / VISION SCREENING</span><h2>{t.checkTitle}</h2><p>{t.checkDesc}</p><div className="sample-visual"><span>A</span><span>7</span><span>K</span><span>3</span></div><button className="primary" onClick={startCheck}>{t.begin} <span>→</span></button></div><div className="check-card-art"><div className="art-ring"><span>A</span><span>7</span><span>K</span><span>3</span></div></div></article>
        <div className="notice-strip"><span>ⓘ</span><p>{t.limitation}</p></div>
      </section>}

      {page === 'about' && <section className="about-hub">
        <div className="page-heading"><div><div className="eyebrow"><span/> EYE HEALTH LEARNING CENTRE</div><h1>{t.about}</h1><p>{lang === 'en' ? 'Explore colourful, illustrated guides to understand your eyes and care for them.' : 'अपनी आँखों को समझने और उनकी देखभाल के लिए रंगीन चित्रों वाली जानकारी पढ़ें।'}</p></div></div>
        <div className="about-hero">
          <div><span className="card-tag">{lang==='en'?'LEARN · EXPLORE · CARE':'जानें · समझें · देखभाल करें'}</span><h2>{lang==='en'?'Your eyes do amazing things.':'आपकी आँखें अद्भुत काम करती हैं।'}</h2><p>{lang==='en'?'Take a guided journey through how vision works, common eye conditions and everyday habits that support eye health.':'देखें कि हम कैसे देखते हैं, आँखों की आम समस्याएँ क्या हैं और रोज़मर्रा की कौन-सी आदतें आँखों की सेहत में मदद करती हैं।'}</p></div>
          <div className="about-hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-eye">◉</div><span className="spark spark-one">✦</span><span className="spark spark-two">✧</span></div>
        </div>
        <div className="about-topic-grid">
          <button className="topic-card topic-anatomy" onClick={()=>nav('about-know')}><div className="topic-art"><div className="topic-eye">◉</div><span className="float-dot dot-a"/> <span className="float-dot dot-b"/></div><span className="topic-index">01 / EXPLORE</span><h2>{lang==='en'?'Know About Your Eyes':'अपनी आँखों के बारे में जानें'}</h2><p>{lang==='en'?'Discover eye parts and how light becomes the images you see.':'आँख के हिस्सों और देखने की प्रक्रिया को समझें।'}</p><span className="topic-link">{lang==='en'?'Explore topic →':'विषय पढ़ें →'}</span></button>
          <button className="topic-card topic-conditions" onClick={()=>nav('about-conditions')}><div className="topic-art condition-bubbles"><i>◉</i><i>✦</i><i>◎</i></div><span className="topic-index">02 / UNDERSTAND</span><h2>{lang==='en'?'Common Eye Conditions':'आँखों की सामान्य समस्याएँ'}</h2><p>{lang==='en'?'Learn about symptoms, causes and why professional care matters.':'लक्षण, कारण और विशेषज्ञ की सलाह का महत्व जानें।'}</p><span className="topic-link">{lang==='en'?'Explore topic →':'विषय पढ़ें →'}</span></button>
          <button className="topic-card topic-care" onClick={()=>nav('about-precautions')}><div className="topic-art care-bubbles"><i>✓</i><i>☀</i><i>♡</i></div><span className="topic-index">03 / PROTECT</span><h2>{lang==='en'?'Precautions & Care':'सावधानियाँ और देखभाल'}</h2><p>{lang==='en'?'Simple steps for screen use, hygiene, protection and checkups.':'स्क्रीन, स्वच्छता, सुरक्षा और जाँच के आसान तरीके।'}</p><span className="topic-link">{lang==='en'?'Explore topic →':'विषय पढ़ें →'}</span></button>
          <button className="topic-card topic-healthy" onClick={()=>nav('about-healthy')}><div className="topic-art healthy-bubbles"><i>✿</i><i>☾</i><i>✧</i></div><span className="topic-index">04 / BUILD HABITS</span><h2>{lang==='en'?'Maintain Healthy Eyesight':'स्वस्थ दृष्टि बनाए रखें'}</h2><p>{lang==='en'?'Build everyday habits that support comfortable, healthy eyes.':'आँखों को स्वस्थ और आरामदायक रखने वाली आदतें अपनाएँ।'}</p><span className="topic-link">{lang==='en'?'Explore topic →':'विषय पढ़ें →'}</span></button>
        </div>
        <div className="about-medical-note">ⓘ {lang==='en'?'Educational information only. It does not replace an eye examination or medical advice.':'यह जानकारी केवल शिक्षा के लिए है। यह आँखों की जाँच या चिकित्सकीय सलाह का विकल्प नहीं है।'}</div>
      </section>}

      {page.startsWith('about-') && <section className="edu-detail-page">
        <button className="back-link" onClick={()=>nav('about')}>← {lang==='en'?'Back to About Your Eyes':'आँखों के बारे में वापस जाएँ'}</button>
        {page === 'about-know' && <>
          <div className="page-heading"><div><div className="eyebrow"><span/> 01 / EXPLORE</div><h1>{lang==='en'?'Know About Your Eyes':'अपनी आँखों के बारे में जानें'}</h1><p>{lang==='en'?'Your eyes collect light; your brain makes sense of the signals. Explore the parts that work together to make vision possible.':'आँखें रोशनी ग्रहण करती हैं और मस्तिष्क उन संकेतों को समझता है। जानें कि देखने के लिए कौन-कौन से हिस्से मिलकर काम करते हैं।'}</p></div></div>
          <EyeAnatomy lang={lang}/>
          <div className="edu-section"><span className="section-kicker">{lang==='en'?'THE MAIN PARTS':'मुख्य हिस्से'}</span><h2>{lang==='en'?'Meet the parts of your eye':'आँख के हिस्सों को जानें'}</h2><div className="anatomy-parts">
            {[
              ['Cornea','कॉर्निया','The clear curved front surface. It begins focusing incoming light.','आँख की सामने की पारदर्शी, घुमावदार सतह। यह रोशनी को केंद्रित करना शुरू करती है।','#58D5E8'],
              ['Iris & pupil','आइरिस और पुतली','The coloured iris changes pupil size to help control how much light enters.','रंगीन आइरिस पुतली का आकार बदलकर आँख में आने वाली रोशनी को नियंत्रित करने में मदद करती है।','#B29BFF'],
              ['Lens','लेंस','The flexible lens changes shape to help focus on objects at different distances.','लचीला लेंस आकार बदलकर अलग-अलग दूरी की वस्तुओं पर फोकस करने में मदद करता है।','#FFC66D'],
              ['Retina','रेटिना','A light-sensitive layer at the back of the eye that converts light into electrical signals.','आँख के पीछे प्रकाश-संवेदनशील परत, जो रोशनी को विद्युत संकेतों में बदलती है।','#FF8F9D'],
              ['Optic nerve','ऑप्टिक नर्व','Carries visual signals from the retina to the brain.','रेटिना से दृश्य संकेत मस्तिष्क तक पहुँचाती है।','#80D6A6']
            ].map((p,i)=><article className="anatomy-part" key={p[0]} style={{'--part-color':p[5]}}><span className="part-number">0{i+1}</span><h3>{lang==='en'?p[0]:p[1]}</h3><p>{lang==='en'?p[2]:p[3]}</p></article>)}
          </div></div>
          <div className="edu-section"><span className="section-kicker">{lang==='en'?'HOW VISION WORKS':'हम कैसे देखते हैं'}</span><h2>{lang==='en'?'Follow the journey of light':'रोशनी की यात्रा समझें'}</h2><p className="edu-lead">{lang==='en'?'The process happens incredibly quickly, every time you look at something.':'जब भी आप किसी चीज़ को देखते हैं, यह प्रक्रिया बहुत तेज़ी से होती है।'}</p><EyeProcess lang={lang}/></div>
          <div className="did-you-know"><b>✦ {lang==='en'?'Did you know?':'क्या आप जानते हैं?'}</b><p>{lang==='en'?'The brain plays a major role in vision. Your eyes gather information, while the brain processes it into the scene you experience.':'देखने की प्रक्रिया में मस्तिष्क की बड़ी भूमिका होती है। आँखें जानकारी जुटाती हैं और मस्तिष्क उसे दृश्य अनुभव में बदलता है।'}</p></div>
        </>}
        {page === 'about-conditions' && <>
          <div className="page-heading"><div><div className="eyebrow"><span/> 02 / UNDERSTAND</div><h1>{lang==='en'?'Common Eye Conditions':'आँखों की सामान्य समस्याएँ'}</h1><p>{lang==='en'?'Some conditions affect focus, while others affect the eye’s structures. Symptoms can overlap, so an eye-care professional should assess concerns.':'कुछ समस्याएँ फोकस को प्रभावित करती हैं और कुछ आँख की संरचनाओं को। लक्षण मिलते-जुलते हो सकते हैं, इसलिए विशेषज्ञ से जाँच कराएँ।'}</p></div></div>
          <div className="condition-learning-grid">
            {[
              ['myopia','Myopia','मायोपिया (निकट दृष्टि दोष)','Distant objects may look blurry while near objects are often clearer. Minus lenses are commonly prescribed after refraction.','दूर की वस्तुएँ धुंधली दिख सकती हैं, जबकि पास की वस्तुएँ अपेक्षाकृत साफ़ दिखती हैं। जाँच के बाद माइनस लेंस दिए जा सकते हैं।'],
              ['hyperopia','Hyperopia','हाइपरोपिया (दूर दृष्टि दोष)','Near focusing may be difficult; distance vision can also be affected. Plus lenses may be prescribed.','पास की वस्तुओं पर फोकस करना कठिन हो सकता है; दूर की दृष्टि भी प्रभावित हो सकती है। प्लस लेंस दिए जा सकते हैं।'],
              ['astigmatism','Astigmatism','एस्टिग्मेटिज्म','Uneven curvature of the cornea or lens can cause blurred or distorted vision at different distances.','कॉर्निया या लेंस की असमान वक्रता से अलग-अलग दूरी पर धुंधलापन या विकृति हो सकती है।'],
              ['cataract','Cataract','मोतियाबिंद','Clouding of the natural lens may cause blurry vision, glare, faded colours or difficulty seeing at night.','प्राकृतिक लेंस में धुंधलापन होने से नजर धुंधली, चकाचौंध, रंग फीके या रात में देखने में कठिनाई हो सकती है।'],
              ['glaucoma','Glaucoma','ग्लूकोमा','A group of conditions that can damage the optic nerve. It may have no early symptoms, so screening matters.','ऐसी स्थितियों का समूह जो ऑप्टिक नर्व को नुकसान पहुँचा सकता है। शुरुआत में लक्षण न हों, इसलिए जाँच महत्वपूर्ण है।'],
              ['conjunctivitis','Conjunctivitis','कंजंक्टिवाइटिस','Inflammation of the conjunctiva can cause redness, watering, irritation or discharge. Causes vary.','कंजंक्टाइवा में सूजन से लालिमा, पानी, जलन या डिस्चार्ज हो सकता है। इसके कारण अलग-अलग हो सकते हैं।']
            ].map((c,i)=><article className="condition-learning-card" key={c[0]}><ConditionArt kind={c[0]}/><div className="condition-copy"><span className="section-kicker">{lang==='en'?`CONDITION 0${i+1}`:`समस्या 0${i+1}`}</span><h2>{lang==='en'?c[1]:c[2]}</h2><p>{lang==='en'?c[3]:c[4]}</p></div></article>)}
          </div>
          <div className="did-you-know urgent-note"><b>⚠ {lang==='en'?'When to seek urgent help':'कब तुरंत मदद लें'}</b><p>{lang==='en'?'Sudden loss of vision, severe eye pain, a curtain or shadow in vision, new flashes or many new floaters, chemical exposure or an eye injury needs urgent medical assessment.':'अचानक दृष्टि कम होना, तेज़ दर्द, नज़र के सामने पर्दा या छाया, नई चमक या बहुत से धब्बे, रसायन पड़ना या आँख में चोट लगना—इनमें तुरंत चिकित्सा सहायता लें।'}</p></div>
          <p className="edu-disclaimer">{lang==='en'?'This overview cannot identify which condition a person has. Similar symptoms can have different causes; diagnosis and treatment require an eye examination.':'इस जानकारी से किसी व्यक्ति की बीमारी तय नहीं की जा सकती। एक जैसे लक्षणों के अलग कारण हो सकते हैं; निदान और उपचार के लिए आँखों की जाँच आवश्यक है।'}</p>
        </>}
        {page === 'about-precautions' && <>
          <div className="page-heading"><div><div className="eyebrow"><span/> 03 / PROTECT</div><h1>{lang==='en'?'Precautions & Eye Care':'सावधानियाँ और आँखों की देखभाल'}</h1><p>{lang==='en'?'Small everyday choices can help protect your eyes and reduce avoidable irritation or injury.':'रोज़मर्रा की छोटी आदतें आँखों की सुरक्षा और अनावश्यक जलन या चोट से बचाव में मदद कर सकती हैं।'}</p></div></div>
          <div className="care-feature"><div><span className="section-kicker">{lang==='en'?'EVERYDAY EYE CARE':'रोज़ाना आँखों की देखभाल'}</span><h2>{lang==='en'?'Give your eyes thoughtful care.':'अपनी आँखों का ध्यान रखें।'}</h2><p>{lang==='en'?'Eye care is more than screen breaks. Protect your eyes from injury, infection, excess UV exposure and avoidable strain.':'आँखों की देखभाल केवल स्क्रीन से विराम लेना नहीं है। चोट, संक्रमण, अधिक UV किरणों और अनावश्यक तनाव से बचाव भी ज़रूरी है।'}</p></div><div className="care-feature-art"><div className="care-sun">☀</div><div className="care-shield">♡</div></div></div>
          <div className="care-tip-grid">
            {[
              ['screen','Screen breaks','स्क्रीन से विराम','Use the 20-20-20 habit as a reminder: every 20 minutes, look about 20 feet away for at least 20 seconds. Blink regularly.','20-20-20 आदत अपनाएँ: हर 20 मिनट में लगभग 20 फीट दूर कम-से-कम 20 सेकंड देखें। नियमित रूप से पलकें झपकाएँ।'],
              ['sun','UV protection','UV सुरक्षा','Wear sunglasses that block 99–100% of UVA and UVB, and use a brimmed hat in strong sunlight.','ऐसा धूप का चश्मा पहनें जो 99–100% UVA और UVB रोकता हो। तेज़ धूप में टोपी भी पहनें।'],
              ['clean','Hygiene & contact lenses','स्वच्छता और कॉन्टैक्ट लेंस','Wash hands before touching your eyes or lenses. Follow lens cleaning and replacement instructions; never sleep or swim in lenses unless specifically approved.','आँख या लेंस छूने से पहले हाथ धोएँ। लेंस की सफाई और बदलने के निर्देश मानें; अनुमति न हो तो लेंस पहनकर न सोएँ और न तैरें।'],
              ['check','Protect from injury','चोट से बचाव','Use appropriate protective eyewear for sports, tools, chemicals and workplace hazards.','खेल, औज़ार, रसायन और काम के जोखिमों में उचित सुरक्षा चश्मा पहनें।'],
              ['food','Avoid self-medication','खुद से दवा न लें','Do not share eye drops or use leftover medicines. Seek professional advice for persistent redness, pain or discharge.','आई ड्रॉप साझा न करें और बची हुई दवा खुद से न डालें। लगातार लालिमा, दर्द या डिस्चार्ज पर विशेषज्ञ से सलाह लें।'],
              ['sleep','Regular eye checks','नियमित जाँच','Arrange comprehensive eye examinations as recommended for your age, health and symptoms.','उम्र, स्वास्थ्य और लक्षणों के अनुसार विशेषज्ञ की सलाह से आँखों की नियमित जाँच कराएँ।']
            ].map((c,i)=><article className="care-tip-card" key={c[0]}><CareIllustration type={c[0]}/><div><h3>{lang==='en'?c[1]:c[2]}</h3><p>{lang==='en'?c[3]:c[4]}</p></div></article>)}
          </div>
        </>}
        {page === 'about-healthy' && <>
          <div className="page-heading"><div><div className="eyebrow"><span/> 04 / BUILD HEALTHY HABITS</div><h1>{lang==='en'?'How to Maintain Healthy Eyesight':'स्वस्थ दृष्टि कैसे बनाए रखें'}</h1><p>{lang==='en'?'Healthy routines support eye comfort and overall health. They do not replace treatment for an eye condition or remove the need for glasses when prescribed.':'स्वस्थ आदतें आँखों के आराम और सामान्य स्वास्थ्य में मदद करती हैं। वे बीमारी के उपचार या निर्धारित चश्मे का विकल्प नहीं हैं।'}</p></div></div>
          <div className="healthy-banner"><div><span className="section-kicker">{lang==='en'?'HEALTHY HABITS, EVERY DAY':'हर दिन स्वस्थ आदतें'}</span><h2>{lang==='en'?'Care for your sight, one habit at a time.':'छोटी-छोटी आदतों से दृष्टि का ध्यान रखें।'}</h2><p>{lang==='en'?'There is no single food or exercise that guarantees perfect eyesight. A balanced lifestyle and timely eye care are the best foundation.':'कोई एक भोजन या व्यायाम पूर्ण दृष्टि की गारंटी नहीं देता। संतुलित जीवनशैली और समय पर जाँच सबसे अच्छा आधार हैं।'}</p></div><div className="healthy-banner-art"><span>✿</span><i>☀</i><b>♡</b></div></div>
          <div className="healthy-habit-list">
            {[
              ['food','Eat a varied, balanced diet','संतुलित और विविध भोजन करें','Include colourful vegetables, leafy greens, fruit, nuts and sources of omega-3 as part of an overall balanced diet.','भोजन में रंग-बिरंगी सब्ज़ियाँ, हरी पत्तेदार सब्ज़ियाँ, फल, मेवे और ओमेगा-3 के स्रोत शामिल करें।'],
              ['screen','Use screens comfortably','स्क्रीन आराम से इस्तेमाल करें','Adjust brightness, reduce reflections, keep a comfortable viewing distance and take regular breaks.','ब्राइटनेस ठीक रखें, प्रतिबिंब कम करें, आरामदायक दूरी रखें और नियमित विराम लें।'],
              ['sun','Spend time outdoors safely','सुरक्षित तरीके से बाहर समय बिताएँ','Outdoor time is associated with a lower risk of developing myopia in children. Protect skin and eyes from intense sunlight.','बच्चों में बाहर समय बिताना मायोपिया के जोखिम में कमी से जुड़ा है। तेज़ धूप से त्वचा और आँखों की रक्षा करें।'],
              ['sleep','Prioritise sleep and hydration','पर्याप्त नींद और पानी','Adequate sleep and hydration support general wellbeing and can help with comfort when eyes feel tired or dry.','पर्याप्त नींद और पानी सामान्य स्वास्थ्य में मदद करते हैं और थकी या सूखी आँखों में आराम दे सकते हैं।'],
              ['check','Keep up with eye examinations','आँखों की जाँच कराते रहें','Some eye conditions have few early symptoms. Follow the schedule recommended by your eye-care professional.','आँखों की कुछ समस्याओं में शुरुआती लक्षण कम होते हैं। विशेषज्ञ द्वारा बताई गई जाँच की समय-सारणी अपनाएँ।']
            ].map((c,i)=><article className="healthy-habit" key={c[0]}><div className="habit-number">0{i+1}</div><CareIllustration type={c[0]}/><div><h3>{lang==='en'?c[1]:c[2]}</h3><p>{lang==='en'?c[3]:c[4]}</p></div></article>)}
          </div>
          <div className="did-you-know"><b>✦ {lang==='en'?'A useful reminder':'एक ज़रूरी बात'}</b><p>{lang==='en'?'Eye exercises have not been shown to reliably reverse myopia, hyperopia or astigmatism. If your vision changes, arrange an eye examination rather than trying to change your prescription yourself.':'आँखों के व्यायाम से मायोपिया, हाइपरोपिया या एस्टिग्मेटिज्म को भरोसेमंद तरीके से ठीक करने का प्रमाण नहीं है। दृष्टि में बदलाव हो तो खुद चश्मे का नंबर बदलने के बजाय जाँच कराएँ।'}</p></div>
        </>}
        <div className="edu-sources"><b>{lang==='en'?'Learn more from trusted sources':'विश्वसनीय स्रोतों से और जानें'}</b><div><a href="https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work" target="_blank" rel="noreferrer">National Eye Institute · How the eyes work ↗</a><a href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/refractive-errors/types-refractive-errors" target="_blank" rel="noreferrer">National Eye Institute · Refractive errors ↗</a><a href="https://www.cdc.gov/vision-health/prevention/taking-care-of-your-eyes.html" target="_blank" rel="noreferrer">CDC · Taking care of your eyes ↗</a></div></div>
        <div className="edu-bottom-nav"><button className="ghost" onClick={()=>nav('about')}>← {lang==='en'?'All topics':'सभी विषय'}</button><button className="primary" onClick={()=>nav(page==='about-know'?'about-conditions':page==='about-conditions'?'about-precautions':page==='about-precautions'?'about-healthy':'about')}>{page==='about-healthy'?(lang==='en'?'Back to overview':'मुख्य पृष्ठ'): (lang==='en'?'Next topic →':'अगला विषय →')}</button></div>
      </section>}

      {page === 'history' && <section><div className="page-heading"><div><div className="eyebrow"><span/> PERSONAL RECORDS</div><h1>{t.history}</h1><p>{t.historyHint}</p></div>{profileHistory.length > 0 && <button className="ghost" onClick={() => { if (window.confirm(t.clearConfirm)) setHistory(old => old.filter(item => profileKey(item.name) !== profileKey(name))); }}>{t.deleteHistory}</button>}</div>
        {profileHistory.length === 0 ? <div className="panel empty-state"><div className="panel-icon">◷</div><h2>{t.noHistory}</h2><button className="primary" onClick={() => nav('home')}>{t.begin}</button></div> : <div className="history-list">{profileHistory.map(item => <article className="history-item" key={item.id}><div><b>{item.name}</b><span>{item.date}</span><span>{t.right}: {score(item.rightAnswers)}% · {t.left}: {score(item.leftAnswers)}%</span></div><button className="history-chip" onClick={() => { setSession(item); setPage('historyResult'); }}>{t.viewReport}</button></article>)}</div>}
      </section>}

      {page === 'instructions' && <section className="narrow panel"><button className="back-link" onClick={() => setPage('home')}>← {t.back}</button><div className="eyebrow"><span/> VISION CHECK</div><h1>{eye === 'right' ? t.right : t.left}</h1><p>{eye === 'right' ? t.coverLeft : t.coverRight}</p><div className="instruction-box"><div className="instruction-icon">◉</div><p>{lang === 'en' ? 'Keep the phone at a comfortable, steady distance with good room lighting. Do not squint or move closer to read the characters.' : 'फोन को आरामदायक और एक समान दूरी पर रखें। कमरे में अच्छी रोशनी रखें। अक्षर पढ़ने के लिए आँखें न सिकोड़ें या पास न जाएँ।'}</p></div><p className="symbols-note">{lang === 'en' ? 'A new letter or number appears each turn. Correct answers move to a smaller size; incorrect answers stay at the same size.' : 'हर बार नया अक्षर या अंक आएगा। सही जवाब पर आकार छोटा होगा; गलत जवाब पर आकार वही रहेगा।'}</p><div className="warning-box">{t.limitation}</div><button className="primary full" onClick={beginEye}>{t.ready} <span>→</span></button></section>}

      {page === 'test' && <section className="test-layout"><div className="test-main"><div className="test-topline"><button className="back-link" onClick={() => setPage('instructions')}>← {t.back}</button><span className="mode-pill">{eye === 'right' ? t.right : t.left}</span><button className="lens-toggle" onClick={() => setLensOpen(value => !value)}>◉ {lensOpen ? t.close : t.openLens}</button></div><div className="progress-row"><span>{t.progress}</span><span>{answers.length + 1} / 12</span></div><div className="progress-track"><i style={{ width: `${Math.min(100, (answers.length + 1) / 12 * 100)}%` }}/></div><div className="chart-stage"><span className="chart-overline">{t.identify}</span><div className="chart-symbol" style={{ fontSize: `${SIZES[level]}px`, filter: `blur(${blur}px)` }}>{symbol}</div><span className="chart-helper">{t.challenge} {level + 1} · {t.answered}: {answers.length}</span></div><div className="answer-area"><label htmlFor="answer">{t.answer}</label><div className="answer-row"><input id="answer" autoComplete="off" autoCapitalize="characters" maxLength={1} value={answer} onChange={event => setAnswer(event.target.value.toUpperCase())} onKeyDown={event => event.key === 'Enter' && submit()} placeholder="A – Z / 0 – 9"/><button className="primary" onClick={submit}>{t.submit} →</button></div><button className="cant-see" onClick={() => recordAnswer('')}>{t.cannot}</button>{notice && <div className="feedback" role="status">{notice}</div>}</div></div>
        {lensOpen && <aside className="lens-panel"><div className="lens-head"><div><span className="eyebrow">LIVE PREVIEW</span><h3>{t.lens}</h3></div><button className="icon-button" onClick={() => setLensOpen(false)} aria-label={t.close}>×</button></div><p>{t.lensInfo}</p><div className="lens-preview"><span style={{ filter: `blur(${blur}px)` }}>{symbol}</span></div><div className="power-readout"><span>{t.lensPower}</span><strong>{lensPower > 0 ? '+' : ''}{lensPower.toFixed(2)} D</strong></div><input aria-label={t.lensPower} className="power-slider" type="range" min="-6" max="6" step="0.25" value={lensPower} onChange={event => changeLens(event.target.value)}/><div className="slider-labels"><span>−6.00 D</span><span>0.00 D</span><span>+6.00 D</span></div><div className="lens-presets">{[-3, -2, -1, 0, 1, 2, 3].map(value => <button key={value} className={lensPower === value ? 'selected' : ''} onClick={() => changeLens(value)}>{value > 0 ? '+' : ''}{value.toFixed(2)}</button>)}</div><button className="ghost full" onClick={() => changeLens(0)}>{t.resetLens}</button><div className="warning-box small-warning">{t.notDiagnosis}</div></aside>}
      </section>}

      {page === 'eyeDone' && <section className="narrow panel centered"><div className="success-orb">✓</div><div className="eyebrow">{t.eyeDone}</div><h1>{eye === 'right' ? t.right : t.left}</h1><p>{lang === 'en' ? 'You have completed this eye’s screening sequence.' : 'इस आँख की स्क्रीनिंग पूरी हो गई है।'}</p><div className="result-metric"><strong>{score(answers)}%</strong><span>{lang === 'en' ? 'Responses correct' : 'सही जवाब'}</span></div><button className="primary full" onClick={finishEye}>{eye === 'right' ? t.nextEye : t.result} <span>→</span></button></section>}

      {(page === 'result' || page === 'historyResult') && session && <section className="results-page"><div className="page-heading"><div><div className="eyebrow"><span/> {t.result}</div><h1>{session.name}</h1><p>{t.resultsNote}</p></div><button className="primary" onClick={printReport}>▤ {t.report}</button></div><div className="result-grid"><div className="result-card"><span>{t.rightScore}</span><h2>{score(session.rightAnswers)}%</h2><p>{session.date}</p></div><div className="result-card"><span>{t.leftScore}</span><h2>{score(session.leftAnswers)}%</h2><p>{session.date}</p></div><div className="result-card"><span>{t.answered}</span><h2>{(session.rightAnswers || []).length + (session.leftAnswers || []).length}</h2><p>{t.screening}</p></div></div><div className="panel report-panel"><h2>{t.screening}</h2><p>{t.resultsNote} {t.notDiagnosis}</p><div className="report-details"><div><span>{t.date}</span><b>{session.date}</b></div><div><span>{t.lens}</span><b>{[...(session.rightLensLog || []), ...(session.leftLensLog || [])].length ? [...(session.rightLensLog || []), ...(session.leftLensLog || [])].map(power => `${power > 0 ? '+' : ''}${power.toFixed(2)} D`).join(', ') : '—'}</b></div><div><span>{t.saved}</span><b>{session.name}</b></div></div><div className="warning-box">{t.limitation}</div><div className="report-actions"><button className="primary" onClick={printReport}>{t.report}</button><button className="ghost" onClick={() => nav(page === 'historyResult' ? 'history' : 'home')}>{t.back}</button></div></div></section>}
    </main>
    <footer><span>© 2026 VisionCheck</span><span>{lang === 'en' ? 'Educational screening prototype · Not a medical device' : 'शैक्षिक स्क्रीनिंग प्रोटोटाइप · चिकित्सा उपकरण नहीं'}</span></footer>
  </div>;
}
