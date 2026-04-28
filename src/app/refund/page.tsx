import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: "VirTech Academy's Refund Policy — 7-day money-back guarantee and clear refund process.",
  alternates: { canonical: 'https://virtechacademy.in/refund' },
};

export default function RefundPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="legal-hero">
          <div className="container">
            <div className="legal-hero-icon"><i className="fa-solid fa-hand-holding-heart" /></div>
            <span className="section-label">Legal</span>
            <h1>Refund Policy</h1>
            <p>We stand behind the quality of every course we deliver. If you&apos;re not satisfied, we make it easy to get your money back — no hassle, no questions asked within the window.</p>
            <div className="last-updated"><i className="fa-solid fa-calendar-days" /> Last updated: October 2025</div>
          </div>
        </section>

        <section className="legal-body">
          <div className="container legal-layout">
            <aside className="legal-toc">
              <div className="toc-card">
                <h4><i className="fa-solid fa-list" /> On This Page</h4>
                <ul>
                  {['Our Guarantee','Eligibility','How to Request','Processing Timeline','Batch Transfer Option','Non-Refundable Cases','Disputes','Contact Us'].map((t, i) => (
                    <li key={t}><a href={`#rp-${i + 1}`}>{i + 1}. {t}</a></li>
                  ))}
                </ul>
              </div>
              <div className="toc-help-card">
                <i className="fa-solid fa-headset" />
                <h5>Need Help?</h5>
                <p>Reach out in Telugu or English — we&apos;ll resolve your concern the same day.</p>
                <Link href="/contact" className="btn outline" style={{ fontSize: 13, padding: '9px 16px' }}>Contact Us</Link>
              </div>
            </aside>

            <div className="legal-content">
              <div className="legal-intro-box">
                <i className="fa-solid fa-circle-info" />
                <p>We built VirTech Academy on trust. This Refund Policy is designed to be <strong>fair, transparent, and student-friendly</strong>. Please read the full policy so you know exactly what to expect before and after enrollment.</p>
              </div>

              <div className="legal-section" id="rp-1">
                <div className="legal-section-header"><div className="section-num">01</div><h2>Our 7-Day Money-Back Guarantee</h2></div>
                <div className="highlight-box green">
                  <i className="fa-solid fa-shield-halved" />
                  <p><strong>If you attend Week 1 and feel the course isn&apos;t right for you, contact us within 7 days of the course start date and we&apos;ll issue a 100% refund — no questions asked.</strong></p>
                </div>
                <p style={{ marginTop: 16 }}>We are confident in what we teach, but we understand every learner is different. Our 7-day guarantee gives you the freedom to try risk-free. This applies to the Complete Data Analytics Course and all individual module courses.</p>
              </div>

              <div className="legal-section" id="rp-2">
                <div className="legal-section-header"><div className="section-num">02</div><h2>Refund Eligibility</h2></div>
                <p>The table below summarises refund eligibility for the most common scenarios:</p>
                <table className="eligibility-table">
                  <thead>
                    <tr><th>Scenario</th><th>Eligible?</th><th>Notes</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Request within 7 days of course start</td><td><span className="badge-yes">✓ Yes — 100%</span></td><td>No conditions. Full refund guaranteed.</td></tr>
                    <tr><td>Request after 7 days but before Week 4</td><td><span className="badge-partial">Partial</span></td><td>Case-by-case basis. Contact us to discuss.</td></tr>
                    <tr><td>Request after Week 4 of 8</td><td><span className="badge-no">✗ No</span></td><td>Course is past the midpoint. No refund issued.</td></tr>
                    <tr><td>Enrolled but never attended any class</td><td><span className="badge-partial">Partial</span></td><td>Contact us. Evaluated individually.</td></tr>
                    <tr><td>Removed for code of conduct violation</td><td><span className="badge-no">✗ No</span></td><td>Terms violation forfeits refund eligibility.</td></tr>
                    <tr><td>Batch transfer to next available batch</td><td><span className="badge-yes">✓ Yes — Free</span></td><td>Request at least 72 hours before batch start.</td></tr>
                    <tr><td>Technical issue preventing access</td><td><span className="badge-yes">✓ Yes</span></td><td>If caused by VirTech Academy&apos;s systems.</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="legal-section" id="rp-3">
                <div className="legal-section-header"><div className="section-num">03</div><h2>How to Request a Refund</h2></div>
                <p>The refund process is simple. Follow these steps:</p>
                <div className="refund-steps">
                  <div className="refund-step">
                    <div className="step-num">1</div>
                    <div className="step-content">
                      <h5>Send a Refund Request Email</h5>
                      <p>Email <a href="mailto:info@virtech.academy" style={{ color: 'var(--accent)', fontWeight: 600 }}>info@virtech.academy</a> with subject "Refund Request — [Your Full Name]". Include your registered email, phone number, and reason for the request.</p>
                    </div>
                  </div>
                  <div className="refund-step">
                    <div className="step-num">2</div>
                    <div className="step-content">
                      <h5>We Acknowledge Within 24 Hours</h5>
                      <p>Our team will confirm receipt of your request within 1 business day and may ask a brief follow-up question to understand your experience better.</p>
                    </div>
                  </div>
                  <div className="refund-step">
                    <div className="step-num">3</div>
                    <div className="step-content">
                      <h5>Verification</h5>
                      <p>We verify your enrollment details and confirm your request falls within the eligible refund window or qualifies under another eligible scenario.</p>
                    </div>
                  </div>
                  <div className="refund-step">
                    <div className="step-num">4</div>
                    <div className="step-content">
                      <h5>Refund Processed</h5>
                      <p>Once approved, your refund is initiated within 2–3 business days and credited to your original payment method within 7–10 business days depending on your bank.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="legal-section" id="rp-4">
                <div className="legal-section-header"><div className="section-num">04</div><h2>Processing Timeline</h2></div>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Acknowledgement:</strong> Within 24 hours of your request.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Approval Decision:</strong> Within 2–3 business days.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Refund Initiation:</strong> Within 2–3 business days of approval.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span><strong>Credit to Your Account:</strong> 5–10 business days after initiation, depending on your bank.</span></li>
                </ul>
                <div className="highlight-box blue" style={{ marginTop: 16 }}>
                  <i className="fa-solid fa-clock" />
                  <p>Refunds to UPI wallets are typically faster (2–3 days) than to debit or credit cards (up to 10 days). If you haven&apos;t received your refund after 10 business days, please contact your bank first.</p>
                </div>
              </div>

              <div className="legal-section" id="rp-5">
                <div className="legal-section-header"><div className="section-num">05</div><h2>Batch Transfer Option</h2></div>
                <div className="highlight-box green">
                  <i className="fa-solid fa-rotate" />
                  <p><strong>Can&apos;t attend your current batch? No problem.</strong> You can transfer your enrollment to the next available batch — completely free of charge.</p>
                </div>
                <ul className="legal-list" style={{ marginTop: 16 }}>
                  <li><i className="fa-solid fa-circle-dot" /><span>Contact us at least <strong>72 hours before your batch start date</strong> via WhatsApp or email.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Batch transfers are allowed <strong>once per enrollment</strong>. A second transfer may attract a ₹200 administrative fee.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Transfers are subject to seat availability in the requested batch.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>If no upcoming batch is available, your enrollment will be held until the next batch is announced.</span></li>
                </ul>
              </div>

              <div className="legal-section" id="rp-6">
                <div className="legal-section-header"><div className="section-num">06</div><h2>Non-Refundable Cases</h2></div>
                <p>Refunds will <strong>not</strong> be issued in the following circumstances:</p>
                <ul className="legal-list">
                  <li><i className="fa-solid fa-circle-dot" /><span>Refund request submitted <strong>after 7 days from the course start date</strong> with more than 2 weeks attended.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Student was <strong>removed from the course</strong> due to a Code of Conduct or Terms of Service violation.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Student has <strong>downloaded, shared, or redistributed</strong> any course materials.</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Request based solely on <strong>personal circumstances</strong> unrelated to course quality (e.g., schedule conflicts that existed before enrollment).</span></li>
                  <li><i className="fa-solid fa-circle-dot" /><span>Discounted, promotional, or scholarship-based enrollments explicitly marked as <strong>non-refundable</strong> at time of purchase.</span></li>
                </ul>
              </div>

              <div className="legal-section" id="rp-7">
                <div className="legal-section-header"><div className="section-num">07</div><h2>Disputes</h2></div>
                <p>If your refund request is declined and you disagree, email us at <a href="mailto:info@virtech.academy" style={{ color: 'var(--accent)', fontWeight: 600 }}>info@virtech.academy</a> with subject "Refund Dispute — [Your Name]". A senior founding team member will personally review your case within 3 business days.</p>
                <div className="highlight-box amber" style={{ marginTop: 16 }}>
                  <i className="fa-solid fa-triangle-exclamation" />
                  <p>We ask that you contact us before initiating a chargeback with your bank. Filing a chargeback without first giving us the opportunity to resolve the issue may result in your account being permanently suspended.</p>
                </div>
              </div>

              <div className="legal-section" id="rp-8">
                <div className="legal-section-header"><div className="section-num">08</div><h2>Contact Us</h2></div>
                <p>For all refund requests, questions, or to discuss your situation — we respond in Telugu or English, whichever you prefer.</p>
                <div className="contact-chips">
                  <a href="mailto:info@virtech.academy" className="chip"><i className="fa-solid fa-envelope" /> info@virtech.academy</a>
                  <a href="https://wa.me/919182421003" className="chip"><i className="fa-brands fa-whatsapp" /> +91 91824 21003</a>
                  <Link href="/contact" className="chip"><i className="fa-solid fa-arrow-right" /> Contact Form</Link>
                </div>
                <p style={{ marginTop: 20, fontSize: '13.5px', color: 'var(--muted)' }}>Available Monday to Saturday, 9 AM to 7 PM IST. WhatsApp is the fastest way to reach us.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
