import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'About — VirTech Academy',
  description: "Learn about VirTech Academy's mission, founding team, and vision for Telugu-first data analytics education.",
  alternates: { canonical: 'https://virtechacademy.in/about' },
};

const mission = [
  { icon: 'fa-bullseye', title: 'Our Mission', desc: 'To deliver high-quality, practical data analytics training in Telugu — making complex skills understandable, affordable, and directly applicable to real-world jobs for graduates across Andhra Pradesh and Telangana.' },
  { icon: 'fa-eye', title: 'Our Vision', desc: 'To become the #1 Telugu-language data education platform, helping 10,000+ students build career-changing skills over the next 3 years — bridging the language gap in tech education.' },
  { icon: 'fa-heart', title: 'Our Values', desc: "Clarity over complexity. Telugu first, always. Practical over theoretical. Community over competition. Affordable access to quality education — these aren't slogans, they're our operating principles." },
];

const stats = [
  { num: '500+', label: 'Students Trained' },
  { num: '4.8★', label: 'Average Rating' },
  { num: '2', label: 'Batches Completed' },
  { num: '100%', label: 'Telugu Instruction' },
];

const team = [
  { avatarClass: 'ceo', icon: 'fa-user-tie', name: 'Founder 1', role: 'CEO & Co-founder', desc: 'Leads the overall vision, partnerships, and growth strategy of VirTech Academy. 5+ years in EdTech and business development.', socials: [{ icon: 'fa-linkedin-in', label: 'LinkedIn' }, { icon: 'fa-x-twitter', label: 'Twitter' }] },
  { avatarClass: 'academic', icon: 'fa-chalkboard-user', name: 'Founder 2', role: 'Academic Head & Lead Instructor', desc: 'Designs the curriculum and delivers live sessions. 6+ years of industry experience in data analytics and BI tools.', socials: [{ icon: 'fa-linkedin-in', label: 'LinkedIn' }, { icon: 'fa-youtube', label: 'YouTube' }] },
  { avatarClass: 'marketing', icon: 'fa-bullhorn', name: 'Founder 3', role: 'Head of Marketing & Community', desc: 'Manages student acquisition, brand presence, and our 2,000+ member Telegram community. Makes sure no student feels alone.', socials: [{ icon: 'fa-linkedin-in', label: 'LinkedIn' }, { icon: 'fa-instagram', label: 'Instagram' }] },
  { avatarClass: 'tech', icon: 'fa-laptop-code', name: 'Founder 4', role: 'Head of Technology', desc: 'Builds and maintains all platform infrastructure, tools, and learning systems. Ensures seamless live class delivery every weekend.', socials: [{ icon: 'fa-linkedin-in', label: 'LinkedIn' }, { icon: 'fa-github', label: 'GitHub' }] },
];

const diffs = [
  { icon: 'fa-language', title: 'Native Language First', desc: "When you understand in your own language, you learn 3x faster. That's not a claim — it's what our students tell us." },
  { icon: 'fa-indian-rupee-sign', title: 'Radically Affordable', desc: "Quality shouldn't cost a fortune. Our full course costs less than one month's EMI of many overpriced training programmes." },
  { icon: 'fa-briefcase', title: 'Job-Ready from Day 1', desc: 'Every session ties back to what employers actually ask in interviews. No fluff, no theory-only — only practical skills.' },
  { icon: 'fa-people-group', title: 'A Real Community', desc: "Our Telegram group is active, supportive, and answered by instructors. You're never stuck alone at 11pm before a deadline." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Page Hero ── */}
        <section className="page-hero">
          <div className="container">
            <span className="section-label">Our Story</span>
            <h1>Building Data Skills for<br />Telugu Graduates</h1>
            <p>
              We are a passionate 4-member team on a mission to make industry-ready data analytics
              education accessible to every Telugu-speaking student — regardless of location or background.
            </p>
          </div>
        </section>

        {/* ── Mission ── */}
        <section className="mission-section">
          <div className="container mission-grid">
            {mission.map((m) => (
              <div className="mission-card" key={m.title}>
                <div className="mission-icon"><i className={`fa-solid ${m.icon}`} /></div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Story ── */}
        <section className="story-section">
          <div className="container story-inner">
            <div className="story-text">
              <span className="section-label">How We Started</span>
              <h2 className="section-title">Born from a Real Problem</h2>
              <p>
                We were four friends — engineers, marketers, and educators — who watched talented
                Telugu graduates struggle to break into data careers, not because they lacked intelligence,
                but because all quality content was in English.
              </p>
              <p style={{ marginTop: 14 }}>
                We started recording Telugu explanations for Excel and SQL on a WhatsApp group. Within
                3 weeks, the group had 200 members asking for more. That&apos;s when we knew VirTech
                Academy wasn&apos;t just an idea — it was a need.
              </p>
              <p style={{ marginTop: 14 }}>
                Today we&apos;ve trained 500+ students across Andhra Pradesh, Telangana, and even Telugu
                diaspora in the US and UK. Every class, every project, every doubt session — still in Telugu.
              </p>
            </div>
            <div className="story-stats">
              {stats.map((s) => (
                <div className="story-stat" key={s.label}>
                  <span className="big-num">{s.num}</span>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Team ── */}
        <section className="team-section">
          <div className="container">
            <div className="text-center" style={{ marginBottom: 44 }}>
              <span className="section-label">Meet the Team</span>
              <h2 className="section-title">The Founding Four</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Four people, one mission — make data skills accessible to every Telugu graduate.
              </p>
            </div>
            <div className="team-grid">
              {team.map((t) => (
                <div className="team-card" key={t.name}>
                  <div className={`team-avatar ${t.avatarClass}`}>
                    <i className={`fa-solid ${t.icon}`} />
                  </div>
                  <h4>{t.name}</h4>
                  <div className="team-role">{t.role}</div>
                  <p>{t.desc}</p>
                  <div className="team-socials">
                    {t.socials.map((s) => (
                      <a href="#" key={s.icon} aria-label={s.label}>
                        <i className={`fa-brands ${s.icon}`} />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Why Different ── */}
        <section className="diff-section">
          <div className="container">
            <div className="text-center" style={{ marginBottom: 40 }}>
              <span className="section-label">What Sets Us Apart</span>
              <h2 className="section-title">The VirTech Difference</h2>
            </div>
            <div className="diff-grid">
              {diffs.map((d) => (
                <div className="diff-item" key={d.title}>
                  <i className={`fa-solid ${d.icon}`} />
                  <div>
                    <h4>{d.title}</h4>
                    <p>{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta-strip">
          <div className="container cta-strip-inner">
            <h2>Want to Learn With Us?</h2>
            <p>Join our next batch and get hands-on with real data analytics in Telugu.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/register" className="btn primary">
                <i className="fa-solid fa-rocket" /> Enroll Now
              </Link>
              <Link href="/contact" className="btn ghost">Contact Us</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
