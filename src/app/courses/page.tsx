'use client';

import Link from 'next/link';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */

const completeCourse = {
  badge: 'Best Value',
  icon: 'fa-chart-bar',
  tag: 'Beginner → Industry-Ready',
  title: 'Complete Data Analytics Course',
  desc: 'One complete program covering all 6 tools — Excel, SQL, Power BI, Python, NumPy & Pandas — ending with a real portfolio capstone project.',
  price: '₹3,999',
  original: '₹8,999',
  duration: '3 Months',
  tools: 'Excel · SQL · Power BI · Python · NumPy · Pandas',
  highlights: [
    'All 6 tools in one structured program',
    'Week-by-week guided curriculum',
    'Live weekend classes + lifetime recordings',
    'Capstone project for your portfolio',
    'Certificate of Completion',
    'Telegram community support',
  ],
  months: [
    {
      label: 'Month 1',
      color: '#4f46e5',
      weeks: [
        {
          week: 'Week 1',
          title: 'Excel Foundations',
          topics: ['Interface, shortcuts & cell references', 'SUM, AVERAGE, COUNT, MIN, MAX', 'IF, IFS, nested IF, IFERROR', 'SUMIF, SUMIFS, COUNTIF, COUNTIFS'],
        },
        {
          week: 'Week 2',
          title: 'Excel — Pivot Tables & Dashboards',
          topics: ['VLOOKUP, INDEX+MATCH, XLOOKUP', 'Pivot Tables, Pivot Charts & Slicers', 'Power Query — import, clean, merge', 'Project: Sales Performance Dashboard'],
        },
        {
          week: 'Week 3',
          title: 'SQL Foundations',
          topics: ['SELECT, WHERE, ORDER BY, LIMIT, DISTINCT', 'Filtering: AND, OR, IN, BETWEEN, LIKE, IS NULL', 'Aggregate functions: COUNT, SUM, AVG, MIN, MAX', 'GROUP BY and HAVING'],
        },
        {
          week: 'Week 4',
          title: 'SQL — Advanced Queries',
          topics: ['INNER, LEFT, RIGHT, FULL OUTER JOINs', 'Subqueries and CTEs (WITH clause)', 'Window Functions: ROW_NUMBER, RANK, LAG, LEAD', 'Project: E-commerce Sales Analysis'],
        },
      ],
    },
    {
      label: 'Month 2',
      color: '#06b6d4',
      weeks: [
        {
          week: 'Week 5',
          title: 'Power BI — Data Modelling',
          topics: ['Connect to Excel, CSV & SQL databases', 'Power Query transforms in Power BI', 'Star schema: fact & dimension tables', 'DAX basics: SUM, COUNT, CALCULATE, FILTER'],
        },
        {
          week: 'Week 6',
          title: 'Power BI — Dashboards & DAX',
          topics: ['Time intelligence: TOTALYTD, SAMEPERIODLASTYEAR', 'RANKX, TOPN, DIVIDE, VAR…RETURN', 'Report design: bookmarks, drillthrough, RLS', 'Project: HR Analytics Dashboard (4 pages)'],
        },
        {
          week: 'Week 7',
          title: 'Python Foundations',
          topics: ['Variables, data types, operators, f-strings', 'if/elif/else, for loops, while loops', 'Lists, tuples, dictionaries, sets', 'Functions, *args, lambda, error handling'],
        },
        {
          week: 'Week 8',
          title: 'Python — Visualisation & Project',
          topics: ['Matplotlib: bar, line, scatter, subplots, savefig', 'Seaborn: heatmap, boxplot, pairplot, set_theme', 'File handling: CSV, JSON, os module', 'Project: Automated Monthly PDF Report'],
        },
      ],
    },
    {
      label: 'Month 3',
      color: '#10b981',
      weeks: [
        {
          week: 'Week 9',
          title: 'NumPy & Pandas Foundations',
          topics: ['NumPy arrays, indexing, vectorised ops, boolean masking', 'Pandas: Series, DataFrame, read_csv, head/info/describe', 'Column selection, loc, iloc, boolean filtering, query', 'Data cleaning: nulls, duplicates, astype, str accessor'],
        },
        {
          week: 'Week 10',
          title: 'Pandas — Transformations & Merging',
          topics: ['sort_values, assign, apply, map, pd.cut / pd.qcut', 'GroupBy: agg, transform, filter, named aggregation', 'pd.merge (inner/left/outer), pd.concat, df.join', 'pivot_table — the Pandas version of Excel pivot'],
        },
        {
          week: 'Week 11',
          title: 'Pandas — Time Series & EDA',
          topics: ['pd.to_datetime, resample, rolling, shift, dt accessor', 'Full EDA workflow: distributions, correlations, outliers', 'Combining Pandas + Matplotlib + Seaborn for charts', 'Export clean data to CSV → import into Power BI'],
        },
        {
          week: 'Week 12',
          title: '🏆 Capstone Project',
          topics: ['SQL queries → Pandas cleaning → Power BI dashboard', 'Full EDA notebook with 6 charts', '3-page Power BI dashboard published online', 'GitHub repo + README — your interview portfolio'],
        },
      ],
    },
  ],
};

