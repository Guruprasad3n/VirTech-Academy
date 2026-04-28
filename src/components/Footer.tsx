import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Image
              src="/assets/logo-icon.png"
              alt="VirTech Academy"
              className="footer-logo-img"
              width={50}
              height={50}
            />
            <div className="brand-name">VirTech Academy</div>
            <p>
              Telugu-first data analytics education for graduates and working professionals across
              Andhra Pradesh and Telangana.
            </p>
            <div className="socials">
              <a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
              <a href="#" aria-label="Telegram"><i className="fa-brands fa-telegram" /></a>
              <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
              <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
            </div>
          </div>

          <div className="footer-col">
            <strong>Quick Links</strong>
            <div className="footer-links">
              <Link href="/">Home</Link>
              <Link href="/courses">Courses</Link>
              <Link href="/about">About Us</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/register">Enroll Now</Link>
            </div>
          </div>

          <div className="footer-col">
            <strong>Courses</strong>
            <div className="footer-links">
              <Link href="/courses">Complete Data Analytics Course</Link>
              <Link href="/courses">Advanced Power BI</Link>
              <Link href="/courses">Python for Data</Link>
              <Link href="/courses">SQL Mastery</Link>
            </div>
          </div>

          <div className="footer-col">
            <strong>Contact</strong>
            <div className="footer-links">
              <a href="mailto:info@virtech.academy">
                <i className="fa-solid fa-envelope" style={{ marginRight: 6 }} />
                info@virtech.academy
              </a>
              <a href="tel:+919182421003">
                <i className="fa-solid fa-phone" style={{ marginRight: 6 }} />
                +91 91824 21003
              </a>
              <a href="#">
                <i className="fa-solid fa-location-dot" style={{ marginRight: 6 }} />
                Hyderabad, India
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2025 VirTech Academy. All rights reserved.</span>
          <div className="footer-policies">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/refund">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
