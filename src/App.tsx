import { useEffect, useMemo, useState } from 'react';
import {
  AppWindow,
  ArrowUpLeft,
  BookOpen,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Heart,
  Moon,
  Search,
  Sparkles,
  Sun,
  X
} from 'lucide-react';
import { COURSES, CourseItem } from './data/courses';

const THEME_KEY = 'it_study_hub_theme_v1';

const COURSE_ICONS: Record<CourseItem['id'], typeof Cpu> = {
  electronics: Cpu,
  winforms: AppWindow,
  database: Database,
  web: Globe
};

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COURSES;
    return COURSES.filter((course) => {
      const hay = [
        course.code,
        course.titleAr,
        course.titleEn,
        course.summary,
        ...course.highlights,
        ...course.topics
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  const matchingTopicJumps = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out: { topic: string; course: CourseItem }[] = [];
    for (const c of COURSES) {
      for (const t of c.topics) {
        if (t.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)) {
          out.push({ topic: t, course: c });
        }
      }
    }
    return out.slice(0, 8);
  }, [query]);

  return (
    <div className="hub-root">
      {/* Sticky Single Neo-Brutalist Header */}
      <header className="top-header">
        <div className="container header-bar">
          <div className="brand-group">
            <span className="brand-pill" dir="ltr">
              IT • HUB
            </span>
            <span className="brand-title">بوابة المراجعة الشاملة</span>
          </div>

          <div className="header-actions">
            <nav className="quick-course-links" aria-label="وصول سريع للمواد">
              {COURSES.map((c) => (
                <a
                  key={c.id}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`nav-course-pill ${c.themeClass}`}
                  dir="ltr"
                >
                  {c.code}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="icon-action-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label="تبديل الوضع الليلي والنهاري"
              title={theme === 'light' ? 'الوضع الليلي' : 'الوضع النهاري'}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="container main-content">
        {/* Hero Card + Quick Search / Jump Bar */}
        <section className="hero-card">
          <div className="hero-stripe" aria-hidden="true">
            <span className="s-elec" />
            <span className="s-win" />
            <span className="s-db" />
            <span className="s-web" />
          </div>

          <div className="hero-body">
            <div className="hero-kicker">
              <Sparkles size={14} />
              <span dir="ltr">SEMESTER STUDY PORTAL • 4 COURSES</span>
            </div>
            <h1>كل منصات المراجعة والعملي في مكان واحد</h1>
            <p>
              وصول سريع ومباشر لمواد الترم الأربعة: المحاضرات المشروحة، ملفات <bdi dir="ltr">PDF</bdi> وبنوك الأسئلة، بطاقات المراجعة، المحررات والمختبرات العملية، والامتحانات الشاملة.
            </p>

            {/* Quick Search & Topic Jump */}
            <div className="search-wrap">
              <div className="search-box">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث باسم المادة أو الموضوع (مثال: Logic Gates, Timer, SELECT, PostBack, Box Model, PDF)..."
                  aria-label="ابحث في المواد والمواضيع"
                />
                {query && (
                  <button
                    type="button"
                    className="clear-btn"
                    onClick={() => setQuery('')}
                    aria-label="مسح البحث"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {matchingTopicJumps.length > 0 && (
                <div className="jump-results">
                  <span className="jump-label">انتقال سريع:</span>
                  {matchingTopicJumps.map((item, idx) => (
                    <a
                      key={`${item.course.id}-${idx}`}
                      href={item.course.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`jump-chip ${item.course.themeClass}`}
                    >
                      <bdi dir="ltr">{item.topic}</bdi>
                      <span className="jump-course-code" dir="ltr">
                        {item.course.code}
                      </span>
                      <ArrowUpLeft size={13} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4 Course Cards Grid */}
        <section className="courses-section" aria-label="المواد الدراسية">
          <div className="section-head">
            <div className="section-head-title">
              <BookOpen size={20} />
              <h2>المواد الدراسية المتاحة</h2>
            </div>
            <span className="section-sub">اضغط على أي مادة للانتقال مباشرة إلى منصتها</span>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="neo-card empty-card">
              <p>لم يتم العثور على مادة مطابقة لـ "{query}". جرّب البحث بكلمة مثل `SQL` أو `ASP.NET` أو `WinForms` أو `Logic`.</p>
              <button
                type="button"
                className="btn-reset"
                onClick={() => setQuery('')}
              >
                عرض جميع المواد
              </button>
            </div>
          ) : (
            <div className="courses-grid">
              {filteredCourses.map((course) => {
                const Icon = COURSE_ICONS[course.id];
                return (
                  <article
                    key={course.id}
                    className={`neo-card course-card ${course.themeClass}`}
                  >
                    <div className="course-top-band">
                      <div className="course-band-left">
                        <span className="course-icon-box">
                          <Icon size={20} />
                        </span>
                        <div>
                          <span className="course-code-pill" dir="ltr">
                            {course.code}
                          </span>
                          <div className="course-en-title" dir="ltr">
                            {course.titleEn}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="course-body">
                      <h3 className="course-ar-title">{course.titleAr}</h3>
                      <p className="course-summary">{course.summary}</p>

                      <ul className="highlights-list">
                        {course.highlights.map((item, idx) => (
                          <li key={idx}>
                            <CheckCircle2 size={15} className="hl-icon" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="topics-row">
                        {course.topics.map((topic, idx) => (
                          <span key={idx} className="topic-chip" dir="ltr">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="course-footer">
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="launch-btn"
                      >
                        <span>افتح منصة المادة</span>
                        <ArrowUpLeft size={17} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Warm Credit Card for Eng. Mahmoud El-Ogly */}
        <section className="credit-section" aria-label="شكر وتقدير">
          <div className="credit-card">
            <div className="credit-icon-wrap">
              <Heart size={20} fill="currentColor" />
            </div>
            <div className="credit-content">
              <div className="credit-title">شكر وتقدير خاص</div>
              <p>
                جزيل الشكر لـ <strong>م. محمود الأوچلي (<bdi dir="ltr">Eng. Mahmoud El-Ogly</bdi>)</strong> على مجهوده الرائع في إعداد وشرح سلسلة فيديوهات <bdi dir="ltr">ASP.NET Web Forms</bdi> لمقرر <bdi dir="ltr">IT 201</bdi>، جعل الله ذلك في ميزان حسناته.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Warm Minimal Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-dua">دعواتكم 🤍</span>
          <span className="footer-sep" aria-hidden="true">•</span>
          <p dir="ltr">
            © 2026 • Developed by{' '}
            <a
              href="https://omartarshan.github.io/Portfolio/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Eng. Omar Tarshan
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