const individualCourses = [
  {
    icon: 'fa-file-excel',
    color: '#10b981',
    tag: '1 Month · Beginner',
    title: 'Excel for Data Analytics',
    desc: 'Master Excel from scratch — formulas, pivot tables, Power Query, and interactive dashboards. Used in 90%+ of companies.',
    price: '₹1,499',
    original: '₹2,999',
    duration: '1 Month · 4 Weeks',
    weeks: [
      {
        week: 'Week 1',
        title: 'Formulas & Functions',
        topics: ['Interface, shortcuts, cell references (relative vs absolute)', 'SUM, AVERAGE, COUNT, MIN, MAX, COUNTA', 'IF, nested IF, IFS, IFERROR', 'SUMIF, SUMIFS, COUNTIF, COUNTIFS, AVERAGEIF'],
      },
      {
        week: 'Week 2',
        title: 'Lookup & Text Functions',
        topics: ['VLOOKUP, HLOOKUP and their limitations', 'INDEX + MATCH (the professional alternative)', 'XLOOKUP (Excel 365)', 'LEFT, RIGHT, MID, TRIM, CONCATENATE, TEXT'],
      },
      {
        week: 'Week 3',
        title: 'Pivot Tables & Charts',
        topics: ['Creating pivot tables from raw data', 'Grouping by date (month, quarter, year)', 'Pivot charts linked to pivot tables', 'Bar, line, combo charts with data labels & trendlines'],
      },
      {
        week: 'Week 4',
        title: 'Power Query & Dashboard',
        topics: ['Importing CSV, Excel and web data', 'Renaming, filtering, merging tables in Power Query', 'Slicers linked to multiple pivot tables', 'Project: Sales Performance Dashboard — exported as PDF'],
      },
    ],
  },
  {
    icon: 'fa-database',
    color: '#4f46e5',
    tag: '1 Month · Beginner–Intermediate',
    title: 'SQL Mastery',
    desc: 'The #1 skill in 85% of data analyst job descriptions. Go from zero to writing complex queries confidently.',
    price: '₹1,499',
    original: '₹2,999',
    duration: '1 Month · 4 Weeks',
    weeks: [
      {
        week: 'Week 1',
        title: 'SQL Basics',
        topics: ['SELECT *, specific columns, aliases (AS)', 'WHERE, ORDER BY, LIMIT, DISTINCT', 'Comparison & logical operators: =, !=, AND, OR, NOT', 'Range & list: BETWEEN, IN, LIKE, IS NULL'],
      },
      {
        week: 'Week 2',
        title: 'Aggregations & JOINs',
        topics: ['COUNT, SUM, AVG, MIN, MAX', 'GROUP BY and HAVING (vs WHERE)', 'INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN', 'Joining 3+ tables in one query'],
      },
      {
        week: 'Week 3',
        title: 'Subqueries & CTEs',
        topics: ['Subquery in WHERE, SELECT, FROM', 'WITH cte_name AS (…) — Common Table Expressions', 'Multiple CTEs chained together', 'String & date functions: CONCAT, YEAR, DATEDIFF, CAST'],
      },
      {
        week: 'Week 4',
        title: 'Window Functions & Project',
        topics: ['ROW_NUMBER, RANK, DENSE_RANK with OVER & PARTITION BY', 'LAG, LEAD — compare to previous/next row', 'Running totals with SUM() OVER()', 'Project: E-commerce Sales Analysis (8 real queries)'],
      },
    ],
  },
  {
    icon: 'fa-chart-pie',
    color: '#06b6d4',
    tag: '1 Month · Intermediate',
    title: 'Power BI & DAX',
    desc: 'Turn raw data into interactive BI dashboards. Connect SQL directly to Power BI and publish reports online.',
    price: '₹1,499',
    original: '₹2,999',
    duration: '1 Month · 4 Weeks',
    weeks: [
      {
        week: 'Week 1',
        title: 'Power BI & Power Query',
        topics: ['Connect to Excel, CSV, and SQL databases', 'Power Query: rename, filter, split, change types', 'Merge queries (JOIN equivalent) and append (UNION)', 'Custom columns and conditional columns'],
      },
      {
        week: 'Week 2',
        title: 'Data Modelling & DAX Basics',
        topics: ['Star schema: fact tables and dimension tables', 'Relationships, cardinality, cross-filter direction', 'Measures vs calculated columns — critical difference', 'SUM, AVERAGE, COUNT, CALCULATE, FILTER, ALL'],
      },
      {
        week: 'Week 3',
        title: 'Advanced DAX & Visuals',
        topics: ['Time intelligence: TOTALYTD, SAMEPERIODLASTYEAR, DATEADD', 'RANKX, TOPN, DIVIDE, SWITCH, VAR…RETURN', 'Cards, slicers, matrices, maps, treemaps', 'Drillthrough pages and custom tooltips'],
      },
      {
        week: 'Week 4',
        title: 'Report Design & Project',
        topics: ['Themes, backgrounds, bookmarks, navigation buttons', 'Row-level security (RLS) setup', 'Publish to Power BI Service — share & schedule refresh', 'Project: HR Analytics Dashboard (4-page report)'],
      },
    ],
  },
  {
    icon: 'fa-brands fa-python',
    color: '#f59e0b',
    tag: '1 Month · Beginner–Intermediate',
    title: 'Python, NumPy & Pandas',
    desc: 'Python for data analytics — from basics to Pandas data manipulation and Matplotlib visualisation, ending with a capstone project.',
    price: '₹1,999',
    original: '₹3,999',
    duration: '1 Month · 4 Weeks',
    weeks: [
      {
        week: 'Week 1',
        title: 'Python Foundations',
        topics: ['Variables, data types, operators, f-strings', 'if/elif/else, for loops, while loops, range()', 'Lists, tuples, dictionaries, sets, list comprehensions', 'Functions, default args, *args, lambda, try/except'],
      },
      {
        week: 'Week 2',
        title: 'NumPy & Visualisation',
        topics: ['NumPy arrays: indexing, shape, vectorised ops, ufuncs', 'Boolean masking, np.where, reshape, np.random', 'Matplotlib: bar, line, scatter, subplots, savefig', 'Seaborn: heatmap, boxplot, pairplot, set_theme'],
      },
      {
        week: 'Week 3',
        title: 'Pandas — Data Manipulation',
        topics: ['pd.read_csv, head/info/describe, loc, iloc, filtering', 'Data cleaning: nulls, duplicates, astype, str accessor', 'GroupBy, agg, transform, merge, concat, pivot_table', 'Time series: resample, rolling, shift, dt accessor'],
      },
      {
        week: 'Week 4',
        title: 'EDA & Capstone Project',
        topics: ['Full EDA workflow: distributions, correlations, outliers', 'Combining Pandas + Matplotlib + Seaborn', 'Export cleaned data → import into Power BI', 'Capstone: End-to-end EDA project on a real dataset'],
      },
    ],
  },
];

