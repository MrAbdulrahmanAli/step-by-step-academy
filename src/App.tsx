import React, { useEffect, useRef, useState } from 'react';
import { OrderOnWhatsApp } from './order';
import { grades, phone, groupInvites, socials, gradePasswords } from './data';
import type { Grade, Lesson } from './data';
import lockup from './img/1-lockup.jpg';
import banner from './img/2-hero-banner.png';
import portrait from './img/3-portrait.png';
import portraitFull from './img/4-portrait-full.jpg';
import phBook1 from './img/5-ph-book1.png';
import phBook2 from './img/6-ph-book2.png';
import phBook3 from './img/7-ph-book3.png';
import phBook4 from './img/8-ph-book4.png';
import phBook5 from './img/9-ph-book5.png';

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
    lock: <><rect x="4.4" y="10.4" width="15.2" height="10.2" rx="2.4" /><path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6" /><path d="M12 14.6v2.2" /></>,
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
  ['contact', 'Contact'],
];

function SiteHeader({ view, go }: { view: View; go: Go }) {
  const active = view.k === 'grade' || view.k === 'lesson' || view.k === 'unitlessons' ? 'courses' : view.k;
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
          <img src={portraitFull} alt="مستر عبدالرحمن" />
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

    </div>
  );
}

function Courses({ go }: { go: Go }) {
  return (
    <div className="page" style={{ maxWidth: 1160, paddingTop: 16 }}>
      <div className="hero-sm">
        <h1>الكورسات</h1>
        <p>تسع مراحل، وست وحدات لكل صف. اختار صفك وافتح الوحدة اللي عايزها.</p>
      </div>
      <div className="sec-h" style={{ marginTop: 16 }}>
        <div><div className="eyebrow">All grades</div><h2>الصفوف</h2></div>
        <p className="sp">ابتدائي وإعدادي · الترم التاني</p>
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
        <img src={portraitFull} alt="مستر عبدالرحمن" />
        <div className="teacher-b">
          <b>مستر عبدالرحمن علي</b>
          <span>مدرس لغة إنجليزية · ابتدائي وإعدادي</span>
          <div className="tags"><span className="tag">شرح خطوة بخطوة</span><span className="tag g">فيديوهات على يوتيوب</span><span className="tag">متابعة على واتساب</span></div>
        </div>
      </div>
      <div className="card about-bio">
        <div className="about-bio-role">معلم اللغة الإنجليزية</div>
        <div className="about-bio-chips">
          <span>للتأسيس</span>
          <span>الصفوف الابتدائية</span>
          <span>الصفوف الإعدادية</span>
        </div>
        <ul className="about-bio-list">
          <li>حاصل على ليسانس اللغات والترجمة · جامعة الأزهر</li>
          <li>حاصل على دبلوم التربية · جامعة المنوفية</li>
          <li>خبرة ١٠ سنوات في تدريس اللغة الإنجليزية</li>
        </ul>
      </div>
      <div className="two">
        <div className="mini-card"><div className="ico"><Icon n="book" size={17} /></div><h3>شرح الدرس</h3><p>برجراف الدرس بالإنجليزي ومعاه ترجمته بالعربي في كل الدروس، وكلمات الدرس في الصفوف الابتدائية.</p></div>
        <div className="mini-card"><div className="ico"><Icon n="cal" size={17} /></div><h3>صفحات الكتاب</h3><p>صفحات كتاب الشرح مصورة وموجودة كاملة في صفحة كل صف.</p></div>
        <div className="mini-card"><div className="ico"><Icon n="check" size={17} /></div><h3>فيديو على يوتيوب</h3><p>فيديوهات الصف الخامس على يوتيوب، والكارت بيفتح الفيديو في تاب جديد.</p></div>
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

function LessonRows({ grade, lessons, go }: { grade: Grade; lessons: Lesson[]; go: Go }) {
  return (
    <>
      {lessons.map((l, i) => (
        <button key={l.n} type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: l.n })} className="sbs-lesson">
          <span className="sbs-l-num" style={{ background: grade.accent }}>{i + 1}</span>
          <span className="sbs-l-t">
            <b dir="ltr">{l.title}</b>
            {l.titleAr ? <em>{l.titleAr}</em> : null}
          </span>
        </button>
      ))}
    </>
  );
}

/* ------------------------------- grade gate -------------------------------- */

// قفل الصف: الطالب بيكتب باسورد صفه مرة واحدة، وبيفضل مفتوح على جهازه هو بس.
const gradeKey = (id: string) => `sbs-grade-${id}`;

function isGradeOpen(id: string): boolean {
  try { return localStorage.getItem(gradeKey(id)) === '1'; } catch (e) { return false; }
}

function openGrade(id: string) {
  try { localStorage.setItem(gradeKey(id), '1'); } catch (e) { /* ignore */ }
}

function closeGrade(id: string) {
  try { localStorage.removeItem(gradeKey(id)); } catch (e) { /* ignore */ }
}

