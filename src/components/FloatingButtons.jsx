import { useState, useEffect } from "react";
import { ArrowUp, Youtube, Instagram, Twitter, Phone, Mail, Camera } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSocial, setShowSocial] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const socialLinks = [
    { icon: Youtube, href: "https://youtube.com", color: "#FF0000", label: "YouTube" },
    { icon: Instagram, href: "https://instagram.com", color: "#E4405F", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", color: "#1DA1F2", label: "Twitter" },
    { icon: Camera, href: "https://snapchat.com", color: "#FFFC00", label: "Snapchat" },
    { icon: Phone, href: "tel:+91XXXXXXXXXX", color: "#25D366", label: "Phone" },
    { icon: Mail, href: "mailto:info@muneeribnfawaz.com", color: "#EA4335", label: "Email" },
  ];

  return (
    <div className="position-fixed" style={{ bottom: '30px', right: '30px', zIndex: 999 }}>
      <AnimatePresence>
        {isVisible && (
          <div className="d-flex flex-column gap-3 align-items-end">
            {/* Social Media Buttons */}
            <AnimatePresence>
              {showSocial && socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 50, scale: 0 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 50, scale: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="btn rounded-circle d-flex align-items-center justify-content-center shadow-lg"
                    style={{
                      width: '45px',
                      height: '45px',
                      backgroundColor: social.color,
                      border: 'none',
                      color: social.label === 'Snapchat' ? '#000' : '#fff'
                    }}
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </AnimatePresence>

            {/* Dummy Button (Social Toggle) */}
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.3 }}
              onClick={() => setShowSocial(!showSocial)}
              className="btn btn-secondary rounded-circle d-flex align-items-center justify-content-center shadow-lg position-relative"
              style={{
                width: '50px',
                height: '50px',
                border: 'none'
              }}
              aria-label="Toggle social media"
            >
              <motion.div
                animate={{ rotate: showSocial ? 45 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <Camera size={24} />
              </motion.div>
              {!showSocial && (
                <span 
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: '0.6rem' }}
                >
                  6
                </span>
              )}
            </motion.button>

            {/* Scroll to Top Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.3 }}
              onClick={scrollToTop}
              className="btn btn-primary rounded-circle d-flex align-items-center justify-content-center shadow-lg"
              style={{
                width: '50px',
                height: '50px',
                border: 'none'
              }}
              aria-label="Scroll to top"
            >
              <ArrowUp size={24} />
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
