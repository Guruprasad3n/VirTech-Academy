import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: "VirTech Academy's Terms of Service — governing the use of our website and course enrollment.",
  alternates: { canonical: 'https://virtechacademy.in/terms' },
};

const tocItems = ['Acceptance of Terms','Course Enrollment','Payment & Fees','Refund Policy','Course Access','Intellectual Property','Code of Conduct','Limitation of Liability','Termination','Modifications','Contact Us'];

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="legal-hero">
          <div className="container">
            <div className="legal-hero-icon"><i className="fa-solid fa-file-contract" /></div>
            <span className="section-label">Legal</span>
            <h1>Terms of Service</h1>
            <p>By accessing VirTech Academy&apos;s website or enrolling in any course, you agree to the following terms. Please read them carefully before proceeding.</p>
            <div className="last-updated"><i className="fa-solid fa-calendar-days" /> Last updated: October 2025</div>
          </div>
        </section>

        <section className="legal-body">
          <div className="container legal-layout">
            <aside className="legal-toc">
              <div className="toc-card">
                <h4><i className="fa-solid fa-list" /> On This Page</h4>
                <ul>
                  {tocItems.map((t, i) => (
                    <li key={t}><a href={`#tos-${i + 1}`}>{i + 1}. {t}</a></li>
                  ))}
                </ul>
              </div>
              <div className="toc-help-card">
                <i className="fa-solid fa-headset" />
                <h5>Questions?</h5>
                <p>We can walk you through any of these terms in Telugu or English — just ask.</p>
                <Link href="/contact" className="btn outline" style={{ fontSize: 13, padding: '9px 16px' }}>Contact Us</Link>
              </div>
            </aside>

            <div className="legal-content">
              <div className="legal-intro-box">
                <i className="fa-solid fa-circle-info" />
                <p>These Terms of Service govern your use of VirTech Academy&apos;s website and all courses offered through it. By registering or purchasing any course, you confirm that you have read, understood, and agreed to these terms.</p>
              </div>

              <div className="legal-section" id="tos-1">
                <div className="legal-section-header"><div className="section-num">01</div><h2>Acceptance of Terms</h2></div>
                <p>By accessing or using any part of VirTech Academy&apos;s website, registering for a course, joining our Telegram community, or enrolling through our registration form, you acknowledge that you have read and agreed to these Terms of Service.</p>
                <div className="highlight-box blue" style={{ marginTop: 16 }}>
                  <i className="fa-solid fa-info-circle" />
                  <p>If you are enrolling on behalf of someone else (such as a family member), you are also accepting these terms on their behalf and take responsibility for ensuring their compliance.</p>
                </div>
              </div>

              <div className="legal-section" id="tos-2">
                <div className="legal-section-header"><div className="section-num">02</div><h2>Course Enrollment</h2></div>
                <p>Enrollment in any VirTech Academy course is subject to the following conditions:</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span>Enrollment is confirmed <strong>only after successful payment</strong> and receipt of a confirmation message from our team via WhatsApp or email.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Each enrollment is for a <strong>single individual</strong>. Sharing login credentials, class links, or access with others is strictly prohibited.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>VirTech Academy reserves the right to <strong>limit seat availability</strong> in any batch and close enrollment at any time without prior notice.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Students are expected to <strong>provide accurate information</strong> during registration. Misrepresentation may result in cancellation of enrollment without refund.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>VirTech Academy reserves the right to <strong>reschedule or modify batch dates</strong> when necessary. Enrolled students will be notified in advance.</span></li>
                </ul>
              </div>

              <div className="legal-section" id="tos-3">
                <div className="legal-section-header"><div className="section-num">03</div><h2>Payment &amp; Fees</h2></div>
                <p>All fees are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise.</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span>Full course fees are due at the time of enrollment. Partial payment is not accepted unless an EMI arrangement is explicitly agreed upon with our team.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Payments are processed securely through our payment gateway partner. VirTech Academy does not store any card or UPI payment details.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>In case of a failed payment, please contact us at <a href="mailto:info@virtech.academy" style={{ color: 'var(--accent)', fontWeight: 600 }}>info@virtech.academy</a> before attempting to re-enroll.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Course fees are subject to change between batches. The price at the time of your enrollment is locked in and will not be retrospectively increased.</span></li>
                </ul>
              </div>

              <div className="legal-section" id="tos-4">
                <div className="legal-section-header"><div className="section-num">04</div><h2>Refund Policy</h2></div>
                <div className="highlight-box green">
                  <i className="fa-solid fa-shield-halved" />
                  <p><strong>We offer a 7-day money-back guarantee.</strong> If you are not satisfied after attending the first week of classes, contact us for a full refund — no questions asked.</p>
                </div>
                <p style={{ marginTop: 16 }}>Beyond the 7-day window, fees are non-refundable. A one-time batch transfer may be offered subject to availability. See our full <Link href="/refund" style={{ color: 'var(--accent)', fontWeight: 600 }}>Refund Policy</Link> for details.</p>
              </div>

              <div className="legal-section" id="tos-5">
                <div className="legal-section-header"><div className="section-num">05</div><h2>Course Access</h2></div>
                <p>Upon successful enrollment and payment confirmation, students receive access to live weekend class links, recorded session replays with lifetime access, study materials via Google Drive or Telegram, and the student Telegram community.</p>
                <div className="highlight-box amber" style={{ marginTop: 16 }}>
                  <i className="fa-solid fa-triangle-exclamation" />
                  <p>Course access is for <strong>personal, non-commercial use only</strong>. Sharing access links, recordings, or materials with non-enrolled individuals is a violation of these terms and may result in immediate removal without refund.</p>
                </div>
              </div>

              <div className="legal-section" id="tos-6">
                <div className="legal-section-header"><div className="section-num">06</div><h2>Intellectual Property</h2></div>
                <p>All content produced by VirTech Academy — including video recordings, slides, course notes, datasets, assignments, and website content — is the exclusive intellectual property of VirTech Academy.</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span>You may <strong>not</strong> reproduce, distribute, publicly display, resell, or create derivative works from any course content without prior written permission.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Recording live sessions (audio or video) is <strong>strictly prohibited</strong> without explicit written consent.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>The VirTech Academy name, logo, and brand assets are trademarks and may not be used without authorisation.</span></li>
                </ul>
              </div>

              <div className="legal-section" id="tos-7">
                <div className="legal-section-header"><div className="section-num">07</div><h2>Code of Conduct</h2></div>
                <p>VirTech Academy is a respectful, inclusive learning environment. All students are expected to uphold the following:</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Respectful Communication:</strong> Treat instructors, fellow students, and support staff with dignity in all channels.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>No Hate Speech or Harassment:</strong> Any form of discrimination or bullying will result in immediate removal from the course and community.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Academic Integrity:</strong> Submitting others&apos; work as your own or sharing assignment answers to enable cheating is prohibited.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>No Spam:</strong> Do not post promotional content or unrelated links in any VirTech Academy community channels.</span></li>
                </ul>
              </div>

              <div className="legal-section" id="tos-8">
                <div className="legal-section-header"><div className="section-num">08</div><h2>Limitation of Liability</h2></div>
                <p>VirTech Academy provides courses for educational purposes only. We make no guarantees regarding job placement, specific salary outcomes, or uninterrupted access to platforms due to circumstances beyond our control. To the maximum extent permitted by law, our total liability shall not exceed the amount paid for your course enrollment.</p>
              </div>

              <div className="legal-section" id="tos-9">
                <div className="legal-section-header"><div className="section-num">09</div><h2>Termination</h2></div>
                <p>VirTech Academy reserves the right to terminate or suspend access if a student violates any section of these Terms, engages in harmful conduct, or attempts to share or pirate course materials. No refund will be issued in case of termination due to a terms violation.</p>
              </div>

              <div className="legal-section" id="tos-10">
                <div className="legal-section-header"><div className="section-num">10</div><h2>Modifications</h2></div>
                <p>VirTech Academy reserves the right to update these Terms at any time. Changes will be announced via our Telegram community or email. Continued use of our services after changes take effect constitutes your acceptance of the updated terms.</p>
              </div>

              <div className="legal-section" id="tos-11">
                <div className="legal-section-header"><div className="section-num">11</div><h2>Contact Us</h2></div>
                <p>If you have any questions about these Terms of Service — in Telugu or English — please reach out.</p>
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
