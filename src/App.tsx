import React, { useEffect, useRef, useState } from 'react';
import { OrderOnWhatsApp } from './order';
import { grades, phone, stats, groupInvites, socials, YT_PLACEHOLDER, unitQuizzes } from './data';
import type { Grade, Lesson, QuizQ, UnitQuiz } from './data';
import { scans } from './scans';
import lockup from './photos/lockup.jpg';
import banner from './photos/hero-banner.png';
import portrait from './photos/portrait.png';
import portraitCard from './photos/portrait-card.png';
import g1WordsPoster from './photos/g1-u1-words-poster.jpg';
import g1SentencesPoster from './photos/g1-u1-sentences-poster.jpg';
import g1U2WordsPoster from './photos/g1-u2-words-poster.jpg';
import g1U2SentencesPoster from './photos/g1-u2-sentences-poster.jpg';
import g1U3WordsPoster from './photos/g1-u3-words-poster.jpg';
import g1U3SentencesPoster from './photos/g1-u3-sentences-poster.jpg';
import g1U5WordsPoster from './photos/g1-u5-words-poster.jpg';
import g1U5SentencesPoster from './photos/g1-u5-sentences-poster.jpg';
import g1U6WordsPoster from './photos/g1-u6-words-poster.jpg';
import g1U6SentencesPoster from './photos/g1-u6-sentences-poster.jpg';
import g1U4WordsPoster from './photos/g1-u4-words-poster.jpg';
import g1U4SentencesPoster from './photos/g1-u4-sentences-poster.jpg';
import g2U1WordsPoster from './photos/g2-u1-words-poster.png';
import g2U1SentencesPoster from './photos/g2-u1-sentences-poster.png';
import g2U2WordsPoster from './photos/g2-u2-words-poster.png';
import g2U2SentencesPoster from './photos/g2-u2-sentences-poster.png';
import g2U3WordsPoster from './photos/g2-u3-words-poster.png';
import g2U3SentencesPoster from './photos/g2-u3-sentences-poster.png';
import phBook1 from './photos/ph-book1.png';
import phBook2 from './photos/ph-book2.png';
import phBook3 from './photos/ph-book3.png';
import phBook4 from './photos/ph-book4.png';
import phBook5 from './photos/ph-book5.png';
import { ytThumbs } from './yt-thumbs';
import { journeyCss, journeyBody } from './journey';
import { runJourney } from './journey-app';
import { journey2Css, journey2Body } from './journey2';
import { runJourney2 } from './journey2-app';

// فيديوهات أولى ابتدائي الأربعة متوصلة في البيانات تحت (videoYt/grammarYt/quizYt)،
// والفلاج ده بيتحكم في ظهورها. اتفتح بعد ما مستر عبدالرحمن أكد إن الأربعة بقت public
// على القناة، وكل واحد منهم اتأكد إنه بيرجع من يوتيوب قبل ما الفلاج يتفتح.
const VIDEOS_LIVE = true;

// عدد الفيديوهات الشغالة على الموقع، بيتحسب من البيانات نفسها مش رقم ثابت:
// كل فيديو يوتيوب بيتحسب مرة واحدة مهما اتكرر على أكتر من درس،
// وفيديوهات أولى ابتدائي الأربعة مش بتتحسب غير بعد ما VIDEOS_LIVE يتفتح.
function countLiveVideos(): number {
  const ids = new Set<string>();
  for (const g of grades) {
    for (const l of g.lessons) {
      if (l.yt && l.yt !== YT_PLACEHOLDER) ids.add(l.yt);
      if (VIDEOS_LIVE) {
        if (l.videoYt) ids.add(l.videoYt);
        if (l.grammarYt) ids.add(l.grammarYt);
        if (l.quizYt) ids.add(l.quizYt);
      }
    }
  }
  return ids.size;
}
const LIVE_VIDEOS = countLiveVideos();

/* --------------------------------- helpers -------------------------------- */

const ACCENT_DARK: Record<string, string> = {
  '#c2185b': '#8c0f40',
  '#ef7d1a': '#b95a0c',
  '#2e8b57': '#1d5c39',
  '#1f6fb2': '#164f80',
  '#b3261e': '#7d1a15',
  '#7b3fa0': '#54296f',
  '#c07a12': '#85530c',
  '#12857e': '#0b5a55',
  '#4457b3': '#2e3b7d',
};

function darken(hex: string) {
  return ACCENT_DARK[hex] || '#0b2340';
}

const blockColor = {
  words: '#12857e',
  grammar: '#2f6fed',
  reading: '#c07a12',
  quiz: '#8358e8',
};

type Go = (v: View, opts?: { replace?: boolean; push?: boolean }) => void;

function gradeById(id: string) {
  return grades.find((g) => g.id === id);
}

function Icon({ n, size = 18 }: { n: string; size?: number }) {
  const p: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.6" /><rect x="14" y="3" width="7" height="7" rx="1.6" /><rect x="3" y="14" width="7" height="7" rx="1.6" /><rect x="14" y="14" width="7" height="7" rx="1.6" /></>,
    users: <><circle cx="9" cy="8" r="3.2" /><path d="M2.6 20c0-3.3 2.9-5.7 6.4-5.7s6.4 2.4 6.4 5.7" /><path d="M16.8 5.4a3 3 0 0 1 0 5.4" /><path d="M18.4 14.8c1.8.7 3 2.2 3 4.1" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="M8 12.4l2.6 2.6L16 9.6" /></>,
    card: <><rect x="2.5" y="5.5" width="19" height="13" rx="2.6" /><path d="M2.5 10h19" /><path d="M6.5 14.6h4" /></>,
    doc: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9.2 12.4h5.6M9.2 16.2h5.6" /></>,
    gear: <><circle cx="12" cy="12" r="3" /><path d="M12 3v2.3M12 18.7V21M4.3 7.6l2 1.1M17.7 15.3l2 1.1M4.3 16.4l2-1.1M17.7 8.7l2-1.1" /></>,
    out: <><path d="M14 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H14" /><path d="M17 8l4 4-4 4" /><path d="M21 12H10" /></>,
    book: <><path d="M4 5.6A2.6 2.6 0 0 1 6.6 3H20v15H6.6A2.6 2.6 0 0 0 4 20.6z" /><path d="M4 20.6A2.6 2.6 0 0 1 6.6 18H20v3H6.6A2.6 2.6 0 0 1 4 20.6z" /></>,
    cal: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.6" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
    trophy: <><path d="M8 4h8v4a4 4 0 0 1-8 0z" /><path d="M8 5.6H5.6A2.4 2.4 0 0 0 8 9.2M16 5.6h2.4A2.4 2.4 0 0 1 16 9.2" /><path d="M12 12v4.2" /><path d="M8.6 20h6.8" /><path d="M10 20c0-2 .9-3 2-4 1.1 1 2 2 2 4" /></>,
    chart: <><path d="M4 20V10M10 20V4.5M16 20v-6.5M22 20H2" /></>,
    star: <><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.2-4.1 5.8-.8z" /></>,
    phone: <><path d="M6.4 3.6h3l1.5 3.9-2 1.4a12.2 12.2 0 0 0 6.2 6.2l1.4-2 3.9 1.5v3a2 2 0 0 1-2.2 2A17.6 17.6 0 0 1 4.4 5.8a2 2 0 0 1 2-2.2z" /></>,
    cap: <><path d="M12 4.2l9 4.4-9 4.4-9-4.4z" /><path d="M6.6 10.8v5.1c0 1.7 2.4 3 5.4 3s5.4-1.3 5.4-3v-5.1" /></>,
    user: <><circle cx="12" cy="8" r="3.6" /><path d="M4.6 20.4c0-3.8 3.3-6.3 7.4-6.3s7.4 2.5 7.4 6.3" /></>,
    cash: <><rect x="2.6" y="6" width="18.8" height="12" rx="2.2" /><circle cx="12" cy="12" r="2.6" /></>,
    arrow: <><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[n] || null}
    </svg>
  );
}

/* ------------------------------- site chrome ------------------------------ */

const NAV: [string, string][] = [
  ['home', 'Home'],
  ['about', 'About Us'],
  ['courses', 'Courses'],
  ['groups', 'Our Groups'],
  ['quizzes', 'Results'],
  ['contact', 'Contact'],
];