function GradeLock({ grade, go, onOpen }: { grade: Grade; go: Go; onOpen: () => void }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState(false);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const want = (gradePasswords[grade.id] || '').trim().toLowerCase();
    if (pw.trim().toLowerCase() === want) {
      openGrade(grade.id);
      setErr(false);
      setPw('');
      onOpen();
    } else {
      setErr(true);
    }
  }
  return (
    <div className="page" style={{ maxWidth: 460 }}>
      <div className="sbs-lock">
        <div className="sbs-lock-ico" style={{ color: grade.accent }}><Icon n="lock" size={22} /></div>
        <b>{grade.label}</b>
        <span>الصف ده لطلبة {grade.label} بس. اكتب باسورد الصف وهيفضل مفتوح على جهازك.</span>
        <form className="sbs-lock-form" onSubmit={submit}>
          <input
            type="password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setErr(false); }}
            placeholder="باسورد الصف"
            dir="ltr"
            autoComplete="off"
            spellCheck={false}
            aria-label="باسورد الصف"
          />
          <button type="submit" className="btn-gold">دخول</button>
        </form>
        {err ? <em className="sbs-lock-err">الباسورد غلط، جرّب تاني.</em> : null}
      </div>
      <button type="button" onClick={() => go({ k: 'courses' })} className="sbs-back">رجوع للكورسات</button>
    </div>
  );
}

function GradePage({ grade, go, onLock }: { grade: Grade; go: Go; onLock: () => void }) {
  const units = gradeUnits(grade);
  const unitless = unitlessLessons(grade);
  // صفوف المدرسة بتتعرض بكروت وحدات دايمًا، حتى لو مفيش وحدات: الدروس اللي من غير وحدة بتاخد كارت واحد.
  const useCards = grade.lessons.length > 0 && (units.length > 0 || /^g\d+$/.test(grade.id));
  const showQuizChip = grade.id !== 'g1';
  return (
    <div className="sbs-gradepage">
      <div className="sbs-sheet">
        <div className="sbs-sheet-h" style={{ background: `linear-gradient(135deg, ${grade.accent}, ${darken(grade.accent)})` }}>
          <span className="sbs-tile">{grade.tile}</span>
          <span className="sbs-sheet-title">
            <b>{grade.label}</b>
            <em>Term 2 · {grade.lessons.length ? grade.lessons.length + ' درس' : ''}</em>
          </span>
          <button type="button" onClick={() => go({ k: 'courses' }, { replace: true })} className="sbs-x" aria-label="إغلاق">✕</button>
        </div>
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
            <LessonRows grade={grade} lessons={grade.lessons} go={go} />
          </div>
        )}
        <button type="button" className="sbs-lockout" onClick={() => { closeGrade(grade.id); onLock(); }}>تسجيل الخروج من الصف</button>
      </div>
    </div>
  );
}

function UnitLessonsPage({ grade, u, go, onLock }: { grade: Grade; u: number; go: Go; onLock: () => void }) {
  const units = gradeUnits(grade);
  const unitless = unitlessLessons(grade);
  const isFallback = u >= units.length;
  const unit = isFallback ? null : units[u];
  if (!unit && !isFallback) return <GradePage grade={grade} go={go} onLock={onLock} />;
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
          <LessonRows grade={grade} lessons={lessons} go={go} />
        </div>
        <button type="button" onClick={() => go({ k: 'grade', id: grade.id }, { replace: true })} className="sbs-sheet-f" style={{ background: accent }}>كل وحدات {grade.label}</button>
      </div>
    </div>
  );
}

/* -------------------------------- lesson page ------------------------------ */

// صفحة الدرس: العنوان، ومربع واحد بيستقبل مادة الترم التاني زي ما هي.
// المادة بتتحط في data.ts جوه الدرس نفسه: صور صفحات في material، أو ملف PDF في pdf.
// اللي بيتحط بينزل ورا بعضه في نفس المربع، من غير تابات ولا عناوين أقسام ولا تقسيمات.
function LessonPage({ grade, lesson, go }: { grade: Grade; lesson: Lesson; go: Go }) {
  const pages = lesson.material || [];
  const unitLessons = grade.lessons.filter((l) => l.unit === lesson.unit);
  const posInUnit = Math.max(1, unitLessons.findIndex((l) => l.n === lesson.n) + 1);
  const prev = grade.lessons.find((l) => l.n === lesson.n - 1);
  const next = grade.lessons.find((l) => l.n === lesson.n + 1);

  return (
    <div className="page">
      <div className="crumb">
        <button type="button" onClick={() => go({ k: 'home' })}>Home</button>
        <span>/</span>
        <button type="button" onClick={() => go({ k: 'courses' })}>Courses</button>
        <span>/</span>
        <button type="button" onClick={() => go({ k: 'grade', id: grade.id })}>{grade.label}</button>
        <span>/</span>
        <span>درس {posInUnit}</span>
      </div>

      <div className="lhero" style={{ background: `linear-gradient(135deg, ${grade.accent}, ${darken(grade.accent)})` }}>
        <span className="sbs-tile">{posInUnit}</span>
        <span className="sbs-sheet-title">
          <b dir="ltr">{lesson.title}</b>
          <em>{lesson.titleAr ? `${lesson.titleAr} · ` : ''}{lesson.unit || grade.label}</em>
        </span>
      </div>

      <div className="sbs-lesson-box">
        {lesson.pdf ? <iframe className="sbs-lesson-pdf" src={lesson.pdf} title={lesson.title} loading="lazy" /> : null}
        {pages.map((src) => (
          <img key={src} className="sbs-lesson-page" src={src} alt="" loading="lazy" />
        ))}
      </div>

      <div className="sbs-nav">
        {prev ? <button type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: prev.n })} className="sbs-nav-btn">→ الدرس السابق</button> : <span style={{ flex: 1 }} />}
        {next ? <button type="button" onClick={() => go({ k: 'lesson', id: grade.id, n: next.n })} className="sbs-nav-btn">الدرس التالي ←</button> : <span style={{ flex: 1 }} />}
      </div>
      <button type="button" onClick={() => go({ k: 'grade', id: grade.id })} className="sbs-back">رجوع لكل دروس {grade.label}</button>
    </div>
  );
}

