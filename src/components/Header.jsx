import { useState } from "react";
import { Link } from "react-router-dom";
import { Globe, Mail, Phone, Youtube, Instagram, Twitter, Camera, ChevronDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";



export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { language, setLanguage, t, isRTL } = useLanguage();

  const navItems = [
    { name: t('home'), path: "/" },
    { name: t('aboutUs'), path: "/about" },
    { 
      name: t('services'), 
      path: "/services",
      submenu: [
        { name: t('designing'), path: "/services" },
        { name: t('projectManagement'), path: "/services" },
        { name: t('engineeringContracting'), path: "/services" },
        { name: t('itSolutions'), path: "/services" },
      ]
    },
    { name: t('projects'), path: "/projects" },
    { name: t('events'), path: "/events" },
    { name: t('contact'), path: "/contact" },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const socialLinks = [
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Camera, href: "https://snapchat.com", label: "Snapchat" },
  ];

  return (
    <header className="fixed-top bg-white shadow-sm" style={{zIndex: 1000}}>
      {/* Top Bar - Hidden on mobile */}
      <div className="bg-gradient-brand text-white py-2 d-none d-md-block">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="d-flex gap-3 gap-md-4 small align-items-center flex-wrap">
                <a href="mailto:info@muneeribnfawaz.com" className="text-white text-decoration-none d-flex align-items-center gap-2">
                  <Mail size={16} />
                  <span className="d-none d-lg-inline">info@muneeribnfawaz.com</span>
                </a>
                <a href="tel:+91XXXXXXXXXX" className="text-white text-decoration-none d-flex align-items-center gap-2">
                  <Phone size={16} />
                  <span className="d-none d-lg-inline">+91 XXX XXX XXXX</span>
                </a>
                <div className="d-flex gap-2 ms-md-2">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-decoration-none d-flex align-items-center justify-content-center"
                        style={{ 
                          width: '24px', 
                          height: '24px',
                          transition: 'transform 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        aria-label={social.label}
                      >
                        <Icon size={16} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="col-md-6 text-md-end">
              <button
                onClick={toggleLanguage}
                className="btn btn-sm btn-light d-inline-flex align-items-center gap-2 px-3"
              >
                <Globe size={16} />
                <span>{language === 'en' ? 'English' : 'العربية'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white py-2 py-md-3">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <div className="bg-gradient-brand px-3 px-md-4 py-2 rounded text-white fw-bold fs-5 fs-md-4">
              MEC
            </div>
          </Link>
          
          {/* Language toggle for mobile - shown only on small screens */}
          <button
            onClick={toggleLanguage}
            className="btn btn-sm btn-secondary d-md-none d-inline-flex align-items-center gap-2 px-3 me-2"
          >
            <Globe size={16} />
            <span className="small">{language === 'en' ? 'EN' : 'ع'}</span>
          </button>

          <button 
            className="navbar-toggler" 
            type="button" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`}>
            <ul className={`navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center ${isRTL ? 'flex-row-reverse' : ''}`}>
              {navItems.map((item, index) => (
                <li 
                  key={index} 
                  className={`nav-item ${item.submenu ? 'dropdown' : ''}`}
                  onMouseEnter={() => item.submenu && setServicesOpen(true)}
                  onMouseLeave={() => item.submenu && setServicesOpen(false)}
                >
                  {item.submenu ? (
                    <>
                      <button
                        className="nav-link dropdown-toggle bg-transparent border-0 d-flex align-items-center gap-1"
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setServicesOpen(!servicesOpen);
                        }}
                        aria-expanded={servicesOpen}
                        style={{
                          cursor: 'pointer',
                          outline: 'none'
                        }}
                      >
                        {item.name}
                        <ChevronDown 
                          size={16} 
                          className="transition-transform"
                          style={{
                            transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                          }}
                        />
                      </button>
                      <ul 
                        className={`dropdown-menu ${servicesOpen ? 'show' : ''}`}
                        style={{
                          position: 'absolute',
                          zIndex: 1000
                        }}
                      >
                        {item.submenu.map((subItem, subIndex) => (
                          <li key={subIndex}>
                            <Link 
                              className="dropdown-item" 
                              to={subItem.path}
                              onClick={() => {
                                setServicesOpen(false);
                                setMobileMenuOpen(false);
                              }}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link 
                      className="nav-link" 
                      to={item.path} 
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
