import { Link } from 'react-router-dom'
import { Instagram, Facebook, Mail, MapPin, Phone, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-title">Sweet Cravings</div>
            <div className="footer-tagline">Made With Love, Baked For Memories.</div>
            <p className="footer-desc">
              A luxury artisanal patisserie crafting timeless celebration cakes, bespoke wedding
              tiers, and single-origin chocolate creations baked fresh daily.
            </p>
            <div className="footer-socials">
              <a href="#instagram" className="footer-social-btn" aria-label="Instagram">
                <Instagram size={17} />
              </a>
              <a href="#facebook" className="footer-social-btn" aria-label="Facebook">
                <Facebook size={17} />
              </a>
              <a href="#twitter" className="footer-social-btn" aria-label="Twitter">
                <Twitter size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop All Cakes</Link></li>
              <li><Link to="/collections">Collections</Link></li>
              <li><Link to="/custom-cake">Custom Cake Studio</Link></li>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/shop?category=Birthday%20Cakes">Birthday Cakes</Link></li>
              <li><Link to="/shop?category=Wedding%20Cakes">Wedding Cakes</Link></li>
              <li><Link to="/shop?category=Chocolate%20Cakes">Chocolate Cakes</Link></li>
              <li><Link to="/shop?category=Designer%20Cakes">Designer Cakes</Link></li>
              <li><Link to="/shop?category=Cheesecakes">Cheesecakes</Link></li>
              <li><Link to="/shop?category=Cupcakes">Cupcakes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Atelier & Contact</h4>
            <div className="footer-contact-item">
              <MapPin size={16} color="#D6AD72" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>18 Atelier Lane, Kala Ghoda, Mumbai, Maharashtra 400001</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} color="#D6AD72" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>+91 98200 54321</span>
            </div>
            <div className="footer-contact-item">
              <Mail size={16} color="#D6AD72" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>concierge@sweetcravings.in</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} SWEET CRAVINGS Patisserie. All rights reserved.</div>
          <div className="payment-pills">
            <span className="payment-pill">UPI</span>
            <span className="payment-pill">Visa</span>
            <span className="payment-pill">Mastercard</span>
            <span className="payment-pill">RuPay</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