function SiteHeader({ view, go }: { view: View; go: Go }) {
  const active = view.k === 'grade' || view.k === 'lesson' || view.k === 'quiz' || view.k === 'pages' || view.k === 'journey' ? 'courses' : view.k;
  const navRef = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const nav = navRef.current;
    const el = nav ? nav.querySelector('.sh-link.on') : null;
    if (!nav || !el) return;
    const r = el.getBoundingClientRect();
    const nr = nav.getBoundingClientRect();
    if (r.left < nr.left) nav.scrollLeft -= nr.left - r.left + 12;
    else if (r.right > nr.right) nav.scrollLeft += r.right - nr.right + 12;
  }, [active]);
  useEffect(() => { setMenu(false); }, [view]);
  return (
    <div className="sh" dir="ltr">
      <div className="sh-in">
        <button type="button" onClick={() => go({ k: 'home' })} className="sh-brand">
          <img className="sh-logo" src={lockup} alt="Step By Step Academy" />
          <span className="sh-word">
            <b>Step by Step</b>
            <span>with Mr/Abdulrahman</span>
          </span>
        </button>
        <nav className="sh-nav" ref={navRef}>
          {NAV.map(([key, label]) => (
            <button key={key} type="button" onClick={() => go({ k: key } as View)} className={`sh-link${active === key ? ' on' : ''}`}>{label}</button>
          ))}
        </nav>
        <div className="sh-right">
          <div className="sh-social"><SocialRow /></div>
          <a className="sh-cta" href={phone.wa} target="_blank" rel="noreferrer"><Icon n="user" size={15} />Register Now</a>
        </div>
        <button type="button" className={`sh-burger${menu ? ' on' : ''}`} onClick={() => setMenu((m) => !m)} aria-label="القائمة" aria-expanded={menu}>
          <span /><span /><span />
        </button>
      </div>
      {menu ? (
        <div className="sh-menu">
          {NAV.map(([key, label]) => (
            <button key={key} type="button" onClick={() => { setMenu(false); go({ k: key } as View); }} className={`sh-mlink${active === key ? ' on' : ''}`}>{label}</button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function SocialIcon({ id }: { id: 'yt' | 'tt' | 'fb' | 'ig' }) {
  if (id === 'yt') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z" /></svg>;
  }
  if (id === 'tt') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.9a5.5 5.5 0 0 1-3.4-1.2 5.7 5.7 0 0 1-1.9-3.6H8.2v13.3a2.6 2.6 0 1 1-1.9-2.5V8.6a5.7 5.7 0 1 0 5 5.6V9a8.7 8.7 0 0 0 5.3 1.8V7.5c-.4 0-.8-.1-1.2-.2a5.6 5.6 0 0 1 1.2-1.4z" /></svg>;
  }
  if (id === 'fb') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-2.9h-2.8V9.3c0-.8.2-1.4 1.4-1.4h1.5V5.3A20 20 0 0 0 14.3 5c-2.2 0-3.7 1.3-3.7 3.9v2.2H8.2V14h2.4v7z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-.9 0-1.4.2-1.7.3-.4.2-.7.4-1 .7-.3.3-.5.6-.7 1-.1.3-.3.8-.3 1.7-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c0 .9.2 1.4.3 1.7.2.4.4.7.7 1 .3.3.6.5 1 .7.3.1.8.3 1.7.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c.9 0 1.4-.2 1.7-.3.4-.2.7-.4 1-.7.3-.3.5-.6.7-1 .1-.3.3-.8.3-1.7.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c0-.9-.2-1.4-.3-1.7-.2-.4-.4-.7-.7-1-.3-.3-.6-.5-1-.7-.3-.1-.8-.3-1.7-.3-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm6.2-2a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z" /></svg>;
}

function SocialRow() {
  const shown = socials.filter((s) => s.href);
  return (
    <div className="soc-row">
      {shown.map((s) => (
        <a key={s.id} className="soc" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
          <SocialIcon id={s.id} />
        </a>
      ))}
    </div>
  );
}

function SiteFooter({ go }: { go: Go }) {
  return (
    <div className="sfoot">
      <div className="sfoot-in">
        <div>
          <div className="sfoot-brand">
            <img src={lockup} alt="SBS" />
            <div>
              <b>Step By Step Academy</b>
              <span>English with Mr/Abdulrahman Ali</span>
            </div>
          </div>
          <div style={{ marginTop: 10, fontSize: 11.5, color: '#9db6d6', fontWeight: 700, lineHeight: 1.8 }}>
            شرح بسيط وأمثلة وتدريبات · من الصف الثالث الابتدائي للثالث الإعدادي
          </div>
          <SocialRow />
        </div>
        <div>
          <h4>الموقع</h4>
          {NAV.map(([key, label]) => (
            <button key={key} type="button" onClick={() => go({ k: key } as View)}>{label}</button>
          ))}
        </div>
        <div>
          <h4>تواصل</h4>
          <a href={`tel:${phone.tel}`} className="num" dir="ltr">{phone.display}</a>
          <a href={phone.wa} target="_blank" rel="noreferrer">واتساب</a>
          <button type="button" onClick={() => go({ k: 'quizzes' })}>لوحة التقييمات</button>
          <button type="button" onClick={() => go({ k: 'courses' })}>الدروس</button>
        </div>
      </div>
      <div className="sfoot-bar">
        <span>© Step By Step Academy</span>
      </div>
    </div>
  );
}

function GradeGrid({ go, vivid }: { go: Go; vivid?: boolean }) {
  // القايمة: الفونيكس الأول، وبعدها عشر صفوف. ثالثة إعدادي كارت واحد، والجروبين (بنين وبنات) في صفحة المجموعات.
  const entries = grades.map((g) => ({ ...g, key: g.id }));
  return (
    <div className={`gcards${vivid ? ' vivid-grid' : ''}`}>
      <button
        type="button"
        onClick={() => go({ k: 'phonics' })}
        className="gcard ph-entry"
        style={{ '--acc': '#0f7d8c' } as React.CSSProperties}
        aria-label="تأسيس فونيكس"
      >
        <span className="g-tile">P</span>
        <span className="g-body"><b>تأسيس فونيكس</b></span>
        <span className="g-count">٥ كتب</span>
      </button>
      {entries.map((g) => (
        <button key={g.key} type="button" onClick={() => go({ k: 'grade', id: g.id })} className="gcard" style={{ '--acc': g.accent } as React.CSSProperties}>
          <span className={`g-tile${g.tile.length > 1 ? ' len2' : ''}`}>{g.tile}</span>
          <span className="g-body">
            <b>{g.label}</b>
          </span>
          {g.lessons.length ? <span className="g-count">{g.lessons.length + ' درس'}</span> : null}
        </button>
      ))}
    </div>
  );
}

/* ---------------------------------- home ---------------------------------- */

function Home({ go }: { go: Go }) {
  // الرئيسية بالشكل اللي طلبه: البانر، ٣ كروت ميزات، كارت المستر، جروبات الصفوف، نتائج الطلاب.
  const ytUrl = (socials.filter((s) => s.id === 'yt')[0] || { href: phone.wa }).href;
  return (
    <div>
      <div className="hero" dir="ltr">
        <button type="button" className="hero-banner" onClick={() => go({ k: 'courses' })} aria-label="Join Our Courses">
          <img src={banner} alt="Step by Step Academy - Your English Journey Starts Here" />
        </button>
        <div className="hero-feats">
          <button type="button" className="hero-feat" onClick={() => go({ k: 'about' })} aria-label="Expert Guidance">
            <i><Icon n="user" size={17} /></i>
            <div><b>Expert Guidance</b><span>شرح خطوة بخطوة</span></div>
          </button>
          <button type="button" className="hero-feat" onClick={() => go({ k: 'phonics' })} aria-label="Grammar and Phonics">
            <i><Icon n="book" size={17} /></i>
            <div><b>Grammar · Phonics</b><span>Reading · Writing</span></div>
          </button>
          <button type="button" className="hero-feat" onClick={() => go({ k: 'courses' })} aria-label="All Grades">
            <i><Icon n="cap" size={17} /></i>
            <div><b>All Grades</b><span>(1st Primary - 3rd Prep)</span></div>
          </button>
        </div>
      </div>

      <div className="sec">
        <div className="card teacher tcard">
          <img src={portraitCard} alt="مستر عبدالرحمن" />
          <div className="teacher-b">
            <span className="tcard-eyebrow">Step By Step Academy</span>
            <b>مستر عبدالرحمن علي</b>
            <span>مدرس لغة إنجليزية · ابتدائي وإعدادي</span>
            <a className="tcard-num" href={`tel:${phone.tel}`} dir="ltr">{phone.display}</a>
          </div>
          <div className="tcard-btns">
            <button type="button" onClick={() => go({ k: 'about' })}>نبذة مختصرة</button>
            <a href={ytUrl} target="_blank" rel="noreferrer">فيديوهات وواجبات</a>
            <a href={phone.wa} target="_blank" rel="noreferrer">صفحة واتساب</a>
          </div>
        </div>
      </div>

      <div className="sec">
        <div className="home-h">Our Groups</div>
        <div className="home-groups">
          <div className="hgroup" style={{ '--acc': '#0f7d8c' } as React.CSSProperties}>
            <b>تأسيس فونيكس</b>
            <div className="hgroup-body">
              <span>٥ كتب تأسيس من الحروف للأصوات</span>
              <div className="hgroup-btns">
                <button type="button" className="btn-lessons" onClick={() => go({ k: 'phonics' })}>اطلب الكتب</button>
              </div>
            </div>
          </div>
          {grades.map((g) => {
            const inv = groupInvites[g.id] || [];
            return (
              <div className="hgroup" key={g.id} style={{ '--acc': g.accent } as React.CSSProperties}>
                <b>{g.label}</b>
                <div className="hgroup-body">
                <span>الجداول والواجبات بتنزل في الجروب</span>
                <div className="hgroup-btns">
                  {inv.length > 0 ? (
                    inv.map((i) => (
                      <a className="btn-wa" key={i.href} href={i.href} target="_blank" rel="noreferrer">
                        <WhatsAppIcon />
                        {inv.length > 1 ? i.label : 'واتساب'}
                      </a>
                    ))
                  ) : (
                    <a className="btn-wa" href={phone.wa} target="_blank" rel="noreferrer">
                      <WhatsAppIcon />
                      واتساب
                    </a>
                  )}
                  <button type="button" className="btn-lessons" onClick={() => go({ k: 'grade', id: g.id })}>الدروس</button>
                </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sec">
        <div className="home-h">نتائج طلابنا</div>
        <div className="home-results">
          <span className="soon-chip">قريب</span>
          <span>فرحنا بتقدّمهم، وجدول النتائج هينزل هنا أول ما يجهز.</span>
        </div>
      </div>
    </div>
  );
}
function Courses({ go }: { go: Go }) {
  return (
    <div className="page" style={{ maxWidth: 1160, paddingTop: 16 }}>
      <div className="hero-sm">
        <h1>الكورسات</h1>
        <p>تسع مراحل، {stats.lessons} درس، و{LIVE_VIDEOS} فيديو. اختار صفك وافتح أي درس.</p>
      </div>
      <div className="sec-h" style={{ marginTop: 16 }}>
        <div><div className="eyebrow">All grades</div><h2>الصفوف</h2></div>
        <p className="sp">الكلمات والبرجراف والفيديو حقيقيين · جرامر وقراءة وكويز بيتكتبوا</p>
      </div>
      <GradeGrid go={go} vivid />
    </div>
  );
}

/* -------------------------------- phonics --------------------------------- */

const PHONICS_BOOKS = [
  { n: 1, title: 'Alphabet & Sounds', ar: 'الحروف والأصوات', pages: 28, acc: '#1f6fb2', cover: phBook1, line: 'الحروف الكبيرة والصغيرة، وصوت كل حرف، وطريقة كتابته.' },
  { n: 2, title: 'Short Vowels', ar: 'الحروف المتحركة القصيرة', pages: 47, acc: '#12857e', cover: phBook2, line: 'عائلة كلمات لكل صوت، صفحة قراءة، قصة قصيرة، ومراجعة بالتوصيل والكتابة.' },
  { n: 3, title: 'Long Vowels', ar: 'الحروف المتحركة الطويلة', pages: 35, acc: '#0f9aa8', cover: phBook3, line: 'الصوت الطويل لكل حرف، وتوصيل الكلمة بالصورة، وتدريب على الخط.' },
  { n: 4, title: 'Blends & Digraphs', ar: 'الحروف المركبة', pages: 38, acc: '#c07a12', cover: phBook4, line: 'ست وحدات: bl cl · br cr · fl gl · fr gr · pl sl · dr tr.' },
  { n: 5, title: 'Letter Combinations', ar: 'تركيبات الحروف', pages: 45, acc: '#2e8b57', cover: phBook5, line: 'سبع وحدات: ar · ir · ou · oi · aw · الحروف الصامتة وغيرها.' },
];

function Phonics({ go }: { go: Go }) {
  return (
    <div className="page">
      <div className="sec vivid">
        <div className="sec-h">
          <div>
            <div className="eyebrow">Phonics</div>
            <h2>تأسيس فونيكس</h2>
          </div>
          <p className="sp">خمسة كتب من تأليفي، من الحروف الأولى لحد تركيبات الحروف، وكل كتاب بيبني على اللي قبله.</p>
        </div>
        <div className="ph-grid">
          {PHONICS_BOOKS.map((b) => (
            <div className="ph-card" key={b.n} style={{ '--acc': b.acc } as React.CSSProperties}>
              <div className="ph-cover">
                <img src={b.cover} alt={`غلاف كتاب ${b.title}`} loading="lazy" />
              </div>
              <div className="ph-body">
                <b>{b.ar}</b>
                <span className="ph-en" dir="ltr">{b.title}</span>
                <p>{b.line}</p>
                <div className="ph-meta">
                  <span className="ph-pill">{b.pages ? `${b.pages} صفحة` : null}</span>
                  <OrderOnWhatsApp material={`كتاب فونيكس ${b.n} — ${b.title}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="ph-note">
          الكتب دي من تأليفي ورسوماتي، وكل كلمة فيها ليها صورة ومعناها بالعربي.
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <button type="button" onClick={() => go({ k: 'courses' })} className="btn-outline">شوف دروس الصفوف</button>
      </div>
    </div>
  );
}

// كارت فيديو يوتيوب واحد، بيستخدم في الدرس وفي الجرامر والكويز.
function YtCard({ id, title, label }: { id: string; title: string; label: string }) {
  const thumb = ytThumbs[id] || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  return (
    <a
      className="yt-card"
      href={`https://www.youtube.com/watch?v=${id}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`${title} — على يوتيوب`}
    >
      <span className="yt-shot">
        <img
          src={thumb}
          alt=""
          loading="lazy"
          onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
        />
        <span className="yt-play"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></i></span>
      </span>
      <span className="yt-info">
        <b>{title}</b>
        <em>{label}</em>
      </span>
    </a>
  );
}

function LessonVideo({ lesson, opensAt }: { lesson: Lesson; opensAt?: string | null }) {
  // الفيديو على يوتيوب. التشغيل جوه الموقع مستحيل: صفحة الملف بتشتغل في sandbox
  // من غير allow-same-origin وreferrerpolicy=no-referrer، ويوتيوب بيرفض الإطار ده
  // (بوكس رمادي). فالكارت بيفتح الفيديو على يوتيوب في تاب جديد، والمشاهدة بتتحسب.
  // الفيديوهات اللي بتيجي كملف (زي فيديو أولى ابتدائي) بتشتغل من الموقع نفسه.
  const { yt, hosted } = lessonVideo(lesson);
  if (yt) {
    return <YtCard id={yt} title={lesson.title} label="اتفرج على يوتيوب" />;
  }
  if (hosted) {
    return <video className="sbs-vid" src={hosted.src} poster={hosted.poster} controls playsInline preload="metadata" />;
  }
  // صف مالوش فيديو: بنخفي الشيب خالص بدل ما نكتب «قريب».
  if (!opensAt) return null;
  return <div className="sbs-vid-soon"><span>فيديو الدرس</span><b>{opensAt}</b></div>;
}

function lessonVideo(lesson: Lesson) {
  const ytRaw = VIDEOS_LIVE && lesson.videoYt ? lesson.videoYt : lesson.yt;
  const yt = ytRaw && ytRaw !== YT_PLACEHOLDER ? ytRaw : null;
  const hosted = lesson.video ? HOSTED_VIDEOS[lesson.video] : null;
  return { yt, hosted };
}

// بوسترات الصور، مفتاحها اسم الملف اللي في الدرس.
const POSTERS: Record<string, string> = {
  'g1-u1-words-poster.jpg': g1WordsPoster,
  'g1-u1-sentences-poster.jpg': g1SentencesPoster,
  'g1-u2-words-poster.jpg': g1U2WordsPoster,
  'g1-u2-sentences-poster.jpg': g1U2SentencesPoster,
  'g1-u3-words-poster.jpg': g1U3WordsPoster,
  'g1-u3-sentences-poster.jpg': g1U3SentencesPoster,
  'g1-u5-words-poster.jpg': g1U5WordsPoster,
  'g1-u5-sentences-poster.jpg': g1U5SentencesPoster,
  'g1-u6-words-poster.jpg': g1U6WordsPoster,
  'g1-u6-sentences-poster.jpg': g1U6SentencesPoster,
  'g1-u4-words-poster.jpg': g1U4WordsPoster,
  'g1-u4-sentences-poster.jpg': g1U4SentencesPoster,
  'g2-u1-words-poster.png': g2U1WordsPoster,
  'g2-u1-sentences-poster.png': g2U1SentencesPoster,
  'g2-u2-words-poster.png': g2U2WordsPoster,
  'g2-u2-sentences-poster.png': g2U2SentencesPoster,
  'g2-u3-words-poster.png': g2U3WordsPoster,
  'g2-u3-sentences-poster.png': g2U3SentencesPoster,
};

// بوستر صورة بيتفتح على الشاشة كلها لما الطالب يدوس عليه.
function Poster({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="sbs-poster" onClick={() => setOpen(true)} aria-label={alt}>
        <img src={src} alt={alt} loading="lazy" />
        <span className="sbs-poster-tap">دوس على الصورة تشوفها كبيرة</span>
      </button>
      {open ? (
        <div className="sbs-poster-zoom" role="dialog" aria-label={alt} onClick={() => setOpen(false)}>
          <img src={src} alt={alt} />
          <span className="sbs-poster-close">اضغط في أي مكان للرجوع</span>
        </div>
      ) : null}
    </>
  );
}

// فيديوهات بتشتغل من الموقع نفسه، مفتاحها اسم الملف اللي في الدرس.
const HOSTED_VIDEOS: Record<string, { src: string; poster: string }> = {};
// كارت لكل صف، ولينك الجروب بييجي من groupInvites في data.ts.
const DEMO_GROUPS = [
  { id: 'g1', code: '1A', grade: 'الصف الأول الابتدائي', days: 'السبت والاثنين', time: '3:00 – 4:30 م', where: 'أونلاين · Zoom', seats: '8 أماكن' },
  { id: 'g2', code: '2B', grade: 'الصف الثاني الابتدائي', days: 'الأحد والثلاثاء', time: '3:30 – 5:00 م', where: 'أونلاين · Zoom', seats: '7 أماكن' },
  { id: 'g3', code: '3A', grade: 'الصف الثالث الابتدائي', days: 'الأحد والثلاثاء', time: '4:00 – 5:30 م', where: 'أونلاين · Zoom', seats: '6 أماكن' },
  { id: 'g4', code: '4B', grade: 'الصف الرابع الابتدائي', days: 'السبت والاثنين', time: '5:00 – 6:30 م', where: 'أونلاين · Zoom', seats: '4 أماكن' },
  { id: 'g5', code: '5A', grade: 'الصف الخامس الابتدائي', days: 'الأحد والأربعاء', time: '6:00 – 7:30 م', where: 'مجموعة صغيرة', seats: '3 أماكن' },
  { id: 'g6', code: '6A', grade: 'الصف السادس الابتدائي', days: 'الثلاثاء والخميس', time: '5:30 – 7:00 م', where: 'أونلاين · Zoom', seats: '5 أماكن' },
  { id: 'prep1', code: '1PREP', grade: 'الصف الأول الإعدادي', days: 'الأحد والأربعاء', time: '7:00 – 8:30 م', where: 'أونلاين · Zoom', seats: '6 أماكن' },
  { id: 'prep2', code: '2PREP', grade: 'الصف الثاني الإعدادي', days: 'السبت والثلاثاء', time: '7:00 – 8:30 م', where: 'أونلاين · Zoom', seats: 'مكتمل' },
  { id: 'prep3', code: '3PREP', grade: 'الصف الثالث الإعدادي', days: 'الاثنين والخميس', time: '8:00 – 9:30 م', where: 'أونلاين · Zoom', seats: '5 أماكن' },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.23 8.24m4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43-.14 0-.31-.01-.47-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29" />
    </svg>
  );
}

function Groups({ go }: { go: Go }) {
  return (
    <div className="page" style={{ maxWidth: 860 }}>
      <div className="hero-sm">
        <h1>Our Groups</h1>
        <p>المجموعات المتاحة ومواعيدها. المواعيد اللي تحت أمثلة للشكل، والمواعيد الحقيقية بتتحدد على الواتساب.</p>
      </div>
      <div className="demo-note" style={{ marginTop: 12 }}><b>تجريبي</b> أسماء المجموعات والمواعيد والأماكن دي أمثلة، مش جدول حقيقي.</div>
      {DEMO_GROUPS.map((g) => (
        <div className="grp" key={g.code}>
          <span className="grp-t">{g.code}</span>
          <span className="grp-b">
            <b>{g.grade}</b>
            <span>{g.days} · <bdi dir="ltr">{g.time}</bdi></span>
            <em>{g.where} · {g.seats}</em>
            <div className="grp-wa">
              <div className="grp-wa-row">
                {(groupInvites[g.id] || []).map((inv) => (
                  <a className="btn-wa" key={inv.href} href={inv.href} target="_blank" rel="noreferrer">
                    <WhatsAppIcon />
                    {inv.label}
                  </a>
                ))}
              </div>
              <small>الجداول والواجبات بتنزل في الجروب</small>
            </div>
          </span>
          <a className="btn-gold" href={phone.wa} target="_blank" rel="noreferrer">احجز</a>
        </div>
      ))}
      <div className="card" style={{ padding: 14, marginTop: 12, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--muted)' }}>مش لاقي مجموعة مناسبة؟ كلمني وأنا أظبطها.</span>
        <a className="btn-outline" href={`tel:${phone.tel}`} style={{ marginInlineStart: 'auto', textDecoration: 'none' }}>اتصال · <span className="num" dir="ltr">{phone.display}</span></a>
      </div>
      <button type="button" onClick={() => go({ k: 'courses' })} className="sbs-back">شوف الدروس لكل صف</button>
    </div>
  );
}

type Score = { gradeId: string; n: number; title: string; score: number; total: number; at: string };

const STORE_KEY = 'sbs-scores-v1';

function storageWorks(): boolean {
  try {
    const k = STORE_KEY + '-probe';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return true;
  } catch (e) { return false; }
}

function readScores(): Score[] {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list.filter((x) => x && typeof x.score === 'number' && typeof x.total === 'number');
  } catch (e) { return []; }
}

function writeScores(list: Score[]) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(-40))); } catch (e) { /* ignore */ }
}

// لينك نتيجة: الدرجات بتتشفّر في عنوان الصفحة، فاللينك نفسه بيحمل النتيجة.
function encodeScores(list: Score[]): string {
  try {
    const json = JSON.stringify(list.slice(-40));
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch (e) { return ''; }
}

function decodeScores(raw: string): Score[] {
  try {
    if (!raw) return [];
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    const list = JSON.parse(decodeURIComponent(escape(atob(b64))));
    if (!Array.isArray(list)) return [];
    return list.filter((x) => x && typeof x.score === 'number' && typeof x.total === 'number' && typeof x.title === 'string');
  } catch (e) { return []; }
}

function scoresFromHash(): Score[] {
  try {
    const h = location.hash || '';
    const q = h.indexOf('?');
    if (q < 0) return [];
    const param = new URLSearchParams(h.slice(q + 1)).get('s');
    return param ? decodeScores(param) : [];
  } catch (e) { return []; }
}

function mergeScores(a: Score[], b: Score[]): Score[] {
  const seen: Record<string, boolean> = {};
  const out: Score[] = [];
  a.concat(b).forEach((x) => {
    const k = x.gradeId + ':' + x.n + ':' + x.at;
    if (!seen[k]) { seen[k] = true; out.push(x); }
  });
  return out.slice(-40);
}

function pctOf(x: Score) {
  return Math.round((x.score / x.total) * 100);
}

function verdict(pct: number) {
  if (pct >= 80) return { label: 'قوي', cls: 'ok', line: 'مستواك قوي في الدرس ده. جرّب الدرس اللي بعده أو راجع الكلمات بسرعة.' };
  if (pct >= 60) return { label: 'محتاج شغل', cls: 'mid', line: 'أساسك كويس، محتاج مراجعة سريعة للكلمات والقراءة وبعدين جرّب تاني.' };
  return { label: 'راجع تاني', cls: 'low', line: 'راجع الكلمات والقراءة والبرجراف قبل ما تعيد الكويز.' };
}

function scorePill(pct: number) {
  const v = verdict(pct);
  return <span className={`pill ${v.cls}`}>{v.label}</span>;
}

function Quizzes({ go, scores }: { go: Go; scores: Score[] }) {
  const storeOk = storageWorks();
  const [showLink, setShowLink] = useState(false);
  const scoreLink = (() => {
    const base = location.origin + location.pathname + location.search;
    return base + '#/quizzes?s=' + encodeScores(scores);
  })();
  const avg = scores.length ? Math.round(scores.reduce((t, x) => t + pctOf(x), 0) / scores.length) : 0;
  return (
    <div className="page" style={{ maxWidth: 900 }}>
      <div className="hero-sm">
        <h1>لوحة التقييمات</h1>
        <p>الكويزات الجاهزة لكل صف ظاهرة تحت، والصف اللي لسه من غير كويزات مفيش جنبه زرار. بعد ما تخلص بتشوف درجتك وتقييم بكلام بسيط: مستواك إيه، وإيه اللي محتاج تراجعه.</p>
      </div>

      <div className="demo-note" style={{ marginTop: 12 }}>
        {storeOk
          ? <span><b>على جهازك</b> درجاتك بتتحفظ في المتصفح على نفس الجهاز، من غير حساب ولا تسجيل دخول.</span>
          : <span><b>الحفظ</b> النتايج بتفضل معاك طول ما الصفحة مفتوحة، وتقدر تحفظها في لينك تفتحه في أي وقت. الحفظ التلقائي على الجهاز مش متاح في نسخة الموقع دي.</span>}
      </div>

      <div className="two">
        <div className="panel">
          <div className="panel-h">
            <b>نتايجي</b>
            <span className="sp" />
            {scores.length ? <span className="pill ok">{avg}% متوسط</span> : null}
          </div>
          {scores.length ? (
            <table className="tbl">
              <thead><tr><th>الكويز</th><th>الدرجة</th><th>التقييم</th></tr></thead>
              <tbody>
                {scores.slice().reverse().slice(0, 8).map((sc, i) => (
                  <tr key={sc.at + '-' + i}>
                    <td style={{ fontWeight: 800 }}>{sc.title}</td>
                    <td className="score" dir="ltr">{sc.score} / {sc.total}</td>
                    <td>{scorePill(pctOf(sc))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)', fontWeight: 700, lineHeight: 1.8 }}>
              لسه مفيش نتايج. ابدأ أي كويز من تحت، وأول ما تخلص هتلاقي درجتك وتقييمها هنا.
            </p>
          )}
          {scores.length ? (
            <div style={{ marginTop: 12 }}>
              {showLink ? (
                <div>
                  <input
                    readOnly
                    value={scoreLink}
                    onFocus={(e) => e.currentTarget.select()}
                    dir="ltr"
                    style={{ width: '100%', fontSize: 11.5, padding: '9px 10px', borderRadius: 10, border: '1px solid #cfdaea', fontWeight: 700, color: 'var(--navy)' }}
                  />
                  <span style={{ display: 'block', marginTop: 6, fontSize: 11.5, color: 'var(--muted)', fontWeight: 700, lineHeight: 1.7 }}>
                    اعمل حفظ للينك ده أو ابعته لنفسك. لما تفتحه هتلاقي درجاتك زي ما هي.
                  </span>
                </div>
              ) : (
                <button type="button" className="btn-outline" onClick={() => setShowLink(true)}>احفظ نتيجتك في لينك</button>
              )}
            </div>
          ) : null}
        </div>
        <div className="mini-card">
          <div className="ico"><Icon n="star" size={17} /></div>
          <h3>إزاي التقييم بيشتغل</h3>
          <p>
            الكويز بيتصحح على طول وبيوريك الإجابة الصح والشرح، وفي الآخر بتاخد درجة وتقييم: قوي من 80%، محتاج شغل من 60%، وراجع تاني تحت الستين. وكل تقييم بيقولك الكلمات اللي تراجعها.
          </p>
        </div>
      </div>

      <div className="sec-h" style={{ marginTop: 18 }}>
        <div>
          <div className="eyebrow">Quizzes</div>
          <h2>كويزات الدروس</h2>
        </div>
      </div>
      {grades.map((g) => {
        const quizzes = g.lessons.filter((l) => (l.quiz && l.quiz.length) || (l.quizzes && l.quizzes.length));
        return (
          <div className="grp" key={g.id}>
            <span className="grp-t" style={{ background: g.accent, color: '#fff' }}>{g.tile}</span>
            <span className="grp-b">
              <b>{g.label}</b>
              <span>{g.lessons.length} درس{quizzes.length ? ' · ' + quizzes.length + ' كويز جاهز' : ''}</span>
            </span>
            {quizzes.length
              ? <button type="button" className="btn-gold" onClick={() => go({ k: 'quiz', id: g.id, n: quizzes[0].n })}>ابدأ الكويز</button>
              : null}
          </div>
        );
      })}
    </div>
  );
}

function Contact({ go }: { go: Go }) {
  return (
    <div className="page" style={{ maxWidth: 720 }}>
      <div className="hero-sm">
        <h1>Contact</h1>
        <p>كلمني على الواتساب أو اتصل، والرد في أسرع وقت.</p>
      </div>
      <div className="card" style={{ padding: 18, marginTop: 12, textAlign: 'center' }}>
        <img src={portrait} alt="مستر عبدالرحمن" style={{ width: 92, height: 92, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--gold)' }} />
        <div style={{ fontSize: 17, fontWeight: 900, color: 'var(--navy)', marginTop: 10 }}>مستر عبدالرحمن علي</div>
        <div style={{ fontSize: 12.5, color: 'var(--muted)', fontWeight: 700 }}>مدرس لغة إنجليزية · ابتدائي وإعدادي</div>
        <div className="num" dir="ltr" style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)', margin: '14px 0 4px', letterSpacing: '.02em' }}>{phone.display}</div>
        <div style={{ fontSize: 11.5, color: 'var(--soft)', fontWeight: 700, marginBottom: 14 }}>واتساب ومكالمات</div>
        <div style={{ display: 'flex', gap: 9, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn-gold" href={`tel:${phone.tel}`} style={{ boxShadow: 'none' }}>اتصال</a>
          <a className="btn-outline" href={phone.wa} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>واتساب</a>
        </div>
      </div>
      <div className="two">
        <div className="mini-card">
          <h3>الحصص</h3>
          <p>حصص أونلاين ومجموعات صغيرة. المواعيد بتتظبط على الواتساب حسب الصف.</p>
        </div>
        <div className="mini-card">
          <h3>التسجيل</h3>
          <p>ابعت اسم الطالب والصف، وأنا أرد عليك بمواعيد المجموعة المتاحة.</p>
          <button type="button" onClick={() => go({ k: 'groups' })} className="btn-outline" style={{ marginTop: 10 }}>شوف المجموعات</button>
        </div>
      </div>
    </div>
  );
}

function About({ go }: { go: Go }) {
  return (
    <div className="page" style={{ maxWidth: 860 }}>
      <div className="hero-sm">
        <h1>About Us</h1>
        <p>Step By Step Academy · شرح إنجليزي خطوة بخطوة، من الثالث الابتدائي للثالث الإعدادي.</p>
      </div>
      <div className="card teacher" style={{ marginTop: 12 }}>
        <img src={portraitCard} alt="مستر عبدالرحمن" />
        <div className="teacher-b">
          <b>مستر عبدالرحمن علي</b>
          <span>مدرس لغة إنجليزية · ابتدائي وإعدادي</span>
          <div className="tags"><span className="tag">شرح خطوة بخطوة</span><span className="tag g">فيديوهات على يوتيوب</span><span className="tag">متابعة على واتساب</span></div>
        </div>
      </div>
      <div className="two">
        <div className="mini-card"><div className="ico"><Icon n="book" size={17} /></div><h3>شرح الدرس</h3><p>برجراف الدرس بالإنجليزي ومعاه ترجمته بالعربي في كل الدروس، وكلمات الدرس في الصفوف الابتدائية.</p></div>
        <div className="mini-card"><div className="ico"><Icon n="cal" size={17} /></div><h3>صفحات الكتاب</h3><p>صفحات كتاب الشرح مصورة وموجودة كاملة في صفحة كل صف.</p></div>
        <div className="mini-card"><div className="ico"><Icon n="check" size={17} /></div><h3>فيديو على يوتيوب</h3><p>فيديوهات الصف الخامس على يوتيوب، والكارت بيفتح الفيديو في تاب جديد.</p></div>
        <div className="mini-card"><div className="ico"><Icon n="users" size={17} /></div><h3>لوحة التقييمات</h3><p>نتيجة الكويز بتتحفظ على جهازك، وبتقدر تبعتها في لينك يفتح تاني.</p></div>
      </div>
      <button type="button" onClick={() => go({ k: 'courses' })} className="sbs-back">شوف الصفوف والدروس</button>
    </div>
  );
}

/* ------------------------------- grade page ------------------------------- */

// الوحدات بتتجمّع من حقل unit على كل درس. أي درس من غير وحدة بيروح في كارت آخر.
function gradeUnits(grade: Grade) {
  const order: string[] = [];
  const map: Record<string, Lesson[]> = {};
  grade.lessons.forEach((l) => {
    const u = l.unit;
    if (!u) return;
    if (!map[u]) { map[u] = []; order.push(u); }
    map[u].push(l);
  });
  return order.map((name) => ({ name, lessons: map[name] }));
}

function unitlessLessons(grade: Grade) {
  return grade.lessons.filter((l) => !l.unit);
}

function filledOf(l: Lesson) {
  return {
    words: l.vocab.length > 0 || !!l.wordsImage || !!(l.wordGroups && l.wordGroups.length),
    grammar: !!l.grammar || !!l.grammarVideo || (VIDEOS_LIVE && !!l.grammarYt),
    reading: !!l.reading || !!l.readingImage,
    paragraph: l.paragraphs.length > 0,
    quiz: !!l.quiz || (l.quizzes ? l.quizzes.length > 0 : false) || !!l.quizVideo || (VIDEOS_LIVE && !!l.quizYt),
  };
}

function LessonRows({ grade, lessons, go, showQuizChip }: { grade: Grade; lessons: Lesson[]; go: Go; showQuizChip: boolean }) {
  return (
    <>
      {lessons.map((l) => {
        const f = filledOf(l);
        return (
          <button key={l.n} type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: l.n })} className="sbs-lesson">
            <span className="sbs-l-num" style={{ background: grade.accent }}>{l.n}</span>
            <span className="sbs-l-t">
              <b dir="ltr">{l.title}</b>
              {l.titleAr ? <em>{l.titleAr}</em> : null}
            </span>
            <span className="sbs-l-badges">
              {l.video || (l.yt && !l.paragraphs.length) || (VIDEOS_LIVE && !!l.videoYt) ? <Badge on color={blockColor.quiz}>فيديو</Badge> : null}
              <Badge on={f.words} color={blockColor.words}>كلمات</Badge>
              <Badge on={f.grammar} color={blockColor.grammar}>جرامر</Badge>
              <Badge on={f.reading} color={blockColor.reading}>قراءة</Badge>
              {l.paragraphs.length ? <Badge on={f.paragraph} color={grade.accent}>برجراف</Badge> : null}
              {showQuizChip ? <Badge on={f.quiz} color={blockColor.quiz}>كويز</Badge> : null}
            </span>
          </button>
        );
      })}
    </>
  );
}

function GradePage({ grade, go }: { grade: Grade; go: Go }) {
  const units = gradeUnits(grade);
  const unitless = unitlessLessons(grade);
  // صفوف المدرسة (١-٦) بتتعرض بكروت وحدات دايمًا، حتى لو مفيش وحدات: الدروس اللي من غير وحدة بتاخد كارت واحد.
  const useCards = grade.lessons.length > 0 && (units.length > 0 || /^g\d+$/.test(grade.id));
  // الصف الأول مالوش كويز درس منفصل (الكويز جوه الرحلة)، فشيب الكويز ما يظهرش عليه.
  const showQuizChip = grade.id !== 'g1';
  const vids = grade.lessons.filter((l) => (l.yt && l.yt !== YT_PLACEHOLDER) || l.video || l.grammarVideo || l.quizVideo || (VIDEOS_LIVE && !!l.videoYt)).length;
  const withWords = grade.lessons.some((l) => l.vocab.length > 0 || l.paragraphs.length > 0 || !!l.wordsImage);
  // الصف اللي دروسه من غير برجراف مكتوب: الكابشن بيتكتب من اللي موجود فعلًا.
  const videoShape = grade.lessons.length > 0 && !grade.lessons.some((l) => l.paragraphs.length > 0);
  // الكابشن بيتكتب من اللي موجود فعلًا: العنصر اللي في كل الدروس بيتكتب لوحده،
  // والعنصر اللي في بعضها بيتكتب بعدده، عشان ما يوعدش بحاجة مش موجودة في كل درس.
  const capHas = {
    video: (l: Lesson) => !!(l.video || (l.yt && l.yt !== YT_PLACEHOLDER) || (VIDEOS_LIVE && !!l.videoYt)),
    words: (l: Lesson) => !!(l.vocab.length || l.wordsImage || (l.wordGroups && l.wordGroups.length)),
    reading: (l: Lesson) => !!(l.reading || l.readingImage),
    grammar: (l: Lesson) => !!((l.grammar && l.grammar.length) || l.grammarVideo || (VIDEOS_LIVE && !!l.grammarYt)),
    quiz: (l: Lesson) => !!((l.quiz && l.quiz.length) || (l.quizzes && l.quizzes.length) || l.quizVideo || (VIDEOS_LIVE && !!l.quizYt)),
  };
  const capParts: string[] = [];
  const capAdd = (label: string, has: (l: Lesson) => boolean) => {
    const n = grade.lessons.filter(has).length;
    if (!n) return;
    capParts.push(n === grade.lessons.length ? label : `${label} في ${n} درس`);
  };
  capAdd('فيديو', capHas.video);
  capAdd('كلمات', capHas.words);
  capAdd('قراءة', capHas.reading);
  capAdd('جرامر', capHas.grammar);
  if (showQuizChip) capAdd('كويز', capHas.quiz);
  const capsLine = capParts.join(' · ');
  const capsEveryLesson = capParts.length > 0 && !capParts.some((x) => x.indexOf(' في ') >= 0);
  const withQuiz = grade.lessons.filter((l) => (l.quiz && l.quiz.length) || (l.quizzes ? l.quizzes.length : 0)).length;
  return (
    <div className="sbs-gradepage">
      <div className="sbs-sheet">
        <div className="sbs-sheet-h" style={{ background: `linear-gradient(135deg, ${grade.accent}, ${darken(grade.accent)})` }}>
          <span className="sbs-tile">{grade.tile}</span>
          <span className="sbs-sheet-title">
            <b>{grade.label}</b>
            <em>Term 1 · {grade.lessons.length ? grade.lessons.length + ' درس' : ''}</em>
          </span>
          <button type="button" onClick={() => go({ k: 'courses' }, { replace: true })} className="sbs-x" aria-label="إغلاق">✕</button>
        </div>
        <div className="sbs-sheet-cap">
          {!grade.lessons.length
            ? 'الصف ده لسه فاضي · المنهج هيضاف أول ما يوصل'
            : videoShape
              ? (capsLine ? (capsEveryLesson ? `${capsLine} لكل درس` : capsLine) : 'المحتوى بيتنزل درس درس')
              : 'كلمات وبرجراف لكل درس'
                + (vids ? ` · فيديو لـ${vids} درس` : '')
                + (withQuiz ? ` · جرامر وقراءة وكويز في ${withQuiz} درس` : ' · جرامر وقراءة وكويز لسه')}
        </div>
        {grade.id === 'g1' || grade.id === 'g2' ? (
          <button type="button" className="sbs-journey-btn" onClick={() => go({ k: 'journey', id: grade.id })}>
            <b>Grammar Journey</b>
            <span>رحلة الجرامر · محطات وكويزات</span>
          </button>
        ) : null}
        {unitQuizzes.filter((u) => u.grade === grade.id).length ? (
          <div style={{ margin: '0 6px 12px' }}>
            <div style={{ fontSize: 11.5, fontWeight: 900, color: '#5b6b7f', margin: '0 2px 6px' }}>كويزات الوحدات</div>
            <div style={{ display: 'grid', gap: 8 }}>
              {unitQuizzes.filter((u) => u.grade === grade.id).map((u) => (
                <button key={u.unit} type="button" onClick={() => go({ k: 'unitquiz', id: grade.id, u: u.unit })} className="sbs-lesson">
                  <span className="sbs-l-num" dir="ltr" style={{ background: grade.accent }}>{u.label || u.unit}</span>
                  <span className="sbs-l-t"><b dir="ltr">{u.title}</b><em>{u.titleAr}</em></span>
                  <span className="sbs-l-badges"><Badge on color={blockColor.quiz}>{u.bank.length} سؤال</Badge></span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
        {useCards ? (
          <div className="sbs-units">
            {units.length ? <div className="sbs-units-h">وحدات {grade.label}</div> : null}
            {units.map((u, i) => (
              <button key={u.name} type="button" onClick={() => go({ k: 'unitlessons', id: grade.id, u: i })} className="un-card" style={{ ['--acc' as any]: grade.accent }}>
                <span className="un-n">{i + 1}</span>
                <span className="un-body">
                  <b dir="ltr">{u.name}</b>
                  <span>{u.lessons.length} {u.lessons.length === 1 ? 'درس' : 'دروس'}</span>
                </span>
                <span className="un-cta">الدروس</span>
              </button>
            ))}
            {unitless.length ? (
              <button key="__unitless" type="button" onClick={() => go({ k: 'unitlessons', id: grade.id, u: units.length })} className="un-card" style={{ ['--acc' as any]: '#8a97a8' }}>
                <span className="un-n">·</span>
                <span className="un-body">
                  <b>دروس من غير وحدة</b>
                  <span>{unitless.length} {unitless.length === 1 ? 'درس' : 'دروس'}</span>
                </span>
                <span className="un-cta">الدروس</span>
              </button>
            ) : null}
          </div>
        ) : (
          <div className="sbs-sheet-list">
            {!grade.lessons.length ? (
              <div className="sbs-soon" style={{ margin: '10px 6px' }}>
                <span className="sbs-soon-chip" style={{ borderColor: grade.accent, color: grade.accent }}>{grade.label}</span>
                <span>دروس الصف ده هتتضاف هنا أول ما المنهج يوصل</span>
                <a href={phone.wa} target="_blank" rel="noreferrer" style={{ fontSize: 11.5, fontWeight: 900, color: grade.accent, textDecoration: 'none' }}>ابعت المنهج على واتساب</a>
              </div>
            ) : null}
            <LessonRows grade={grade} lessons={grade.lessons} go={go} showQuizChip={showQuizChip} />
          </div>
        )}
        {grade.pages.count > 0 ? (
          <button type="button" onClick={() => go({ k: 'pages', id: grade.id })} className="sbs-sheet-f" style={{ background: grade.accent }}>صفحات الشرح كاملة</button>
        ) : null}
      </div>
    </div>
  );
}

function UnitLessonsPage({ grade, u, go }: { grade: Grade; u: number; go: Go }) {
  const units = gradeUnits(grade);
  const unitless = unitlessLessons(grade);
  const isFallback = u >= units.length;
  const unit = isFallback ? null : units[u];
  if (!unit && !isFallback) return <GradePage grade={grade} go={go} />;
  const lessons = unit ? unit.lessons : unitless;
  const name = unit ? unit.name : 'دروس من غير وحدة';
  const accent = unit ? grade.accent : '#8a97a8';
  const showQuizChip = grade.id !== 'g1';
  return (
    <div className="sbs-gradepage">
      <div className="sbs-sheet">
        <div className="sbs-sheet-h" style={{ background: `linear-gradient(135deg, ${accent}, ${darken(accent)})` }}>
          <span className="sbs-tile">{unit ? u + 1 : '·'}</span>
          <span className="sbs-sheet-title">
            <b dir={unit ? 'ltr' : 'rtl'}>{name}</b>
            <em>{grade.label} · {lessons.length} {lessons.length === 1 ? 'درس' : 'دروس'}</em>
          </span>
          <button type="button" onClick={() => go({ k: 'grade', id: grade.id }, { replace: true })} className="sbs-x" aria-label="إغلاق">✕</button>
        </div>
        <div className="sbs-sheet-list">
          <LessonRows grade={grade} lessons={lessons} go={go} showQuizChip={showQuizChip} />
        </div>
        <button type="button" onClick={() => go({ k: 'grade', id: grade.id }, { replace: true })} className="sbs-sheet-f" style={{ background: accent }}>كل وحدات {grade.label}</button>
      </div>
    </div>
  );
}

function Badge({ on, color, children, dimLabel }: { on: boolean; color: string; children: React.ReactNode; dimLabel?: boolean }) {
  // dimLabel: الشيب بيفضل باسمه (كلمات/قراءة/جرامر/كويز). الشيب اللي مش جاهز بيتخفي خالص.
  if (!on && !dimLabel) return null;
  return <span className={`sbs-b${on ? '' : ' soon'}`} style={on ? { background: color } : undefined}>{children}</span>;
}

function Soon({ color, label, note }: { color: string; label: string; note?: string | null }) {
  return (
    <div className="sbs-soon">
      <span className="sbs-soon-chip" style={{ borderColor: color, color }}>{label}</span>
      {note ? <span>{note}</span> : null}
    </div>
  );
}

/* -------------------------------- lesson page ------------------------------ */

function LessonPage({ grade, lesson, go }: { grade: Grade; lesson: Lesson; go: Go }) {
  const [tab, setTab] = useState('words');
  const ids: Record<string, string> = { words: 'words', grammar: 'grammar', reading: 'reading', paragraph: 'paragraph', quiz: 'quiz' };
  const paraLabel = lesson.paragraphs.length ? 'برجراف' : 'فيديو';
  const baseTabs = grade.hasVideo
    ? [['words', 'كلمات', blockColor.words], ['grammar', 'جرامر', blockColor.grammar], ['reading', 'قراءة', blockColor.reading], ['paragraph', paraLabel, grade.accent], ['quiz', 'كويز', blockColor.quiz]]
    : [['words', 'كلمات', blockColor.words], ['grammar', 'جرامر', blockColor.grammar], ['reading', 'قراءة', blockColor.reading], ['paragraph', paraLabel, grade.accent]];
  // شيب الكويز واحد بس: لو الدرس فيه كويزات بناخد شيب الكويز الأصلي ونحط مكانه واحد.
  const tabsAll = lesson.quizzes && lesson.quizzes.length
    ? [...baseTabs.filter((t) => t[0] !== 'quiz'), ['quiz', 'كويز', blockColor.quiz]]
    : baseTabs;
  const wordsPoster = lesson.wordsImage ? POSTERS[lesson.wordsImage] : undefined;
  const readingPoster = lesson.readingImage ? POSTERS[lesson.readingImage] : undefined;
  const grammarVideo = lesson.grammarVideo ? HOSTED_VIDEOS[lesson.grammarVideo] : undefined;
  const quizVideo = lesson.quizVideo ? HOSTED_VIDEOS[lesson.quizVideo] : undefined;
  // الجملة اللي بتظهر مكان الفيديو، لكل درس على حدة (النهاردة / بكرة / قريب).
  const openNote = lesson.videoNote !== undefined ? lesson.videoNote : (grade.videoOpensAt ? `يفتح الساعة ${grade.videoOpensAt}` : null);
  // كارت الفيديو/البرجراف بيظهر بس لو فيه حاجة تتعرض فعلًا.
  const vid = lessonVideo(lesson);
  const hasVideoBlock = lesson.paragraphs.length > 0 || (grade.hasVideo && (!!openNote || !!vid.yt || !!vid.hosted));
  const grammarYt = VIDEOS_LIVE && lesson.grammarYt ? lesson.grammarYt : null;
  const quizYt = VIDEOS_LIVE && lesson.quizYt ? lesson.quizYt : null;
  // بلوك الكويز بيظهر بس لو وراه حاجة: كويزات، أو فيديو كويز، أو ميعاد فيديو لسه جاي.
  const hasQuizBlock = !!((lesson.quizzes && lesson.quizzes.length) || quizYt || quizVideo || (lesson.quiz && lesson.quiz.length) || (grade.hasVideo && !!openNote));
  // الشيب بيظهر بس لو وراه محتوى فعلًا: القسم الفاضي بيفضل مكانه بعلامة «قريب» تحت،
  // فمافيش شيب بيودّي لمكان فاضي.
  const hasWordsBlock = !!((lesson.wordGroups && lesson.wordGroups.length) || wordsPoster || lesson.vocab.length);
  const hasGrammarBlock = !!((lesson.grammar && lesson.grammar.length) || grammarVideo || grammarYt);
  const hasReadingBlock = !!(readingPoster || lesson.reading);
  const tabs = tabsAll.filter((t) => (t[0] !== 'words' || hasWordsBlock) && (t[0] !== 'grammar' || hasGrammarBlock) && (t[0] !== 'reading' || hasReadingBlock) && (t[0] !== 'paragraph' || hasVideoBlock) && (t[0] !== 'quiz' || hasQuizBlock));
  const total = grade.lessons.length;
  const prev = grade.lessons.find((l) => l.n === lesson.n - 1);
  const next = grade.lessons.find((l) => l.n === lesson.n + 1);

  function jump(key: string) {
    setTab(key);
    const el = document.getElementById(`sbs-sec-${ids[key]}`);
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="page">
      <div className="crumb">
        <button type="button" onClick={() => go({ k: 'home' })}>Home</button>
        <span>/</span>
        <button type="button" onClick={() => go({ k: 'courses' })}>Courses</button>
        <span>/</span>
        <button type="button" onClick={() => go({ k: 'grade', id: grade.id })}>{grade.label}</button>
        <span>/</span>
        <span>درس {lesson.n}</span>
      </div>

      <div className="lhero" style={{ background: `linear-gradient(135deg, ${grade.accent}, ${darken(grade.accent)})` }}>
        <span className="sbs-tile">{lesson.n}</span>
        <span className="sbs-sheet-title">
          <b dir="ltr">{lesson.title}</b>
          <em>درس {lesson.n} من {total}{lesson.titleAr ? ` · ${lesson.titleAr}` : ''}</em>
        </span>
      </div>

      {lesson.intro ? <div className="sbs-intro">{lesson.intro}</div> : null}

      <div className="sbs-tabs">
        {tabs.map(([key, label, color]) => (
          <button key={key} type="button" onClick={() => jump(key)} className={`sbs-tab${tab === key ? ' on' : ''}`} style={tab === key ? { background: color as string } : undefined}>{label}</button>
        ))}
      </div>

      <div className="sbs-card" id="sbs-sec-words">
        <div className="sbs-card-h" style={{ background: blockColor.words }}>كلمات الدرس</div>
        <div className="sbs-card-b">
          {lesson.wordGroups && lesson.wordGroups.length ? (
            <div>
              {lesson.wordGroups.map((wg) => (
                <div key={wg.title}>
                  <div className="sbs-g-title" dir="rtl">{wg.title}</div>
                  <div className="sbs-words">
                    {wg.rows.map((r) => (
                      <div className="sbs-word" key={r.en}>
                        <b dir="ltr">{r.en}</b>
                        <span dir="rtl">{r.ar}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : wordsPoster ? (
            <Poster src={wordsPoster} alt="بوستر كلمات الدرس" />
          ) : lesson.vocab.length ? (
            <div className="sbs-words">
              {lesson.vocab.map((v) => (
                <div className="sbs-word" key={v.en}>
                  <b dir="ltr">{v.en}</b>
                  <span>{v.ar || 'المعنى هيتضاف'}</span>
                </div>
              ))}
            </div>
          ) : <Soon color={blockColor.words} label="كلمات" />}
        </div>
      </div>

      <div className="sbs-card" id="sbs-sec-grammar">
        <div className="sbs-card-h" style={{ background: blockColor.grammar }}>جرامر</div>
        <div className="sbs-card-b">
          {openNote && !grammarYt && lesson.grammar && lesson.grammar.length ? <div className="sbs-explain">{`فيديو الجرامر ${openNote}`}</div> : null}
          {grammarYt ? <YtCard id={grammarYt} title="جرامر الوحدة" label="What's your name? · على يوتيوب" /> : null}
          {grammarVideo ? (
            <video className="sbs-vid" src={grammarVideo.src} poster={grammarVideo.poster} controls playsInline preload="metadata" />
          ) : null}
          {lesson.grammar && lesson.grammar.length ? lesson.grammar.map((g, gi) => (
            <div key={g.title}>
              <div className="sbs-g-title">{g.title}</div>
              {gi === 0 || g.explain !== (lesson.grammar || [])[gi - 1].explain ? <div className="sbs-explain">{g.explain}</div> : null}
              {g.rows && g.rows.length ? g.rows.map((r, i) => (
                <div className="sbs-g-rule" key={i}>
                  <div className="sbs-g-line">
                    {r.n ? <span className="sbs-g-num">{r.n}</span> : null}
                    {r.parts.map((p, j) => (
                      <span className="sbs-g-tok" key={j} dir={p.d === 'rtl' ? 'rtl' : 'ltr'}>{p.t}</span>
                    ))}
                  </div>
                  {r.exEn || r.exAr ? (
                    <div className="sbs-ex">
                      {r.exEn ? <em dir="ltr">{r.exEn}</em> : null}
                      {r.exAr ? <span dir="rtl">{r.exAr}</span> : null}
                    </div>
                  ) : null}
                </div>
              )) : g.examples.map((ex) => (
                <div className="sbs-ex" key={ex.en}>
                  <em dir="ltr">{ex.en}</em>
                  <span>{ex.ar}</span>
                </div>
              ))}
            </div>
          )) : grammarVideo || grammarYt ? null : <Soon color={blockColor.grammar} label="جرامر" note={openNote ? `الفيديو ${openNote}` : null} />}
        </div>
      </div>

      <div className="sbs-card" id="sbs-sec-reading">
        <div className="sbs-card-h" style={{ background: blockColor.reading }}>قراءة</div>
        <div className="sbs-card-b">
          {lesson.storyYt ? <YtCard id={lesson.storyYt} title="القصة · فيديو" label="على يوتيوب" /> : null}
          {readingPoster ? (
            <Poster src={readingPoster} alt="بوستر جمل الدرس" />
          ) : lesson.reading ? (
            <div>
              <div className="sbs-g-title">{lesson.reading.title}</div>
              {lesson.reading.passage ? <div className="sbs-en" dir="ltr">{lesson.reading.passage}</div> : null}
              <div className="sbs-chips" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {lesson.reading.questions.map((q, qi) => <ReadingChip key={`${q.q}-${qi}`} q={q.q} a={q.a} color={blockColor.reading} />)}
              </div>
            </div>
          ) : <Soon color={blockColor.reading} label="قراءة" />}
          {lesson.credit ? <div className="sbs-credit" dir="rtl">{lesson.credit}</div> : null}
        </div>
      </div>

      {hasVideoBlock ? (
      <div className="sbs-card" id="sbs-sec-paragraph">
        <div className="sbs-card-h" style={{ background: grade.accent }}>{lesson.paragraphs.length ? 'برجراف · فيديو وشرح' : 'فيديو وشرح'}</div>
        <div className="sbs-card-b">
          {grade.hasVideo ? <LessonVideo lesson={lesson} opensAt={openNote} /> : null}
          {lesson.paragraphs.map((p, i) => (
            <div key={i}>
              <div className="sbs-en" dir="ltr">{p.en}</div>
              <div className="sbs-ar">{p.ar}</div>
            </div>
          ))}
        </div>
      </div>
      ) : null}

      {lesson.quizzes && lesson.quizzes.length ? (
        <div className="sbs-card" id="sbs-sec-quiz">
          <div className="sbs-card-h" style={{ background: blockColor.quiz }}>كويز الوحدة</div>
          <div className="sbs-card-b">
            {lesson.quizzes.map((qz) => (
              <div className="sbs-cta" key={qz.key} style={{ marginBottom: 10 }}>
                <div>
                  <b>{qz.label}</b>
                  <span>{qz.bank.length} أسئلة</span>
                </div>
                <button type="button" onClick={() => go({ k: 'quiz', id: grade.id, n: lesson.n, q: qz.key })} className="btn-gold">ابدأ الكويز</button>
              </div>
            ))}
          </div>
        </div>
      ) : quizYt ? (
        <div className="sbs-card" id="sbs-sec-quiz">
          <div className="sbs-card-h" style={{ background: blockColor.quiz }}>كويز الدرس</div>
          <div className="sbs-card-b">
            <YtCard id={quizYt} title="كويز الوحدة" label="على يوتيوب" />
          </div>
        </div>
      ) : quizVideo ? (
        <div className="sbs-card" id="sbs-sec-quiz">
          <div className="sbs-card-h" style={{ background: blockColor.quiz }}>كويز الدرس</div>
          <div className="sbs-card-b">
            <video className="sbs-vid" src={quizVideo.src} poster={quizVideo.poster} controls playsInline preload="metadata" />
            {lesson.quiz ? <button type="button" onClick={() => go({ k: 'quiz', id: grade.id, n: lesson.n })} className="btn-gold">ابدأ الكويز</button> : null}
          </div>
        </div>
      ) : grade.hasVideo && hasQuizBlock ? (
        <div className="sbs-cta" id="sbs-sec-quiz">
          <div>
            <b>كويز الدرس</b>
            <span>{lesson.quiz ? `${lesson.quiz.length} أسئلة على الدرس` : openNote ? `الفيديو ${openNote}` : ''}</span>
          </div>
          {lesson.quiz
            ? <button type="button" onClick={() => go({ k: 'quiz', id: grade.id, n: lesson.n })} className="btn-gold">ابدأ الكويز</button>
            : null}
        </div>
      ) : null}

      <div className="sbs-nav">
        {prev ? <button type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: prev.n })} className="sbs-nav-btn">→ الدرس السابق</button> : <span style={{ flex: 1 }} />}
        {next ? <button type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: next.n })} className="sbs-nav-btn">الدرس التالي ←</button> : <span style={{ flex: 1 }} />}
      </div>
      <button type="button" onClick={() => go({ k: 'grade', id: grade.id })} className="sbs-back">رجوع لكل دروس {grade.label}</button>
    </div>
  );
}

function ReadingChip({ q, a, color }: { q: string; a: string; color: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className="sbs-chip"
      dir={open ? 'rtl' : 'ltr'}
      style={{ borderColor: color, color, textAlign: open ? 'right' : 'left' }}
      onClick={() => setOpen(!open)}
    >
      {open ? <span className="sbs-chip-a">{a}</span> : q}
    </button>
  );
}

/* ---------------------------------- quiz ---------------------------------- */

type Shuffled = { q: string; kind: 'mc' | 'fill' | 'reorder'; options: string[]; answer: number; explain: string; words?: string[]; sentence?: string };

function shuffle<T>(list: T[]): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function QuizPage({ grade, lesson, go, addScore, quizKey }: { grade: Grade; lesson: Lesson; go: Go; addScore: (x: Score) => void; quizKey?: string }) {
  const build = (): Shuffled[] => {
    const qs = lesson.quizzes && lesson.quizzes.length
      ? (lesson.quizzes.find((x) => x.key === quizKey) || lesson.quizzes[0]).bank
      : (lesson.quiz || []);
    return shuffle(qs).map((item) => {
      if (item.kind === 'reorder') {
        return { q: item.q, kind: 'reorder' as const, options: [], answer: 0, explain: item.explain, words: shuffle(item.words || []), sentence: item.sentence || '' };
      }
      const pairs = item.options.map((text, i) => ({ text, right: i === item.answer }));
      const mixed = shuffle(pairs);
      return { q: item.q, kind: item.kind === 'fill' ? ('fill' as const) : ('mc' as const), options: mixed.map((p) => p.text), answer: mixed.findIndex((p) => p.right), explain: item.explain };
    });
  };
  const [questions, setQuestions] = useState<Shuffled[]>(build);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [roPlaced, setRoPlaced] = useState<number[]>([]);
  const [roOk, setRoOk] = useState<boolean | null>(null);

  const current = questions[index];
  const total = questions.length;
  const isRo = !!current && current.kind === 'reorder';
  const answered = isRo ? roOk !== null : picked !== null;

  function pick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    if (i === current.answer) setScore((s) => s + 1);
  }
  function nextQuestion() {
    if (index + 1 >= total) {
      setDone(true);
      addScore({ gradeId: grade.id, n: lesson.n, title: lesson.title, score, total, at: new Date().toISOString() });
      return;
    }
    setIndex(index + 1);
    setPicked(null);
    setRoPlaced([]);
    setRoOk(null);
  }
  function retry() {
    setQuestions(build());
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
    setRoPlaced([]);
    setRoOk(null);
  }

  if (!total) {
    return (
      <div className="page">
        <button type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: lesson.n })} className="sbs-back">رجوع للدرس</button>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((score / total) * 100);
    const v = verdict(pct);
    return (
      <div className="page">
        <div className="sbs-result">
          <div className="sbs-ring" style={{ background: `conic-gradient(${blockColor.words} ${(score / total) * 360}deg, #e6edf7 0)` }}>
            <i dir="ltr">{score} / {total}</i>
          </div>
          <div className="sbs-r-title">{v.label} · صح {score} من {total}</div>
          <div className="sbs-r-line">{v.line}</div>
          <div className="sbs-fb" style={{ textAlign: 'start' }}>
            <b style={{ display: 'block', marginBottom: 6 }}>راجع دي</b>
            {lesson.vocab.length
              ? lesson.vocab.map((w) => (
                <span key={w.en} style={{ display: 'inline-block', marginInlineEnd: 10 }}>
                  <b dir="ltr">{w.en}</b>{w.ar ? ' · ' + w.ar : ''}
                </span>
              ))
              : null}
          </div>
          <div className="sbs-r-btns" style={{ marginTop: 14 }}>
            <button type="button" className="btn-gold" onClick={retry}>حاول تاني</button>
            <button type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: lesson.n })} className="btn-outline">راجع الدرس</button>
            <button type="button" onClick={() => go({ k: 'quizzes' })} className="btn-outline">لوحة التقييمات</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="crumb">
        <button type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: lesson.n })}>درس {lesson.n}</button>
        <span>/</span>
        <span>كويز</span>
      </div>
      <div className="sbs-qhead">
        <span className="sbs-qcount">سؤال {index + 1} من {total}</span>
        <span className="sbs-qbar" dir="ltr"><i style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%`, background: blockColor.quiz }} /></span>
      </div>
      <div className="sbs-qcard">
        <div className="sbs-qtext" dir={isRo ? 'rtl' : 'ltr'}>{current.q}</div>
        {isRo ? (
          <>
            <div
              dir="ltr"
              style={{
                minHeight: 48,
                border: `1.5px dashed ${roOk === null ? '#b9cbe6' : roOk ? '#1fa97a' : '#e07a7a'}`,
                background: roOk === null ? '#fbfdff' : roOk ? '#e8f8f1' : '#fdeeee',
                borderRadius: 12,
                padding: '8px 10px',
                marginBottom: 10,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                alignItems: 'center',
              }}
            >
              {roPlaced.length === 0 ? <span style={{ color: '#8aa0bb', fontSize: 12.5, fontWeight: 700 }}>اضغط الكلمات بالترتيب</span> : null}
              {roPlaced.map((wi, pos) => (
                <button
                  type="button"
                  key={`p${pos}`}
                  onClick={() => { if (roOk !== null) return; setRoPlaced(roPlaced.filter((_, p) => p !== pos)); }}
                  style={{ background: '#fff', border: '1.5px solid #e2eaf5', borderRadius: 11, padding: '7px 11px', fontSize: 13.5, fontWeight: 800, color: '#24384f', cursor: roOk === null ? 'pointer' : 'default' }}
                >
                  {(current.words || [])[wi]}
                </button>
              ))}
            </div>
            <div dir="ltr" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {(current.words || []).map((w, i) => (roPlaced.includes(i) ? null : (
                <button
                  type="button"
                  key={`w${i}`}
                  onClick={() => { if (roOk !== null) return; setRoPlaced([...roPlaced, i]); }}
                  style={{ background: '#fbfdff', border: '1.5px solid #e2eaf5', borderRadius: 11, padding: '7px 11px', fontSize: 13.5, fontWeight: 800, color: '#24384f', cursor: roOk === null ? 'pointer' : 'default' }}
                >
                  {w}
                </button>
              )))}
            </div>
            {roPlaced.length === (current.words || []).length && roOk === null ? (
              <button
                type="button"
                className="btn-gold"
                style={{ marginTop: 12 }}
                onClick={() => {
                  const made = roPlaced.map((i) => (current.words || [])[i]).join(' ').replace(/\s+/g, ' ').trim();
                  const target = (current.sentence || '').replace(/\s+/g, ' ').trim();
                  const norm = (x: string) => x.toLowerCase().replace(/[.!?؟]/g, '').trim();
                  const ok = norm(made) === norm(target);
                  setRoOk(ok);
                  if (ok) setScore((sc) => sc + 1);
                }}
              >
                تحقق
              </button>
            ) : null}
          </>
        ) : current.options.map((opt, i) => {
          let cls = 'sbs-opt';
          if (picked !== null) {
            if (i === current.answer) cls += ' ok';
            else if (i === picked) cls += ' no';
          }
          return (
            <button type="button" key={opt} className={cls} dir="ltr" onClick={() => pick(i)}>{opt}</button>
          );
        })}
        {answered ? <div className="sbs-fb">{isRo ? (roOk ? 'صح · ' : 'غلط · ') + (current.sentence || '') : (picked === current.answer ? 'صح · ' : 'غلط · ') + current.explain}</div> : null}
      </div>
      {answered ? (
        <button type="button" className="sbs-next" onClick={nextQuestion}>{index + 1 >= total ? 'شوف النتيجة' : 'التالي'}</button>
      ) : null}
      <button type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: lesson.n })} className="sbs-back">رجوع للدرس</button>
    </div>
  );
}

/* -------------------------------- scan pages ------------------------------- */

function PagesPage({ grade, go }: { grade: Grade; go: Go }) {
  const imgs = scans[grade.id] || [];
  return (
    <div className="page">
      <div className="crumb">
        <button type="button" onClick={() => go({ k: 'courses' })}>Courses</button>
        <span>/</span>
        <button type="button" onClick={() => go({ k: 'grade', id: grade.id })}>{grade.label}</button>
        <span>/</span>
        <span>صفحات الشرح</span>
      </div>
      <div className="lhero" style={{ background: `linear-gradient(135deg, ${grade.accent}, ${darken(grade.accent)})` }}>
        <span className="sbs-tile"><Icon n="doc" size={19} /></span>
        <span className="sbs-sheet-title"><b>صفحات الشرح كاملة</b><em>{grade.label} · {imgs.length} صفحة</em></span>
      </div>
      <div style={{ height: 14 }} />
      {imgs.length ? imgs.map((src, i) => (
        <figure className="sbs-scan" key={src}>
          <img src={src} alt={`صفحة ${i + 1}`} loading="lazy" />
          <figcaption>صفحة {i + 1} من {imgs.length}</figcaption>
        </figure>
      )) : null}
      <button type="button" onClick={() => go({ k: 'grade', id: grade.id })} className="sbs-back">رجوع لدروس {grade.label}</button>
    </div>
  );
}

/* ------------------------------ unit quiz page ----------------------------- */

type UQItem = { item: QuizQ; options: string[]; answer: number; words: string[] };

function UnitQuizPage({ quiz, grade, go }: { quiz: UnitQuiz; grade: Grade; go: Go }) {
  const PER = 20;
  const build = (): UQItem[] =>
    shuffle(quiz.bank).slice(0, Math.min(PER, quiz.bank.length)).map((item) => {
      const kind = item.kind || 'mc';
      if (kind === 'reorder') return { item, options: [], answer: -1, words: shuffle(item.words || []) };
      if (kind === 'bracket' || kind === 'punct') return { item, options: [], answer: -1, words: [] };
      const pairs = item.options.map((text, i) => ({ text, right: i === item.answer }));
      const mixed = shuffle(pairs);
      return { item, options: mixed.map((p) => p.text), answer: mixed.findIndex((p) => p.right), words: [] };
    });

  const [qs, setQs] = useState<UQItem[]>(build);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [ok, setOk] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [placed, setPlaced] = useState<number[]>([]);

  const cur = qs[index];
  const total = qs.length;
  const norm = (x: string) => x.replace(/[\u2018\u2019`]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();

  if (!total) {
    return (
      <div className="page">
        <button type="button" onClick={() => go({ k: 'grade', id: grade.id })} className="sbs-back">رجوع للدروس</button>
      </div>
    );
  }

  const kind = (cur.item.kind || 'mc') as string;

  function next() {
    if (index + 1 >= total) { setDone(true); return; }
    setIndex(index + 1); setPicked(null); setTyped(''); setOk(null); setPlaced([]);
  }
  function retry() {
    setQs(build()); setIndex(0); setPicked(null); setTyped(''); setOk(null); setScore(0); setDone(false); setPlaced([]);
  }
  function pick(i: number) {
    if (ok !== null) return;
    setPicked(i);
    const good = i === cur.answer;
    setOk(good);
    if (good) setScore((s) => s + 1);
  }
  function checkTyped() {
    if (ok !== null || !typed.trim()) return;
    const want = [cur.item.sentence || ''].concat(cur.item.accept || []).map(norm);
    const good = want.indexOf(norm(typed)) >= 0;
    setOk(good);
    if (good) setScore((s) => s + 1);
  }
  function checkOrder() {
    if (ok !== null) return;
    const made = placed.map((i) => cur.words[i]).join(' ');
    const good = norm(made) === norm(cur.item.sentence || '');
    setOk(good);
    if (good) setScore((s) => s + 1);
  }

  if (done) {
    const pct = Math.round((score / total) * 100);
    const v = verdict(pct);
    return (
      <div className="page">
        <div className="sbs-result">
          <div className="sbs-ring" style={{ background: `conic-gradient(${blockColor.words} ${(score / total) * 360}deg, #e6edf7 0)` }}>
            <i dir="ltr">{score} / {total}</i>
          </div>
          <div className="sbs-r-title">{v.label} · صح {score} من {total}</div>
          <div className="sbs-r-line">{v.line}</div>
          <div className="sbs-fb" style={{ textAlign: 'start' }}>
            <b style={{ display: 'block', marginBottom: 6 }}>كويز {quiz.title}</b>
            <span>البنك فيه {quiz.bank.length} سؤال · كل محاولة بتجيب {Math.min(PER, quiz.bank.length)} سؤال.</span>
          </div>
          <div className="sbs-r-btns" style={{ marginTop: 14 }}>
            <button type="button" className="btn-gold" onClick={retry}>حاول تاني</button>
            <button type="button" onClick={() => go({ k: 'grade', id: grade.id })} className="btn-outline">رجوع للدروس</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="crumb">
        <button type="button" onClick={() => go({ k: 'grade', id: grade.id })}>{grade.label}</button>
        <span>/</span>
        <span>كويز الوحدة <span dir="ltr">{quiz.label || quiz.unit}</span></span>
      </div>
      <div className="sbs-qhead">
        <span className="sbs-qcount">سؤال {index + 1} من {total}</span>
        <span className="sbs-qbar" dir="ltr"><i style={{ width: `${((index + (ok !== null ? 1 : 0)) / total) * 100}%`, background: blockColor.quiz }} /></span>
      </div>
      <div className="sbs-qcard">
        <div className="sbs-qtext" dir="ltr">{cur.item.q}</div>
        {kind === 'box' && cur.item.box ? (
          <div dir="ltr" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {cur.item.box.map((w) => (
              <span key={w} style={{ background: '#f2f7ff', border: '1.5px solid #dbe7f6', borderRadius: 10, padding: '5px 10px', fontSize: 12.5, fontWeight: 900, color: '#24384f' }}>{w}</span>
            ))}
          </div>
        ) : null}
        {kind === 'reorder' ? (
          <>
            <div
              dir="ltr"
              style={{
                minHeight: 48,
                border: `1.5px dashed ${ok === null ? '#b9cbe6' : ok ? '#1fa97a' : '#e07a7a'}`,
                background: ok === null ? '#fbfdff' : ok ? '#e8f8f1' : '#fdeeee',
                borderRadius: 12,
                padding: '8px 10px',
                marginBottom: 10,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                alignItems: 'center',
              }}
            >
              {placed.length === 0 ? <span style={{ color: '#8aa0bb', fontSize: 12.5, fontWeight: 700 }}>اضغط الكلمات بالترتيب</span> : null}
              {placed.map((wi, pos) => (
                <button
                  type="button"
                  key={`p${pos}`}
                  onClick={() => { if (ok !== null) return; setPlaced(placed.filter((_, p) => p !== pos)); }}
                  style={{ background: '#fff', border: '1.5px solid #e2eaf5', borderRadius: 11, padding: '7px 11px', fontSize: 13.5, fontWeight: 800, color: '#24384f', cursor: ok === null ? 'pointer' : 'default' }}
                >
                  {cur.words[wi]}
                </button>
              ))}
            </div>
            <div dir="ltr" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {cur.words.map((w, i) => (placed.indexOf(i) >= 0 ? null : (
                <button
                  type="button"
                  key={`w${i}`}
                  onClick={() => { if (ok !== null) return; setPlaced(placed.concat([i])); }}
                  style={{ background: '#fbfdff', border: '1.5px solid #e2eaf5', borderRadius: 11, padding: '7px 11px', fontSize: 13.5, fontWeight: 800, color: '#24384f', cursor: ok === null ? 'pointer' : 'default' }}
                >
                  {w}
                </button>
              )))}
            </div>
            {placed.length === cur.words.length && ok === null ? (
              <button type="button" className="btn-gold" style={{ marginTop: 12 }} onClick={checkOrder}>تحقق</button>
            ) : null}
          </>
        ) : kind === 'bracket' || kind === 'punct' ? (
          <>
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              dir="ltr"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={kind === 'punct' ? 'Type the sentence with punctuation' : 'Type the answer in English'}
              disabled={ok !== null}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); checkTyped(); } }}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                border: `1.5px solid ${ok === null ? '#dbe7f6' : ok ? '#1fa97a' : '#e07a7a'}`,
                background: ok === null ? '#fbfdff' : ok ? '#e8f8f1' : '#fdeeee',
                borderRadius: 12,
                padding: '11px 12px',
                fontSize: 15,
                fontWeight: 800,
                color: '#24384f',
                textAlign: 'start',
              }}
            />
            {ok === null ? <button type="button" className="btn-gold" style={{ marginTop: 12 }} onClick={checkTyped}>تحقق</button> : null}
          </>
        ) : cur.options.map((opt, i) => {
          let cls = 'sbs-opt';
          if (ok !== null) {
            if (i === cur.answer) cls += ' ok';
            else if (i === picked) cls += ' no';
          }
          return (
            <button type="button" key={opt} className={cls} dir="ltr" onClick={() => pick(i)}>{opt}</button>
          );
        })}
        {ok !== null ? (
          <div className="sbs-fb">
            {(ok ? 'صح · ' : 'غلط · ')
              + (kind === 'mc' || kind === 'box' ? cur.item.explain : (cur.item.sentence || '') + ' · ' + cur.item.explain)}
          </div>
        ) : null}
      </div>
      {ok !== null ? <button type="button" className="sbs-next" onClick={next}>{index + 1 >= total ? 'شوف النتيجة' : 'التالي'}</button> : null}
      <button type="button" onClick={() => go({ k: 'grade', id: grade.id })} className="sbs-back">رجوع للدروس</button>
    </div>
  );
}

/* --------------------------------- router --------------------------------- */

type View =
  | { k: 'home' }
  | { k: 'about' }
  | { k: 'courses' }
  | { k: 'groups' }
  | { k: 'quizzes' }
  | { k: 'contact' }
  | { k: 'grade'; id: string }
  | { k: 'pages'; id: string }
  | { k: 'journey'; id: string }
  | { k: 'phonics' }
  | { k: 'lesson'; id: string; n: number }
  | { k: 'quiz'; id: string; n: number; q?: string }
  | { k: 'unitlessons'; id: string; u: number }
  | { k: 'unitquiz'; id: string; u: number };

function toHash(v: View): string {
  switch (v.k) {
    case 'about': return '#/about';
    case 'courses': return '#/courses';
    case 'groups': return '#/groups';
    case 'quizzes': return '#/quizzes';
    case 'contact': return '#/contact';
    case 'phonics': return '#/phonics';
    case 'grade': return `#/g/${v.id}`;
    case 'pages': return `#/g/${v.id}/pages`;
    case 'journey': return `#/g/${v.id}/journey`;
    case 'lesson': return `#/g/${v.id}/l/${v.n}`;
    case 'quiz': return `#/g/${v.id}/l/${v.n}/quiz`;
    case 'unitlessons': return `#/g/${v.id}/un/${v.u}`;
    case 'unitquiz': return `#/g/${v.id}/u/${v.u}`;
    default: return '#/';
  }
}

function parseHash(): View {
  const raw = (typeof location === 'undefined' ? '' : location.hash).split('?')[0];
  const parts = raw.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (!parts.length) return { k: 'home' };
  if (parts[0] === 'g' && parts[1]) {
    const id = parts[1];
    if (parts[2] === 'pages') return { k: 'pages', id };
    if (parts[2] === 'journey') return { k: 'journey', id };
    if (parts[2] === 'un' && parts[3]) {
      const u = parseInt(parts[3], 10);
      if (!isNaN(u)) return { k: 'unitlessons', id, u };
    }
    if (parts[2] === 'u' && parts[3]) {
      const u = parseInt(parts[3], 10);
      if (!isNaN(u)) return { k: 'unitquiz', id, u };
    }
    if (parts[2] === 'l' && parts[3]) {
      const n = parseInt(parts[3], 10);
      if (!isNaN(n)) return parts[4] === 'quiz' ? { k: 'quiz', id, n } : { k: 'lesson', id, n };
    }
    return { k: 'grade', id };
  }
  if (['about', 'courses', 'groups', 'quizzes', 'contact', 'phonics'].indexOf(parts[0]) >= 0) return { k: parts[0] } as View;
  return { k: 'home' };
}

function JourneyPage({ grade, go }: { grade: Grade; go: Go }) {
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host || host.shadowRoot) return;
    const sh = host.attachShadow({ mode: 'open' });
    // كل صف له رحلة الجرامر بتاعته: الصف الأول والتاني، ونفس الهارنس.
    const J = grade.id === 'g2'
      ? { css: journey2Css, body: journey2Body, run: runJourney2 }
      : { css: journeyCss, body: journeyBody, run: runJourney };
    sh.innerHTML = `<style>${J.css}</style><div id="gjroot">${J.body}</div>`;
    const root = sh.querySelector('#gjroot');
    try { J.run(root, window); } catch (err) { if (root) root.insertAdjacentText('beforeend', 'ERR ' + String(err)); }
  }, []);
  return (
    <div className="sbs-journey-overlay">
      <div ref={hostRef} className="sbs-journey-host" />
      <div className="sbs-journey-foot">
        <button type="button" onClick={() => go({ k: 'grade', id: grade.id })}>← الرجوع لموقع Step By Step</button>
        <span>Icons: Twemoji (CC-BY 4.0)</span>
      </div>
    </div>
  );
}