/* --------------------------------- router --------------------------------- */

type View =
  | { k: 'home' }
  | { k: 'about' }
  | { k: 'courses' }
  | { k: 'groups' }
  | { k: 'contact' }
  | { k: 'phonics' }
  | { k: 'grade'; id: string }
  | { k: 'lesson'; id: string; n: number }
  | { k: 'unitlessons'; id: string; u: number };

function toHash(v: View): string {
  switch (v.k) {
    case 'about': return '#/about';
    case 'courses': return '#/courses';
    case 'groups': return '#/groups';
    case 'contact': return '#/contact';
    case 'phonics': return '#/phonics';
    case 'grade': return `#/g/${v.id}`;
    case 'lesson': return `#/g/${v.id}/l/${v.n}`;
    case 'unitlessons': return `#/g/${v.id}/un/${v.u}`;
    default: return '#/';
  }
}

function parseHash(): View {
  const raw = (typeof location === 'undefined' ? '' : location.hash).split('?')[0];
  const parts = raw.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (!parts.length) return { k: 'home' };
  if (parts[0] === 'g' && parts[1]) {
    const id = parts[1];
    if (parts[2] === 'un' && parts[3]) {
      const u = parseInt(parts[3], 10);
      if (!isNaN(u)) return { k: 'unitlessons', id, u };
    }
    if (parts[2] === 'l' && parts[3]) {
      const n = parseInt(parts[3], 10);
      if (!isNaN(n)) return { k: 'lesson', id, n };
    }
    // أي لينك قديم (كويز، صفحات، رحلة) بيرجع لكروت الصف.
    return { k: 'grade', id };
  }
  if (['about', 'courses', 'groups', 'contact', 'phonics'].indexOf(parts[0]) >= 0) return { k: parts[0] } as View;
  return { k: 'home' };
}

function Screen({ view, go, onOpen, onLock }: { view: View; go: Go; onOpen: () => void; onLock: () => void }) {
  if (view.k === 'home') return <Home go={go} />;
  if (view.k === 'about') return <About go={go} />;
  if (view.k === 'courses') return <Courses go={go} />;
  if (view.k === 'groups') return <Groups go={go} />;
  if (view.k === 'phonics') return <Phonics go={go} />;
  if (view.k === 'contact') return <Contact go={go} />;
  const grade = gradeById(view.id);
  if (!grade) return <Home go={go} />;
  // الصف مقفول لحد ما الطالب يكتب باسورد الصف. القفل بيغطي الوحدات والدروس كمان.
  if (!isGradeOpen(grade.id)) return <GradeLock grade={grade} go={go} onOpen={onOpen} />;
  if (view.k === 'grade') return <GradePage grade={grade} go={go} onLock={onLock} />;
  if (view.k === 'unitlessons') return <UnitLessonsPage grade={grade} u={view.u} go={go} onLock={onLock} />;
  const lesson = grade.lessons.find((l) => l.n === view.n);
  if (!lesson) return <GradePage grade={grade} go={go} onLock={onLock} />;
  return <LessonPage grade={grade} lesson={lesson} go={go} />;
}

export function App() {
  const [view, setView] = useState<View>(() => parseHash());
  // بيتحرك لما صف يتفتح أو يتقفل، عشان الشاشة ترسم تاني.
  const [, setGate] = useState(0);
  const top = useRef<HTMLDivElement>(null);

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
  // (درس، صفحة وحدة) بيستبدل العنوان بدل ما يكدّس خطوات، عشان زر الرجوع يرجع خطوة واحدة.
  const PUSH_KEYS: Record<string, boolean> = { home: true, about: true, courses: true, groups: true, phonics: true, contact: true, grade: true };
  const go = (next: View, opts?: { replace?: boolean; push?: boolean }) => {
    const target = toHash(next);
    // الرجوع من جوه الصف (درس/وحدة) للصف نفسه مش خطوة جديدة، هو نفس المدخل.
    const insideGrade = view.k === 'lesson' || view.k === 'unitlessons';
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
        <Screen view={view} go={go} onOpen={() => setGate((n) => n + 1)} onLock={() => setGate((n) => n + 1)} />
        <SiteFooter go={go} />
      </div>
  );
        }
