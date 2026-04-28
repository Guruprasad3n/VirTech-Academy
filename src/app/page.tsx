import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'VirTech Academy — Learn Data Analytics in Telugu | ₹3,999',
  description:
    '8-week live Data Analytics Course taught in Telugu. Learn Excel, SQL, Power BI & Python with real projects. Enroll now for ₹3,999.',
  alternates: { canonical: 'https://virtechacademy.in/' },
};

const features = [
  { icon: 'fa-language', title: 'Telugu-first Instruction', desc: 'Complex topics explained in Telugu with English tech terms — zero confusion, maximum clarity.' },
  { icon: 'fa-diagram-project', title: 'Project-based Learning', desc: 'Build real dashboards and analytics projects you can add to your portfolio and show employers.' },
  { icon: 'fa-wallet', title: 'Truly Affordable', desc: 'At ₹3,999 for the full 8-week course, quality education is accessible to every graduate.' },
  { icon: 'fa-video', title: 'Live + Recorded', desc: 'Attend weekend live sessions and revisit recorded classes anytime you need a refresher.' },
  { icon: 'fa-brands fa-telegram', title: 'Community Support', desc: 'Active Telegram group with instructors and peers. Get doubts cleared within hours.' },
  { icon: 'fa-certificate', title: 'Certificate of Completion', desc: 'Receive a verified certificate after completing all modules and the capstone project.' },
];

const weeks = [
  { week: 'Week 1', icon: 'fa-file-excel', title: 'Excel Basics', desc: 'Formulas, functions, data formatting, and charts foundation.' },
  { week: 'Week 2', icon: 'fa-table-cells', title: 'Advanced Excel & Dashboards', desc: 'Pivot tables, VLOOKUP, conditional formatting, interactive dashboards.' },
  { week: 'Week 3', icon: 'fa-database', title: 'SQL Basics', desc: 'SELECT, WHERE, GROUP BY, JOIN — querying real databases confidently.' },
  { week: 'Week 4', icon: 'fa-code', title: 'SQL Advanced', desc: 'CTEs, Window functions, subqueries, and performance fundamentals.' },
  { week: 'Week 5', icon: 'fa-chart-bar', title: 'Power BI & Data Cleaning', desc: 'Power Query, data modeling, relationships, and cleaning messy data.' },
  { week: 'Week 6', icon: 'fa-chart-pie', title: 'DAX & Dashboard Building', desc: 'Calculated columns, measures, KPI cards, and interactive reports.' },
  { week: 'Week 7', icon: 'fa-brands fa-python', title: 'Python for Analytics', desc: 'Pandas, NumPy, Matplotlib — data manipulation and visualization.' },
  { week: 'Week 8', icon: 'fa-trophy', title: 'Capstone Project', desc: 'Build a complete end-to-end analytics project for your portfolio.', highlight: true },
];

