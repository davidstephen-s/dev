import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { HeroWithBreadcrumb } from "../components/HeroWithBreadcrumb";

export default function Contact() {
  const { t, isRTL } = useLanguage();

  const contactInfo = [
    {
      icon: Phone,
      title: t('phone'),
      details: ["+91 (XXX) XXX-XXXX", "+91 (XXX) XXX-XXXX"]
    },
    {
      icon: Mail,
      title: t('email'),
      details: ["info@muneeribnfawaz.com", "contact@muneeribnfawaz.com"]
    },
    {
      icon: MapPin,
      title: t('location'),
      details: [t('engineeringPlaza'), t('businessDistrict')]
    },
    {
      icon: Clock,
      title: t('workingHours'),
      details: [t('workingHoursDetail1'), t('workingHoursDetail2')]
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div>
      <HeroWithBreadcrumb
        title={t('contactTitle')}
        breadcrumbs={[{ name: t('contact'), path: '/contact' }]}
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="section-padding bg-light">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-5"
          >
            <p className="lead text-muted mx-auto" style={{maxWidth: '800px'}}>
              {t('contactSubtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="row g-4"
          >
            {/* Contact Form */}
            <motion.div variants={fadeInUp} className="col-lg-6">
              <div className="card shadow border-0">
                <div className="card-body p-4">
                  <h2 className="h4 text-primary-brand mb-4">{t('sendMessage')}</h2>
                  <form>
                    <div className="mb-3">
                      <label className="form-label">{t('fullName')}</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder={t('fullNamePlaceholder')}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">{t('emailAddress')}</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder={t('emailPlaceholder')}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">{t('phoneNumber')}</label>
                      <input
                        type="tel"
                        className="form-control"
                        placeholder={t('phonePlaceholder')}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">{t('serviceInterest')}</label>
                      <select className="form-select">
                        <option>{t('selectService')}</option>
                        <option>{t('designing')}</option>
                        <option>{t('projectManagement')}</option>
                        <option>{t('engineeringContracting')}</option>
                        <option>{t('itSolutions')}</option>
                        <option>{t('generalInquiry')}</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">{t('message')}</label>
                      <textarea
                        rows={4}
                        className="form-control"
                        placeholder={t('messagePlaceholder')}
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="btn btn-lg w-100 text-white"
                      style={{background: 'linear-gradient(135deg, #833734 0%, #e49b47 100%)'}}
                    >
                      {t('sendMessageBtn')}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <div className="col-lg-6">
              <motion.div variants={fadeInUp} className="card bg-gradient-brand text-white shadow-lg border-0 mb-4">
                <div className="card-body p-4">
                  <h2 className="h4 mb-3">{t('letsBuildTogether')}</h2>
                  <p className="mb-0 opacity-90">
                    {t('letsBuildTogetherDesc')}
                  </p>
                </div>
              </motion.div>

              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div key={index} variants={fadeInUp} className="card shadow card-hover border-0 mb-3">
                    <div className="card-body p-3">
                      <div className="d-flex gap-3">
                        <div className="bg-primary-brand text-white rounded d-flex align-items-center justify-content-center flex-shrink-0" style={{width: '48px', height: '48px'}}>
                          <Icon size={24} />
                        </div>
                        <div>
                          <h3 className="h6 text-primary-brand mb-2">{item.title}</h3>
                          {item.details.map((detail, idx) => (
                            <p key={idx} className="text-muted mb-0 small">{detail}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              <motion.div variants={fadeInUp} className="card bg-light border-0">
                <div className="card-body p-3">
                  <p className="small text-muted mb-1">
                    <strong className="text-primary-brand">CIN:</strong> U43299TN2025PTC185200
                  </p>
                  <p className="small text-muted mb-0">
                    <strong className="text-primary-brand">Website:</strong> www.muneeribnfawaz.com
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