function Screen({ view, go, scores, addScore }: { view: View; go: Go; scores: Score[]; addScore: (x: Score) => void }) {
  if (view.k === 'home') return <Home go={go} />;
  if (view.k === 'about') return <About go={go} />;
  if (view.k === 'courses') return <Courses go={go} />;
  if (view.k === 'groups') return <Groups go={go} />;
  if (view.k === 'quizzes') return <Quizzes go={go} scores={scores} />;
  if (view.k === 'phonics') return <Phonics go={go} />;
  if (view.k === 'contact') return <Contact go={go} />;
  const grade = gradeById(view.id);
  if (!grade) return <Home go={go} />;
  if (view.k === 'grade') return <GradePage grade={grade} go={go} />;
  if (view.k === 'unitlessons') return <UnitLessonsPage grade={grade} u={view.u} go={go} />;
  // صفحات الشرح والرحلة مالهمش صفحة غير لما يكون فيهم حاجة تتعرض: بدل ما الصفحة
  // تفتح فاضية (٠ صفحة أو رحلة مش بتاعت الصف ده) بترجع لكروت الصف.
  if (view.k === 'pages') return (scans[grade.id] || []).length ? <PagesPage grade={grade} go={go} /> : <GradePage grade={grade} go={go} />;
  if (view.k === 'journey') return grade.id === 'g1' || grade.id === 'g2' ? <JourneyPage grade={grade} go={go} /> : <GradePage grade={grade} go={go} />;
  if (view.k === 'unitquiz') {
    const uq = unitQuizzes.filter((x) => x.grade === grade.id && x.unit === view.u)[0];
    return uq ? <UnitQuizPage key={uq.unit} quiz={uq} grade={grade} go={go} /> : <Home go={go} />;
  }
  const lesson = grade.lessons.find((l) => l.n === view.n);
  if (!lesson) return <Home go={go} />;
  // الدرس اللي لسه من غير كويز: اللينك بيفتح الدرس نفسه بدل صفحة كويز فاضية بزر رجوع بس.
  const hasLessonQuiz = !!((lesson.quiz && lesson.quiz.length) || (lesson.quizzes && lesson.quizzes.length));
  if (view.k === 'quiz') return hasLessonQuiz ? <QuizPage grade={grade} lesson={lesson} go={go} addScore={addScore} quizKey={view.q} /> : <LessonPage grade={grade} lesson={lesson} go={go} />;
  return <LessonPage grade={grade} lesson={lesson} go={go} />;
}