const reviews = [
  { stars: '⭐⭐⭐⭐☆', text: '"Clear Telugu explanations and practical projects helped me land my first data analyst internship. The SQL and Power BI weeks were gold!"', initials: 'KS', name: 'Karthik S.', loc: 'B.Com Graduate — Vijayawada' },
  { stars: '⭐⭐⭐⭐⭐', text: '"Affordable, practical, and actually fun! Loved the Power BI sessions. The instructor explains in Telugu which makes difficult concepts easy to understand."', initials: 'RC', name: 'Ravi C.', loc: 'B.Tech — Hyderabad', featured: true },
  { stars: '⭐⭐⭐⭐☆', text: '"Good pace, weekly assignments kept me consistent. The capstone project gave me something real to show at interviews. Worth every rupee!"', initials: 'PS', name: 'Priya S.', loc: 'BBA — Tirupati' },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="badge">🎓 Batch 2 — Now Open</div>
              <h1>
                Learn Data Analytics<br />
                <span className="highlight">In Telugu. From Scratch.</span>
              </h1>
              <p className="lead">
                8-week live + recorded course for final-year students and recent graduates.
                Practical projects, bilingual instruction, and a supportive community.
              </p>
              <div className="hero-ctas">
                <Link href="/register" className="btn primary">
                  <i className="fa-solid fa-rocket" /> Enroll Now — ₹3,999
                </Link>
                <Link href="#" className="btn ghost">
                  <i className="fa-solid fa-play" /> Watch Free Demo
                </Link>
              </div>
              <div className="hero-meta">
                <span><i className="fa-solid fa-clock" /> Weekend live classes</span>
                <span><i className="fa-brands fa-telegram" /> Telegram support</span>
                <span><i className="fa-solid fa-users" /> Limited seats</span>
              </div>
              <p className="telugu">మీ భాషలో డేటా అనలిటిక్స్ — ఇక్కడే నేర్చుకోండి</p>
            </div>
            <div className="hero-image">
              <Image
                src="/assets/Data analysis-bro.svg"
                alt="Students learning data analytics"
                width={460}
                height={400}
                priority
              />
            </div>
          </div>
        </section>

        {/* ── Stats Bar ── */}
        <section className="stats-bar">
          <div className="container stats-inner">
            <div className="stat"><span className="stat-num">500+</span><span className="stat-label">Students Enrolled</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">8</span><span className="stat-label">Weeks Curriculum</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">4.8★</span><span className="stat-label">Average Rating</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">₹3,999</span><span className="stat-label">All Inclusive</span></div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="features">
          <div className="container">
            <div className="text-center" style={{ marginBottom: 40 }}>
              <span className="section-label">Why Choose Us</span>
              <h2 className="section-title">Why VirTech Academy?</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Everything designed around Telugu learners — language, pace, price, and projects.
              </p>
            </div>
            <div className="features-grid">
              {features.map((f) => (
                <div className="feature-card" key={f.title}>
                  <div className="feature-icon"><i className={`fa-solid ${f.icon}`} /></div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Syllabus ── */}
        <section className="syllabus">
          <div className="container">
            <div className="text-center" style={{ marginBottom: 40 }}>
              <span className="section-label">Curriculum</span>
              <h2 className="section-title">Course Syllabus — 8 Weeks</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                From zero to a complete analytics portfolio in 8 structured weeks.
              </p>
            </div>
            <div className="syllabus-grid">
              {weeks.map((w) => (
                <div className={`syllabus-card${w.highlight ? ' highlight-card' : ''}`} key={w.week}>
                  <div className="week-badge">{w.week}</div>
                  <i className={`fa-solid ${w.icon}`} />
                  <h4>{w.title}</h4>
                  <p>{w.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center" style={{ marginTop: 36 }}>
              <Link href="/courses" className="btn outline">
                View Full Curriculum <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Reviews ── */}
        <section className="reviews">
          <div className="container">
            <div className="text-center" style={{ marginBottom: 40 }}>
              <span className="section-label">Student Stories</span>
              <h2 className="section-title">What Students Say</h2>
            </div>
            <div className="reviews-grid">
              {reviews.map((r) => (
                <div className={`review-card${r.featured ? ' featured' : ''}`} key={r.name}>
                  <div className="rating">{r.stars}</div>
                  <p>{r.text}</p>
                  <div className="review-meta">
                    <div className="avatar">{r.initials}</div>
                    <div>
                      <div className="reviewer-name">{r.name}</div>
                      <div className="reviewer-loc">{r.loc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="cta-banner">
          <div className="container cta-inner">
            <div className="cta-text">
              <h2>Ready to Start Your Data Career?</h2>
              <p>Join 500+ Telugu students who have already enrolled. Seats fill fast every batch.</p>
            </div>
            <div className="cta-actions">
              <Link href="/register" className="btn primary">
                <i className="fa-solid fa-rocket" /> Enroll Now — ₹3,999
              </Link>
              <Link href="/contact" className="btn ghost">Ask a Question</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