const included = [
  { icon: 'fa-chalkboard-user', title: 'Live Weekend Classes', desc: 'Interactive live sessions with Q&A every weekend.' },
  { icon: 'fa-film', title: 'Recorded Videos', desc: 'Lifetime access to all session recordings.' },
  { icon: 'fa-calendar-days', title: 'Week-by-Week Plan', desc: 'Structured weekly curriculum so you always know what\'s next.' },
  { icon: 'fa-brands fa-telegram', title: 'Telegram Community', desc: 'Doubt clearing in an active student group 24/7.' },
  { icon: 'fa-briefcase', title: 'Portfolio Projects', desc: 'Real-world projects — one per tool + capstone.' },
  { icon: 'fa-certificate', title: 'Certificate', desc: 'Verified completion certificate on finishing the course.' },
];

const faqs = [
  { q: 'Do I need any prior experience to join?', a: "No prior experience is required. We start from absolute basics — Excel in Week 1 — and build up gradually. If you can use a computer, you're ready." },
  { q: 'Are classes taught in Telugu?', a: 'Yes! All live classes are delivered primarily in Telugu. Technical terms (SQL, DAX, Pandas) are in English as they appear in the industry, but all explanations and Q&A are in Telugu.' },
  { q: 'What if I miss a live class?', a: 'All live sessions are recorded and uploaded within 24 hours. You get lifetime access to all recordings so you will never fall behind.' },
  { q: 'What is the difference between the Complete Course and individual courses?', a: 'The Complete Data Analytics Course covers all 6 tools in one structured 3-month program at the best price. Individual courses let you learn one specific tool in 1 month — ideal if you already know some tools and want to fill gaps.' },
  { q: 'Will I have a portfolio project after the course?', a: 'Yes. Every individual course ends with a hands-on project. The Complete Course includes a full capstone in Week 12 combining SQL, Python, and Power BI on a real dataset — ready to show in interviews.' },
  { q: 'Is there a refund policy?', a: "We offer a 7-day money-back guarantee. If you're not satisfied after attending the first week, contact us and we'll process a full refund — no questions asked." },
];