export function App() {
  const [view, setView] = useState<View>(() => parseHash());
  const [scores, setScores] = useState<Score[]>(() => mergeScores(scoresFromHash(), readScores()));
  const top = useRef<HTMLDivElement>(null);

  const addScore = (x: Score) => {
    setScores((prev) => {
      const next = prev.concat([x]);
      writeScores(next);
      return next;
    });
  };

  const scrollTop = () => {
    const el = top.current;
    if (el && el.scrollIntoView) {
      try { el.scrollIntoView({ block: 'start' }); } catch (e) { /* ignore */ }
    }
  };

  useEffect(() => {
    const onHash = () => { setView(parseHash()); scrollTop(); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // الهيستوري: صفحة جديدة (الرئيسية/الصفوف/الصف نفسه) بتفتح خطوة واحدة، والتنقل الجوهري
  // (درس، كويز، صفحة وحدة) بيستبدل العنوان بدل ما يكدّس خطوات، عشان زر الرجوع يرجع خطوة واحدة.
  const PUSH_KEYS: Record<string, boolean> = { home: true, about: true, courses: true, groups: true, quizzes: true, phonics: true, contact: true, grade: true };
  const go = (next: View, opts?: { replace?: boolean; push?: boolean }) => {
    const target = toHash(next);
    // الرجوع من جوه الصف (درس/كويز/وحدة/صفحات/رحلة) للصف نفسه مش خطوة جديدة، هو نفس المدخل.
    const insideGrade = view.k === 'lesson' || view.k === 'quiz' || view.k === 'unitlessons' || view.k === 'unitquiz' || view.k === 'pages' || view.k === 'journey';
    const backToGrade = next.k === 'grade' && insideGrade;
    if (typeof location !== 'undefined' && location.hash !== target) {
      const push = opts && typeof opts.push === 'boolean'
        ? opts.push
        : opts && opts.replace
          ? false
          : !!PUSH_KEYS[next.k] && !backToGrade;
      if (push) {
        location.hash = target;
      } else {
        // replaceState مبيطلقش hashchange، فبنطلقه بنفسنا عشان أي راوتر بيسمع على الحدث يفضل شغال.
        try {
          history.replaceState(null, '', target);
          window.dispatchEvent(new Event('hashchange'));
        } catch (e) {
          location.hash = target;
        }
      }
      setView(next);
    } else {
      setView(next);
    }
    scrollTop();
  };

  return (
      <div className="sbs-app" ref={top}>
        <SiteHeader view={view} go={go} />
        <Screen view={view} go={go} scores={scores} addScore={addScore} />
        <SiteFooter go={go} />
      </div>
  );
}
