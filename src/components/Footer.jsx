import { Youtube, Instagram, Twitter, Camera, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { t, isRTL } = useLanguage();

  const socialLinks = [
    { icon: Youtube, href: "https://youtube.com", label: "YouTube", color: "#FF0000" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram", color: "#E4405F" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter", color: "#1DA1F2" },
    { icon: Camera, href: "https://snapchat.com", label: "Snapchat", color: "#FFFC00" },
  ];

  return (
    <footer className="bg-primary-brand text-white py-5">
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Company Info */}
          <div className="col-md-4 col-lg-4">
            <h3 className="h4 mb-3">MEC</h3>
            <p className="text-white-50 mb-3 small">
              {t('footerDesc')}
            </p>
            <div className="d-flex gap-2 mb-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a 
                    key={social.label}
                    href={social.href} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn rounded-circle p-2 d-flex align-items-center justify-content-center" 
                    style={{
                      width: '38px', 
                      height: '38px',
                      backgroundColor: social.color,
                      border: 'none',
                      color: social.label === 'Snapchat' ? '#000' : '#fff'
                    }}
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
            <div className="d-flex flex-column gap-2 small">
              <a href="tel:+91XXXXXXXXXX" className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
                <Phone size={16} />
                <span>+91 XXX XXX XXXX</span>
              </a>
              <a href="mailto:info@muneeribnfawaz.com" className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
                <Mail size={16} />
                <span>info@muneeribnfawaz.com</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-4 col-lg-3">
            <h4 className="h5 mb-3">{t('quickLinks')}</h4>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-white-50 small text-decoration-none">{t('home')}</Link></li>
              <li className="mb-2"><Link to="/about" className="text-white-50 small text-decoration-none">{t('aboutUs')}</Link></li>
              <li className="mb-2"><Link to="/services" className="text-white-50 small text-decoration-none">{t('services')}</Link></li>
              <li className="mb-2"><Link to="/projects" className="text-white-50 small text-decoration-none">{t('projects')}</Link></li>
              <li className="mb-2"><Link to="/events" className="text-white-50 small text-decoration-none">{t('events')}</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-white-50 small text-decoration-none">{t('contact')}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-6 col-md-4 col-lg-3">
            <h4 className="h5 mb-3">{t('services')}</h4>
            <ul className="list-unstyled">
              <li className="mb-2 text-white-50 small">{t('designing')}</li>
              <li className="mb-2 text-white-50 small">{t('projectManagement')}</li>
              <li className="mb-2 text-white-50 small">{t('engineeringContracting')}</li>
              <li className="mb-2 text-white-50 small">{t('itSolutions')}</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-12 col-md-12 col-lg-2">
            <h4 className="h5 mb-3">Info</h4>
            <p className="text-white-50 mb-1 small">
              <strong>CIN:</strong><br />
              U43299TN2025PTC185200
            </p>
            <p className="text-white-50 mb-0 small">
              <strong>Website:</strong><br />
              www.muneeribnfawaz.com
            </p>
          </div>
        </div>

        <hr className="border-secondary opacity-25" />

        <div className="row pt-3 pt-md-4">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="text-white-50 mb-0 small">
              {t('copyright')}
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <a href="#" className="text-white-50 small me-3 text-decoration-none">{t('privacyPolicy')}</a>
            <a href="#" className="text-white-50 small text-decoration-none">{t('termsOfService')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