/* ─────────────────────────────────────────
   WEEK SCHEDULE PANEL
───────────────────────────────────────── */

function WeekSchedule({ weeks, color }: { weeks: { week: string; title: string; topics: string[] }[]; color?: string }) {
  return (
    <div style={{ marginTop: 20, borderTop: '1px solid rgba(15,23,42,0.08)', paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {weeks.map((w, i) => (
        <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <div style={{
            minWidth: 70, background: color ? `${color}15` : 'rgba(79,70,229,0.08)',
            color: color ?? 'var(--accent)', fontWeight: 700, fontSize: 12,
            padding: '5px 10px', borderRadius: 8, textAlign: 'center', flexShrink: 0, lineHeight: 1.3,
          }}>
            {w.week}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: 'var(--dark)' }}>{w.title}</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {w.topics.map((t, j) => (
                <li key={j} style={{ fontSize: 13, color: '#4b5563', display: 'flex', gap: 7, alignItems: 'flex-start' }}>
                  <i className="fa-solid fa-circle-dot" style={{ color: color ?? 'var(--accent-2)', fontSize: 9, marginTop: 5, flexShrink: 0 }} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   COMPLETE COURSE CARD
───────────────────────────────────────── */

function CompleteCourseCard() {
  const [openMonth, setOpenMonth] = useState<number | null>(null);

  return (
    <div className="course-card featured-course" style={{ flexDirection: 'column' }}>
      <div className="course-badge">{completeCourse.badge}</div>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="course-icon"><i className={`fa-solid ${completeCourse.icon}`} /></div>
        <div style={{ flex: 1 }}>
          <div className="course-tag">{completeCourse.tag}</div>
          <h3>{completeCourse.title}</h3>
          <p>{completeCourse.desc}</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 10, fontSize: 13, color: 'var(--muted)' }}>
            <span><i className="fa-solid fa-clock" style={{ marginRight: 5, color: 'var(--accent)' }} />{completeCourse.duration}</span>
            <span><i className="fa-solid fa-wrench" style={{ marginRight: 5, color: 'var(--accent)' }} />{completeCourse.tools}</span>
            <span><i className="fa-solid fa-video" style={{ marginRight: 5, color: 'var(--accent)' }} />Live + Recorded</span>
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div className="price">{completeCourse.price} <span className="price-original">{completeCourse.original}</span></div>
          <Link href="/register" className="btn primary" style={{ marginTop: 10 }}>Enroll Now</Link>
        </div>
      </div>

      {/* Highlights */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 20 }}>
        {completeCourse.highlights.map((h) => (
          <div key={h} style={{ display: 'flex', gap: 7, alignItems: 'flex-start', fontSize: 13, color: '#374151' }}>
            <i className="fa-solid fa-check" style={{ color: 'var(--accent-2)', flexShrink: 0, marginTop: 2 }} />{h}
          </div>
        ))}
      </div>

      {/* Month toggles */}
      <div style={{ marginTop: 24, borderTop: '1px solid rgba(15,23,42,0.08)', paddingTop: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          <i className="fa-solid fa-calendar-week" style={{ marginRight: 7 }} />Week-by-Week Schedule
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {completeCourse.months.map((m, i) => (
            <div key={i} style={{ border: `1px solid rgba(15,23,42,0.07)`, borderRadius: 10, overflow: 'hidden' }}>
              <button
                onClick={() => setOpenMonth(openMonth === i ? null : i)}
                style={{
                  width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '13px 16px', background: `${m.color}0d`, border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font)', fontWeight: 700, fontSize: 14, color: m.color, textAlign: 'left',
                }}
              >
                <span><i className="fa-solid fa-layer-group" style={{ marginRight: 8 }} />{m.label} — {m.weeks.length} Weeks</span>
                <i className={`fa-solid fa-chevron-down`} style={{ transition: 'transform 0.3s', transform: openMonth === i ? 'rotate(180deg)' : 'none', color: m.color }} />
              </button>
              {openMonth === i && (
                <div style={{ padding: '16px' }}>
                  <WeekSchedule weeks={m.weeks} color={m.color} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   INDIVIDUAL COURSE CARD
───────────────────────────────────────── */

function IndividualCourseCard({ c }: { c: typeof individualCourses[0] }) {
  const [showWeeks, setShowWeeks] = useState(false);

  return (
    <div className="course-card">
      <div className="course-icon" style={{ background: `${c.color}15`, color: c.color }}>
        <i className={c.icon.startsWith('fa-brands') ? c.icon : `fa-solid ${c.icon}`} />
      </div>
      <div className="course-tag">{c.tag}</div>
      <h3>{c.title}</h3>
      <p>{c.desc}</p>

      <div className="course-meta">
        <div className="meta-item"><i className="fa-solid fa-clock" /> {c.duration}</div>
        <div className="meta-item"><i className="fa-solid fa-video" /> Live + Recorded</div>
        <div className="meta-item"><i className="fa-solid fa-certificate" /> Certificate</div>
      </div>

      {/* Toggle week schedule */}
      <button
        onClick={() => setShowWeeks(!showWeeks)}
        style={{
          display: 'flex', alignItems: 'center', gap: 8, background: `${c.color}10`,
          color: c.color, border: `1px solid ${c.color}30`, borderRadius: 8,
          padding: '9px 14px', fontFamily: 'var(--font)', fontWeight: 700, fontSize: 13,
          cursor: 'pointer', transition: 'background 0.2s', width: '100%', justifyContent: 'space-between',
        }}
      >
        <span><i className="fa-solid fa-calendar-week" style={{ marginRight: 7 }} />View Week-by-Week Schedule</span>
        <i className={`fa-solid fa-chevron-down`} style={{ transition: 'transform 0.3s', transform: showWeeks ? 'rotate(180deg)' : 'none' }} />
      </button>

      {showWeeks && <WeekSchedule weeks={c.weeks} color={c.color} />}

      <div className="course-footer">
        <div className="price">
          {c.price} <span className="price-original">{c.original}</span>
        </div>
        <Link href="/register" className="btn outline">Enroll Now</Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */

export default function CoursesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="page-hero">
          <div className="container">
            <span className="section-label">Our Programs</span>
            <h1>Courses Built for<br />Telugu Learners</h1>
            <p>Choose the complete program or enroll in individual tools — every course includes a week-by-week plan and a hands-on project.</p>
          </div>
        </section>

        {/* ── Complete Course ── */}
        <section className="courses-section">
          <div className="container">
            <div className="text-center" style={{ marginBottom: 36 }}>
              <span className="section-label">Complete Program</span>
              <h2 className="section-title">All 6 Tools. One Course.</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                The best option if you are starting from scratch and want to become fully job-ready.
              </p>
            </div>
            <CompleteCourseCard />
          </div>
        </section>

        {/* ── Individual Courses ── */}
        <section className="courses-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="text-center" style={{ marginBottom: 36 }}>
              <span className="section-label">Individual Courses</span>
              <h2 className="section-title">Learn One Tool at a Time</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Already know some tools? Pick only what you need. Each course is 1 month and includes a project.
              </p>
            </div>
            <div className="courses-grid">
              {individualCourses.map((c) => (
                <IndividualCourseCard key={c.title} c={c} />
              ))}
            </div>
          </div>
        </section>

        {/* ── What's Included ── */}
        <section className="included-section">
          <div className="container">
            <div className="text-center" style={{ marginBottom: 40 }}>
              <span className="section-label">Every Course Includes</span>
              <h2 className="section-title">What You Get</h2>
            </div>
            <div className="included-grid">
              {included.map((item) => (
                <div className="included-item" key={item.title}>
                  <i className={item.icon.startsWith('fa-brands') ? item.icon : `fa-solid ${item.icon}`} />
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="faq-section" id="faq">
          <div className="container">
            <div className="text-center" style={{ marginBottom: 40 }}>
              <span className="section-label">FAQs</span>
              <h2 className="section-title">Common Questions</h2>
            </div>
            <div className="faq-list">
              {faqs.map((f, i) => (
                <div className={`faq-item${openFaq === i ? ' open' : ''}`} key={i}>
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    {f.q}
                    <i className="fa-solid fa-chevron-down" />
                  </button>
                  <div className="faq-a"><p>{f.a}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta-strip">
          <div className="container cta-strip-inner">
            <h2>Ready to Start Your Data Career?</h2>
            <p>Join the next batch — complete program or individual courses, both taught in Telugu.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/register" className="btn primary"><i className="fa-solid fa-rocket" /> Enroll Now</Link>
              <Link href="/contact" className="btn ghost">Ask a Question</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}










// 'use client';

// import Link from 'next/link';
// import { useState } from 'react';
// import Navbar from '../../components/Navbar';
// import Footer from '../../components/Footer';

// const courses = [
//   {
//     featured: true,
//     badge: 'Most Popular',
//     icon: 'fa-database',
//     tag: 'Beginner → Advanced',
//     title: 'Complete Data Analytics Course',
//     desc: 'The complete 8-week program covering Excel, SQL, Power BI, and Python — everything you need to become job-ready as a data analyst.',
//     topics: ['Excel & Advanced Dashboards', 'SQL (Basic + Advanced)', 'Power BI & DAX', 'Python (Pandas, Matplotlib)', 'Capstone Portfolio Project', 'Certificate of Completion'],
//     meta: [{ icon: 'fa-clock', text: '8 Weeks' }, { icon: 'fa-video', text: 'Live + Recorded' }, { icon: 'fa-users', text: 'Community' }],
//     price: '₹3,999',
//     original: '₹6,999',
//     btnClass: 'primary',
//   },
//   {
//     icon: 'fa-chart-line',
//     tag: 'Intermediate',
//     title: 'Advanced Power BI',
//     desc: 'Master data visualization, advanced DAX formulas, and professional dashboard design for business use cases.',
//     topics: ['Power Query & Data Cleaning', 'Advanced DAX Formulas', 'KPI Cards & Drill-Throughs', 'Row-Level Security', 'Publishing & Sharing Reports'],
//     meta: [{ icon: 'fa-clock', text: '4 Weeks' }, { icon: 'fa-video', text: 'Live + Recorded' }],
//     price: '₹1,999',
//     original: '₹3,499',
//     btnClass: 'outline',
//   },
//   {
//     icon: 'fa-brands fa-python',
//     tag: 'Beginner Friendly',
//     title: 'Python for Data',
//     desc: 'Build automation scripts, analyse datasets, and create data visualizations using Python — no prior coding experience needed.',
//     topics: ['Python Fundamentals', 'Pandas & NumPy', 'Data Cleaning Workflows', 'Matplotlib & Seaborn', 'Mini Analytics Projects'],
//     meta: [{ icon: 'fa-clock', text: '4 Weeks' }, { icon: 'fa-video', text: 'Live + Recorded' }],
//     price: '₹1,999',
//     original: '₹3,499',
//     btnClass: 'outline',
//   },
//   {
//     icon: 'fa-server',
//     tag: 'Beginner → Intermediate',
//     title: 'SQL Mastery',
//     desc: 'Go from zero SQL knowledge to writing complex queries using CTEs, window functions, and performance optimization techniques.',
//     topics: ['SELECT, JOIN, GROUP BY', 'Subqueries & CTEs', 'Window Functions', 'Real Interview Questions', 'Hands-on Projects'],
//     meta: [{ icon: 'fa-clock', text: '3 Weeks' }, { icon: 'fa-video', text: 'Recorded' }],
//     price: '₹999',
//     original: '₹1,999',
//     btnClass: 'outline',
//   },
// ];

// const included = [
//   { icon: 'fa-chalkboard-user', title: 'Live Weekend Classes', desc: 'Interactive live sessions with Q&A every weekend.' },
//   { icon: 'fa-film', title: 'Recorded Videos', desc: 'Lifetime access to all recorded session replays.' },
//   { icon: 'fa-brands fa-telegram', title: 'Telegram Community', desc: '24/7 doubt clearing in an active student group.' },
//   { icon: 'fa-file-code', title: 'Practice Assignments', desc: 'Weekly tasks to reinforce every concept you learn.' },
//   { icon: 'fa-briefcase', title: 'Portfolio Projects', desc: 'Real-world projects to add to your resume.' },
//   { icon: 'fa-certificate', title: 'Certificate', desc: 'Verified completion certificate for every course.' },
// ];

// const faqs = [
//   { q: 'Do I need any prior experience to join?', a: "No prior experience is required for the Complete Data Analytics Course. We start from absolute basics — Excel, then SQL, then Power BI, then Python. If you can use a computer, you're ready." },
//   { q: 'Are classes taught in Telugu?', a: 'Yes! All live classes are delivered primarily in Telugu. Technical terms (like SQL, DAX, Pandas) are used in English as they are in the industry, but all explanations, examples, and Q&A are in Telugu.' },
//   { q: 'What if I miss a live class?', a: "All live sessions are recorded and uploaded within 24 hours. You'll have lifetime access to all recordings, so you'll never fall behind." },
//   { q: 'Is there a refund policy?', a: "We offer a 7-day money-back guarantee. If you're not satisfied after attending the first week of classes, contact us and we'll process a full refund — no questions asked." },
//   { q: 'Will I get placement assistance?', a: 'We provide resume review, mock interview tips, and portfolio guidance. While we don\'t guarantee placement, our students are actively placed through our alumni network and community connections.' },
// ];

// export default function CoursesPage() {
//   const [openFaq, setOpenFaq] = useState<number | null>(null);

//   return (
//     <>
//       <Navbar />
//       <main>
//         {/* ── Page Hero ── */}
//         <section className="page-hero">
//           <div className="container">
//             <span className="section-label">Our Programs</span>
//             <h1>Courses Built for<br />Telugu Learners</h1>
//             <p>Project-based, industry-aligned data analytics training — explained in Telugu so every concept clicks.</p>
//           </div>
//         </section>

//         {/* ── Courses Grid ── */}
//         <section className="courses-section">
//           <div className="container">
//             <div className="text-center" style={{ marginBottom: 40 }}>
//               <span className="section-label">Available Courses</span>
//               <h2 className="section-title">Choose Your Learning Path</h2>
//               <p className="section-sub" style={{ margin: '0 auto' }}>
//                 All courses include live sessions, recorded videos, assignments, and community support.
//               </p>
//             </div>
//             <div className="courses-grid">
//               {courses.map((c) => (
//                 <div className={`course-card${c.featured ? ' featured-course' : ''}`} key={c.title}>
//                   {c.badge && <div className="course-badge">{c.badge}</div>}
//                   <div className="course-icon">
//                     <i className={c.icon.startsWith('fa-brands') ? c.icon : `fa-solid ${c.icon}`} />
//                   </div>
//                   <div className="course-tag">{c.tag}</div>
//                   <h3>{c.title}</h3>
//                   <p>{c.desc}</p>
//                   <ul className="course-topics">
//                     {c.topics.map((t) => (
//                       <li key={t}><i className="fa-solid fa-check" /> {t}</li>
//                     ))}
//                   </ul>
//                   <div className="course-meta">
//                     {c.meta.map((m) => (
//                       <div className="meta-item" key={m.text}>
//                         <i className={`fa-solid ${m.icon}`} /> {m.text}
//                       </div>
//                     ))}
//                   </div>
//                   <div className="course-footer">
//                     <div className="price">
//                       {c.price} <span className="price-original">{c.original}</span>
//                     </div>
//                     <Link href="/register" className={`btn ${c.btnClass}`}>Enroll Now</Link>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── What's Included ── */}
//         <section className="included-section">
//           <div className="container">
//             <div className="text-center" style={{ marginBottom: 40 }}>
//               <span className="section-label">Every Course Includes</span>
//               <h2 className="section-title">What You Get</h2>
//             </div>
//             <div className="included-grid">
//               {included.map((item) => (
//                 <div className="included-item" key={item.title}>
//                   <i className={item.icon.startsWith('fa-brands') ? item.icon : `fa-solid ${item.icon}`} />
//                   <h4>{item.title}</h4>
//                   <p>{item.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── FAQ ── */}
//         <section className="faq-section" id="faq">
//           <div className="container">
//             <div className="text-center" style={{ marginBottom: 40 }}>
//               <span className="section-label">FAQs</span>
//               <h2 className="section-title">Common Questions</h2>
//             </div>
//             <div className="faq-list">
//               {faqs.map((f, i) => (
//                 <div className={`faq-item${openFaq === i ? ' open' : ''}`} key={i}>
//                   <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
//                     {f.q}
//                     <i className="fa-solid fa-chevron-down" />
//                   </button>
//                   <div className="faq-a">
//                     <p>{f.a}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── CTA ── */}
//         <section className="cta-strip">
//           <div className="container cta-strip-inner">
//             <h2>Start Your Data Journey Today</h2>
//             <p>Batch 2 seats are filling fast. Secure yours before they&apos;re gone.</p>
//             <Link href="/register" className="btn primary">
//               <i className="fa-solid fa-rocket" /> Enroll Now — ₹3,999
//             </Link>
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </>
//   );
// }
