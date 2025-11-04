import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export function HeroWithBreadcrumb({ title, breadcrumbs, backgroundImage }) {
  const { isRTL } = useLanguage();

  return (
    <section 
      className="position-relative d-flex align-items-center justify-content-center"
      style={{
        marginTop: '116px', // Account for header height
        minHeight: '350px',
        background: backgroundImage 
          ? `linear-gradient(rgba(131, 55, 52, 0.85), rgba(228, 155, 71, 0.75)), url(${backgroundImage})` 
          : 'linear-gradient(135deg, #833734 0%, #e49b47 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container text-center text-white py-5">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          aria-label="breadcrumb"
          className="d-flex justify-content-center mb-4"
        >
          <ol className={`breadcrumb bg-white bg-opacity-10 px-4 py-2 rounded ${isRTL ? 'flex-row-reverse' : ''}`}>
            <li className="breadcrumb-item">
              <Link to="/" className="text-white text-decoration-none d-flex align-items-center gap-1">
                <Home size={16} />
                <span>Home</span>
              </Link>
            </li>
            {breadcrumbs && breadcrumbs.map((crumb, index) => (
              <li 
                key={index}
                className={`breadcrumb-item ${index === breadcrumbs.length - 1 ? 'active' : ''}`}
              >
                {index === breadcrumbs.length - 1 ? (
                  <span className="text-white">{crumb.name}</span>
                ) : (
                  <Link to={crumb.path} className="text-white text-decoration-none">
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="display-3 fw-bold mb-0"
        >
          {title}
        </motion.h1>
      </div>

      {/* Decorative wave at bottom */}
      <div 
        className="position-absolute bottom-0 start-0 w-100"
        style={{
          height: '60px',
          background: 'white',
          clipPath: 'ellipse(50% 100% at 50% 100%)'
        }}
      ></div>
    </section>
  );
}
