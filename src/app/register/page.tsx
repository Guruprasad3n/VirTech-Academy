'use client';

import Link from 'next/link';
import { useState, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbwaQzYuW6gqRSW1PYVylvtQeX15nRB6aIQ6xr9wSQWExhPEfwp0zsnugWJaKb_ULZxl/exec';

function isValidEmail(e: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function isValidPhone(p: string) { return /^[+]?[\d\s\-]{10,15}$/.test(p); }

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', qual: '', course: '', how: '', goal: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  function set(field: string) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name) errs.name = 'Please enter your full name';
    if (!form.email) errs.email = 'Please enter your email address';
    else if (!isValidEmail(form.email)) errs.email = 'Enter a valid email address';
    if (!form.phone) errs.phone = 'Please enter your WhatsApp number';
    else if (!isValidPhone(form.phone)) errs.phone = 'Enter a valid phone number';
    if (!form.city) errs.city = 'Please enter your city';
    if (!form.qual) errs.qual = 'Please select your qualification';
    if (!form.course) errs.course = 'Please select a course';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    setServerError(false);

    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      city: form.city,
      qualification: form.qual,
      course: form.course,
      source: form.how,
      goal: form.goal,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    try {
      // await fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify(payload) });
      await fetch('/api/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});
      setSuccess(true);
      setLoading(false);
      setTimeout(() => successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    } catch {
      setLoading(false);
      setServerError(true);
    }
  }

  const fieldError = (f: string) =>
    errors[f] ? <span className="err-msg">{errors[f]}</span> : null;

  const fieldClass = (f: string) => (errors[f] ? 'field-error' : '');

  return (
    <>
      <Navbar />
      <main>
        <section className="register-section">
          <div className="register-wrapper">
            {/* ── Form ── */}
            <div className="register-form-box">
              <div className="register-header">
                <span className="section-label">Batch 2 — Limited Seats</span>
                <h1>Reserve Your Seat</h1>
                <p>Fill in your details below. We&apos;ll confirm your enrollment within 24 hours via WhatsApp.</p>
              </div>

              <form className="reg-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="r-name">Full Name *</label>
                    <input id="r-name" type="text" placeholder="As per your ID" className={fieldClass('name')} value={form.name} onChange={set('name')} />
                    {fieldError('name')}
                  </div>
                  <div className="form-group">
                    <label htmlFor="r-email">Email Address *</label>
                    <input id="r-email" type="email" placeholder="your@email.com" className={fieldClass('email')} value={form.email} onChange={set('email')} />
                    {fieldError('email')}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="r-phone">WhatsApp Number *</label>
                    <input id="r-phone" type="tel" placeholder="+91 XXXXX XXXXX" className={fieldClass('phone')} value={form.phone} onChange={set('phone')} />
                    {fieldError('phone')}
                  </div>
                  <div className="form-group">
                    <label htmlFor="r-city">City *</label>
                    <input id="r-city" type="text" placeholder="Your city" className={fieldClass('city')} value={form.city} onChange={set('city')} />
                    {fieldError('city')}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="r-qual">Qualification *</label>
                    <select id="r-qual" className={fieldClass('qual')} value={form.qual} onChange={set('qual')}>
                      <option value="" disabled>Select qualification</option>
                      <option>B.Com</option>
                      <option>BBA</option>
                      <option>B.Tech / B.E.</option>
                      <option>BSc</option>
                      <option>MBA / PGDM</option>
                      <option>Working Professional</option>
                      <option>Other</option>
                    </select>
                    {fieldError('qual')}
                  </div>
                  <div className="form-group">
                    <label htmlFor="r-course">Course *</label>
                    <select id="r-course" className={fieldClass('course')} value={form.course} onChange={set('course')}>
                      <option value="" disabled>Select course</option>
                      <option>Complete Data Analytics Course — ₹3,999</option>
                      <option>Advanced Power BI — ₹1,999</option>
                      <option>Python for Data — ₹1,999</option>
                      <option>SQL Mastery — ₹999</option>
                    </select>
                    {fieldError('course')}
                  </div>
                </div>
                <div className="form-group full">
                  <label htmlFor="r-how">How did you hear about us?</label>
                  <select id="r-how" value={form.how} onChange={set('how')}>
                    <option value="" disabled>Select one</option>
                    <option>YouTube</option>
                    <option>Instagram</option>
                    <option>Telegram</option>
                    <option>Friend / Referral</option>
                    <option>Google Search</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label htmlFor="r-goal">Your Career Goal (optional)</label>
                  <textarea id="r-goal" rows={3} placeholder="Tell us briefly about what you want to achieve after this course..." value={form.goal} onChange={set('goal')} />
                </div>

                {!success && (
                  <button type="submit" className="btn-reg-submit" disabled={loading}>
                    {loading ? (
                      <><i className="fa-solid fa-spinner fa-spin" />&nbsp; Submitting...</>
                    ) : (
                      <><i className="fa-solid fa-rocket" /> Confirm Enrollment</>
                    )}
                  </button>
                )}

                <p className="reg-note"><i className="fa-solid fa-lock" /> Your information is secure and will never be shared.</p>

                {/* Success */}
                <div ref={successRef} className={`reg-success${success ? ' visible' : ''}`}>
                  <div className="success-icon"><i className="fa-solid fa-circle-check" /></div>
                  <div className="success-body">
                    <strong>🎉 Enrollment Received, {form.name.split(' ')[0]}!</strong>
                    <p>You&apos;ve registered for: <em>{form.course}</em></p>
                    <p>Our team will WhatsApp you at the number you provided within <strong>24 hours</strong> with payment details and next steps.</p>
                    <div className="success-next">
                      <span><i className="fa-brands fa-telegram" /> Join our Telegram group for instant updates</span>
                      <a href="https://t.me/VirTechAcademy" target="_blank" rel="noopener noreferrer" className="btn primary" style={{ marginTop: 12, fontSize: 13, padding: '9px 18px' }}>
                        <i className="fa-brands fa-telegram" /> Join Telegram
                      </a>
                    </div>
                  </div>
                </div>

                {/* Error */}
                <div className={`reg-error${serverError ? ' visible' : ''}`}>
                  <i className="fa-solid fa-circle-exclamation" />
                  <div>
                    <strong>Submission Failed</strong>
                    <p>There was a network error. Please try again or contact us directly at <a href="mailto:info@virtech.academy">info@virtech.academy</a>.</p>
                  </div>
                </div>
              </form>
            </div>

            {/* ── Info Panel ── */}
            <div className="register-info-box">
              <div className="info-highlight">
                <div className="price-tag">
                  <span className="price-main">₹3,999</span>
                  <span className="price-was">₹6,999</span>
                  <span className="price-save">Save 43%</span>
                </div>
                <div className="info-course-name">Complete Data Analytics Course</div>
              </div>

              <div className="what-included">
                <h4><i className="fa-solid fa-circle-check" /> What&apos;s Included</h4>
                <ul>
                  {['8 Weeks of Live Classes', 'Lifetime Recording Access', 'Telegram Community', 'Practice Assignments', 'Portfolio Projects', 'Certificate of Completion'].map((item) => (
                    <li key={item}><i className="fa-solid fa-check" /> {item}</li>
                  ))}
                </ul>
              </div>

              <div className="batch-info">
                <h4><i className="fa-solid fa-calendar-days" /> Batch 2 Details</h4>
                <div className="batch-row"><span>Start Date</span><strong>Upcoming</strong></div>
                <div className="batch-row"><span>Schedule</span><strong>Sat & Sun</strong></div>
                <div className="batch-row"><span>Duration</span><strong>8 Weeks</strong></div>
                <div className="batch-row"><span>Seats Left</span><strong className="seats">12 Remaining</strong></div>
              </div>

              <div className="guarantee-box">
                <i className="fa-solid fa-shield-halved" />
                <div>
                  <strong>7-Day Money-Back Guarantee</strong>
                  <p>Not satisfied after Week 1? Get a full refund, no questions asked.</p>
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
