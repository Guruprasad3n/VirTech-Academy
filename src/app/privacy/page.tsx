import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: "VirTech Academy's Privacy Policy — how we collect, use, and protect your personal information.",
  alternates: { canonical: 'https://virtechacademy.in/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="legal-hero">
          <div className="container">
            <div className="legal-hero-icon"><i className="fa-solid fa-shield-halved" /></div>
            <span className="section-label">Legal</span>
            <h1>Privacy Policy</h1>
            <p>We respect your privacy and are fully committed to protecting your personal data. This policy explains clearly what we collect, why we collect it, and how we keep it safe.</p>
            <div className="last-updated"><i className="fa-solid fa-calendar-days" /> Last updated: October 2025</div>
          </div>
        </section>

        {/* ── Body ── */}
        <section className="legal-body">
          <div className="container legal-layout">
            {/* Sidebar */}
            <aside className="legal-toc">
              <div className="toc-card">
                <h4><i className="fa-solid fa-list" /> On This Page</h4>
                <ul>
                  {['Information We Collect', 'How We Use Your Data', 'Data Sharing', 'Data Security', 'Cookies', 'Your Rights', 'Third-Party Links', 'Policy Changes', 'Contact Us'].map((t, i) => (
                    <li key={t}><a href={`#pp-${i + 1}`}>{i + 1}. {t}</a></li>
                  ))}
                </ul>
              </div>
              <div className="toc-help-card">
                <i className="fa-solid fa-headset" />
                <h5>Have Questions?</h5>
                <p>We&apos;re happy to explain any part of this policy in Telugu or English.</p>
                <Link href="/contact" className="btn outline" style={{ fontSize: 13, padding: '9px 16px' }}>Contact Us</Link>
              </div>
            </aside>

            {/* Content */}
            <div className="legal-content">
              <div className="legal-intro-box">
                <i className="fa-solid fa-circle-info" />
                <p>By using VirTech Academy&apos;s website and services, you agree to the data practices described in this policy. <strong>We never sell, rent, or trade your personal information — ever.</strong> Your trust is the foundation of everything we do.</p>
              </div>

              <div className="legal-section" id="pp-1">
                <div className="legal-section-header">
                  <div className="section-num">01</div>
                  <h2>Information We Collect</h2>
                </div>
                <p>We collect information only when you directly interact with us — through registration, contact forms, or course activities. This includes:</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Personal Details:</strong> Full name, email address, phone/WhatsApp number, and city.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Academic Background:</strong> Qualification level and employment status, collected during enrollment to recommend the right course.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Communication Data:</strong> Messages, questions, or feedback you send through our contact form, email, or Telegram group.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Usage Data:</strong> Automatically collected data such as IP address, browser type, and pages visited — used only to improve website performance.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Payment Information:</strong> We do <strong>not</strong> store card or UPI details. All transactions are processed securely by our payment gateway partner (Razorpay or equivalent).</span></li>
                </ul>
              </div>

              <div className="legal-section" id="pp-2">
                <div className="legal-section-header">
                  <div className="section-num">02</div>
                  <h2>How We Use Your Data</h2>
                </div>
                <p>Your information is used solely to provide and improve our services. Here is exactly what we use it for:</p>
                <div className="use-grid">
                  <div className="use-item"><i className="fa-solid fa-graduation-cap" /><h5>Course Delivery</h5><p>Sending class links, recordings, and study materials to enrolled students.</p></div>
                  <div className="use-item"><i className="fa-solid fa-bell" /><h5>Updates &amp; Notifications</h5><p>Communicating batch updates, schedule changes, and new course launches.</p></div>
                  <div className="use-item"><i className="fa-solid fa-certificate" /><h5>Certificates</h5><p>Issuing personalised completion certificates with your registered name.</p></div>
                  <div className="use-item"><i className="fa-solid fa-headset" /><h5>Student Support</h5><p>Responding to queries and providing ongoing academic and technical support.</p></div>
                </div>
              </div>

              <div className="legal-section" id="pp-3">
                <div className="legal-section-header">
                  <div className="section-num">03</div>
                  <h2>Data Sharing</h2>
                </div>
                <div className="highlight-box green">
                  <i className="fa-solid fa-lock" />
                  <p><strong>We do not sell, rent, or trade your personal information to any third party.</strong> Your data stays with VirTech Academy, used only as described in this policy.</p>
                </div>
                <p style={{ marginTop: 16 }}>We may share limited data only in these specific situations:</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Payment Processors:</strong> Razorpay handles your transaction data. We never see or store your card or UPI details.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Legal Obligations:</strong> If required by a court order, law enforcement, or governmental authority.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Service Tools:</strong> Trusted platforms such as Google Workspace, WhatsApp Business, or Zoom — used strictly to deliver our services.</span></li>
                </ul>
              </div>

              <div className="legal-section" id="pp-4">
                <div className="legal-section-header">
                  <div className="section-num">04</div>
                  <h2>Data Security</h2>
                </div>
                <p>We implement industry-standard security measures to protect your personal information from unauthorised access, alteration, or disclosure:</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span>All pages and data transmissions use HTTPS with SSL encryption.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Access to personal data is strictly limited to the four founding team members on a need-to-know basis.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Stored data is protected using secure, access-controlled cloud systems.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>We conduct regular reviews of our data handling practices to maintain ongoing security.</span></li>
                </ul>
                <div className="highlight-box amber" style={{ marginTop: 16 }}>
                  <i className="fa-solid fa-triangle-exclamation" />
                  <p>While we take every reasonable precaution, no method of internet transmission is 100% secure. We encourage you to use strong, unique passwords and never share your login credentials with anyone.</p>
                </div>
              </div>

              <div className="legal-section" id="pp-5">
                <div className="legal-section-header">
                  <div className="section-num">05</div>
                  <h2>Cookies</h2>
                </div>
                <p>Our website uses cookies — small text files stored on your browser — to improve your experience. We use cookies for:</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Session Management:</strong> Keeping you logged in during your current browsing session.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Analytics:</strong> Understanding which pages are most visited so we can improve content and usability.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Preferences:</strong> Remembering your settings for a smoother return visit.</span></li>
                </ul>
                <p style={{ marginTop: 14 }}>You can disable or manage cookies at any time through your browser settings. Note that disabling cookies may affect certain features of the website.</p>
              </div>

              <div className="legal-section" id="pp-6">
                <div className="legal-section-header">
                  <div className="section-num">06</div>
                  <h2>Your Rights</h2>
                </div>
                <p>You have full rights over your personal data. Contact us at any time to exercise any of the following:</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Access:</strong> Request a copy of all personal data we hold about you.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Correction:</strong> Ask us to update any inaccurate or incomplete information.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Deletion:</strong> Request removal of your personal data from our systems (subject to legal record-keeping obligations).</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Opt-out:</strong> Unsubscribe from promotional communications at any time by emailing us or clicking the unsubscribe link in any email we send.</span></li>
                </ul>
              </div>

              <div className="legal-section" id="pp-7">
                <div className="legal-section-header">
                  <div className="section-num">07</div>
                  <h2>Third-Party Links</h2>
                </div>
                <p>Our website may contain links to external platforms such as YouTube, Telegram, LinkedIn, or partner resources. VirTech Academy is not responsible for the privacy practices or content of these external sites. We strongly encourage you to review their privacy policies before sharing any personal information on those platforms.</p>
              </div>

              <div className="legal-section" id="pp-8">
                <div className="legal-section-header">
                  <div className="section-num">08</div>
                  <h2>Policy Changes</h2>
                </div>
                <p>We may update this Privacy Policy from time to time to reflect changes in our practices, technology, or legal requirements. Significant updates will be announced through our Telegram community or by email. The updated date at the top of this page always reflects the most recent revision. Continued use of our services after changes are posted constitutes your acceptance of the revised policy.</p>
              </div>

              <div className="legal-section" id="pp-9">
                <div className="legal-section-header">
                  <div className="section-num">09</div>
                  <h2>Contact Us</h2>
                </div>
                <p>If you have any questions, concerns, or requests regarding this Privacy Policy — in Telugu or English — please reach out through any of the following:</p>
                <div className="contact-chips">
                  <a href="mailto:info@virtech.academy" className="chip"><i className="fa-solid fa-envelope" /> info@virtech.academy</a>
                  <a href="https://wa.me/919182421003" className="chip"><i className="fa-brands fa-whatsapp" /> +91 91824 21003</a>
                  <Link href="/contact" className="chip"><i className="fa-solid fa-arrow-right" /> Contact Form</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
