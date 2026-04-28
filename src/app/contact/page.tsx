'use client';

import Link from 'next/link';
import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please fill in all required fields.');
      return;
    }
    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);
  }

  return (
    <>
      <Navbar />
      <main>
        {/* ── Page Hero ── */}
        <section className="page-hero">
          <div className="container">
            <span className="section-label">Get in Touch</span>
            <h1>We&apos;re Here to Help</h1>
            <p>Questions about enrollment, courses, or anything else? Send us a message and we&apos;ll reply within 24 hours.</p>
          </div>
        </section>

        {/* ── Contact Info Cards ── */}
        <section className="contact-info-section">
          <div className="container">
            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-icon email-icon"><i className="fa-solid fa-envelope" /></div>
                <h4>Email Us</h4>
                <p>We respond to every email within 24 hours on business days.</p>
                <a href="mailto:info@virtech.academy" className="contact-link">info@virtech.academy</a>
              </div>
              <div className="contact-card">
                <div className="contact-icon phone-icon"><i className="fa-solid fa-phone" /></div>
                <h4>Call / WhatsApp</h4>
                <p>Available Mon–Sat, 9 AM to 7 PM IST. WhatsApp preferred for quick answers.</p>
                <a href="https://wa.me/919182421003" className="contact-link">+91 91824 21003</a>
              </div>
              <div className="contact-card">
                <div className="contact-icon tg-icon"><i className="fa-brands fa-telegram" /></div>
                <h4>Telegram Community</h4>
                <p>Join our 2,000+ member group for real-time answers and peer support.</p>
                <a href="#" className="contact-link">@VirTechAcademy</a>
              </div>
              <div className="contact-card">
                <div className="contact-icon loc-icon"><i className="fa-solid fa-location-dot" /></div>
                <h4>Based In</h4>
                <p>Headquartered in Hyderabad. All courses delivered online nationwide.</p>
                <span className="contact-link">Hyderabad, Telangana</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact Form ── */}
        <section className="contact-form-section">
          <div className="container contact-layout">
            <div className="form-side">
              <span className="section-label">Send a Message</span>
              <h2 className="section-title">Drop Us a Note</h2>
              <p className="section-sub">
                Whether you have a question about fees, curriculum, or batch timing — fill in the form and we&apos;ll get back to you.
              </p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="c-name">Full Name *</label>
                    <input type="text" id="c-name" placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-email">Email *</label>
                    <input type="email" id="c-email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="c-phone">Phone / WhatsApp</label>
                    <input type="tel" id="c-phone" placeholder="+91 XXXXX XXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-subject">Subject *</label>
                    <select id="c-subject" value={subject} onChange={e => setSubject(e.target.value)}>
                      <option value="" disabled>Select a topic</option>
                      <option>Course Enquiry</option>
                      <option>Enrollment &amp; Fees</option>
                      <option>Technical Support</option>
                      <option>Partnership / Collaboration</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group full">
                  <label htmlFor="c-message">Message *</label>
                  <textarea id="c-message" rows={5} placeholder="Tell us what's on your mind — we'll reply in Telugu or English, your choice!" value={message} onChange={e => setMessage(e.target.value)} required />
                </div>
                <button type="submit" className="btn-submit">
                  <i className="fa-solid fa-paper-plane" /> Send Message
                </button>
                <div className={`form-success${success ? ' visible' : ''}`}>
                  <i className="fa-solid fa-circle-check" /> Thank you! We&apos;ll be in touch within 24 hours.
                </div>
              </form>
            </div>

            <div className="info-side">
              <div className="info-box">
                <h4><i className="fa-solid fa-clock" /> Response Times</h4>
                <ul>
                  <li><strong>Email</strong> — Within 24 hours</li>
                  <li><strong>WhatsApp</strong> — Within 4 hours (9 AM–7 PM)</li>
                  <li><strong>Telegram</strong> — Usually within 1 hour</li>
                </ul>
              </div>
              <div className="info-box">
                <h4><i className="fa-solid fa-circle-question" /> Common Questions</h4>
                <ul>
                  <li><Link href="/courses#faq">Is Telugu instruction available?</Link></li>
                  <li><Link href="/courses#faq">What if I miss a class?</Link></li>
                  <li><Link href="/courses#faq">Do you offer refunds?</Link></li>
                  <li><Link href="/courses#faq">Is EMI available?</Link></li>
                </ul>
              </div>
              <div className="social-box">
                <h4>Follow Us</h4>
                <div className="contact-socials">
                  <a href="#" className="social-btn youtube"><i className="fa-brands fa-youtube" /> YouTube</a>
                  <a href="#" className="social-btn telegram"><i className="fa-brands fa-telegram" /> Telegram</a>
                  <a href="#" className="social-btn instagram"><i className="fa-brands fa-instagram" /> Instagram</a>
                  <a href="#" className="social-btn linkedin"><i className="fa-brands fa-linkedin-in" /> LinkedIn</a>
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
