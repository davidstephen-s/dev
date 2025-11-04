import { motion } from "framer-motion";
import { HeroCarousel } from "../components/HeroCarousel";
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";
import { 
  Award, Users, Target, Lightbulb, Pencil, ClipboardList, 
  HardHat, Laptop, Building2, Factory, Home as HomeIcon, 
  ShoppingBag, Calendar, MapPin, Users as UsersIcon, Plus,
  ArrowRight
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { t, isRTL } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

  const values = [
    { icon: Award, title: t('excellence'), description: t('excellenceDesc') },
    { icon: Users, title: t('collaboration'), description: t('collaborationDesc') },
    { icon: Target, title: t('precision'), description: t('precisionDesc') },
    { icon: Lightbulb, title: t('innovation'), description: t('innovationDesc') }
  ];

  const services = [
    {
      icon: Pencil,
      title: t('designing'),
      description: t('designingDesc'),
      features: [t('designingFeature1'), t('designingFeature2'), t('designingFeature3'), t('designingFeature4')]
    },
    {
      icon: ClipboardList,
      title: t('projectManagement'),
      description: t('projectManagementDesc'),
      features: [t('projectManagementFeature1'), t('projectManagementFeature2'), t('projectManagementFeature3'), t('projectManagementFeature4')]
    },
    {
      icon: HardHat,
      title: t('engineeringContracting'),
      description: t('engineeringContractingDesc'),
      features: [t('engineeringContractingFeature1'), t('engineeringContractingFeature2'), t('engineeringContractingFeature3'), t('engineeringContractingFeature4')]
    },
    {
      icon: Laptop,
      title: t('itSolutions'),
      description: t('itSolutionsDesc'),
      features: [t('itSolutionsFeature1'), t('itSolutionsFeature2'), t('itSolutionsFeature3'), t('itSolutionsFeature4')]
    }
  ];

  const projects = [
    {
      icon: Building2,
      title: t('corporateTower'),
      category: t('commercial'),
      description: t('corporateTowerDesc'),
      status: t('completed'),
      year: "2024"
    },
    {
      icon: Factory,
      title: t('industrialPlant'),
      category: t('industrial'),
      description: t('industrialPlantDesc'),
      status: t('ongoing'),
      year: "2024"
    },
    {
      icon: HomeIcon,
      title: t('residentialTownship'),
      category: t('residential'),
      description: t('residentialTownshipDesc'),
      status: t('completed'),
      year: "2023"
    },
    {
      icon: ShoppingBag,
      title: t('retailComplex'),
      category: t('commercial'),
      description: t('retailComplexDesc'),
      status: t('ongoing'),
      year: "2024"
    }
  ];

  const events = [
    {
      title: t('engineeringSummit'),
      date: t('engineeringSummitDate'),
      location: t('engineeringSummitLocation'),
      attendees: t('engineeringSummitAttendees'),
      description: t('engineeringSummitDesc'),
      type: t('conference')
    },
    {
      title: t('bimWorkshop'),
      date: t('bimWorkshopDate'),
      location: t('bimWorkshopLocation'),
      attendees: t('bimWorkshopAttendees'),
      description: t('bimWorkshopDesc'),
      type: t('workshop')
    },
    {
      title: t('pmMasterclass'),
      date: t('pmMasterclassDate'),
      location: t('pmMasterclassLocation'),
      attendees: t('pmMasterclassAttendees'),
      description: t('pmMasterclassDesc'),
      type: t('webinar')
    }
  ];

  const faqs = [
    { question: t('faqQuestion1'), answer: t('faqAnswer1') },
    { question: t('faqQuestion2'), answer: t('faqAnswer2') },
    { question: t('faqQuestion3'), answer: t('faqAnswer3') },
    { question: t('faqQuestion4'), answer: t('faqAnswer4') },
    { question: t('faqQuestion5'), answer: t('faqAnswer5') },
    { question: t('faqQuestion6'), answer: t('faqAnswer6') }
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
      {/* Hero Section with Carousel */}
      <section className="hero-section position-relative d-flex align-items-center" style={{marginTop: '116px'}}>
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{zIndex: 0}}>
          <HeroCarousel />
        </div>
        
        <div 
          className="position-absolute bottom-0 start-0 w-100" 
          style={{
            height: '100px',
            background: 'linear-gradient(to top, white, transparent)',
            zIndex: 10
          }}
        ></div>
      </section>

      {/* About Us Section */}
      <section className="section-padding bg-light">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-5"
          >
            <h2 className="display-4 text-primary-brand mb-3">{t('aboutTitle')}</h2>
            <div className="section-divider"></div>
            <p className="lead text-muted mx-auto" style={{maxWidth: '800px'}}>
              {t('aboutSubtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="row g-4 mb-5"
          >
            <motion.div variants={fadeInUp} className="col-md-6">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body p-4">
                  <h3 className="h4 text-primary-brand mb-3">{t('ourStory')}</h3>
                  <p className="text-muted mb-3">{t('ourStoryText1')}</p>
                  <p className="text-muted">{t('ourStoryText2')}</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="col-md-6">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body p-4">
                  <h3 className="h4 text-primary-brand mb-3">{t('ourMission')}</h3>
                  <p className="text-muted mb-3">{t('ourMissionText1')}</p>
                  <p className="text-muted">{t('ourMissionText2')}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="row g-4"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="col-6 col-md-3"
                >
                  <div className="card h-100 card-hover shadow-sm border-0 border-top border-secondary-brand border-4">
                    <div className="card-body p-3 p-md-4 text-center">
                      <div className="bg-primary-brand text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '48px', height: '48px'}}>
                        <Icon size={24} />
                      </div>
                      <h4 className="h6 h-md-5 text-primary-brand mb-2">{value.title}</h4>
                      <p className="text-muted mb-0 small">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-5"
          >
            <h2 className="display-4 text-primary-brand mb-3">{t('servicesTitle')}</h2>
            <div className="section-divider"></div>
            <p className="lead text-muted mx-auto" style={{maxWidth: '800px'}}>
              {t('servicesSubtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="row g-4"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="col-md-6 col-lg-6"
                >
                  <div className={`card h-100 shadow card-hover border-0 ${isRTL ? 'border-end' : 'border-start'} border-secondary-brand border-4`}>
                    <div className="card-body p-3 p-md-4">
                      <div className="d-flex flex-column flex-sm-row gap-3 mb-3">
                        <div className="bg-gradient-brand text-white rounded d-flex align-items-center justify-content-center flex-shrink-0 mx-auto mx-sm-0" style={{width: '56px', height: '56px'}}>
                          <Icon size={28} />
                        </div>
                        <div className="flex-grow-1">
                          <h3 className="h5 text-primary-brand mb-3">{service.title}</h3>
                          <p className="text-muted mb-3 small">{service.description}</p>
                          <ul className="list-unstyled">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="d-flex align-items-center text-muted mb-2 small">
                                <span className="bg-secondary-brand rounded-circle me-2" style={{width: '6px', height: '6px', display: 'inline-block'}}></span>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section-padding bg-light">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-5"
          >
            <h2 className="display-4 text-primary-brand mb-3">{t('projectsTitle')}</h2>
            <div className="section-divider"></div>
            <p className="lead text-muted mx-auto" style={{maxWidth: '800px'}}>
              {t('projectsSubtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="row g-4 mb-5"
          >
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="col-sm-6 col-lg-6"
                >
                  <div className="card h-100 shadow card-hover border-0">
                    <div className="card-body p-3 p-md-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="bg-primary-brand text-white rounded d-flex align-items-center justify-content-center" style={{width: '48px', height: '48px'}}>
                          <Icon size={24} />
                        </div>
                        <div className="text-end">
                          <span className={`badge ${project.status === t('completed') ? 'bg-success' : 'bg-secondary-brand'} mb-2`}>
                            {project.status}
                          </span>
                          <div className="small text-muted">{project.year}</div>
                        </div>
                      </div>
                      <h3 className="h5 text-primary-brand mb-2">{project.title}</h3>
                      <p className="small text-secondary-brand mb-2">{project.category}</p>
                      <p className="text-muted mb-0 small">{project.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="card bg-gradient-brand text-white shadow-lg border-0"
          >
            <div className="card-body p-4 p-md-5 text-center">
              <h3 className="h4 mb-4">{t('projectSuccessRate')}</h3>
              <div className="row g-4">
                <div className="col-4">
                  <div className="display-4 fw-bold">150+</div>
                  <p className="mb-0 small">{t('projectsCompleted')}</p>
                </div>
                <div className="col-4">
                  <div className="display-4 fw-bold">98%</div>
                  <p className="mb-0 small">{t('clientSatisfaction')}</p>
                </div>
                <div className="col-4">
                  <div className="display-4 fw-bold">100%</div>
                  <p className="mb-0 small">{t('onTimeDelivery')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-5"
          >
            <h2 className="display-4 text-primary-brand mb-3">{t('eventsTitle')}</h2>
            <div className="section-divider"></div>
            <p className="lead text-muted mx-auto" style={{maxWidth: '800px'}}>
              {t('eventsSubtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="row g-4"
          >
            {events.map((event, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="col-md-6 col-lg-4"
              >
                <div className="card h-100 shadow card-hover border-0">
                  <div className="card-body p-3 p-md-4">
                    <span className="badge bg-secondary-brand mb-3">{event.type}</span>
                    <h3 className="h6 text-primary-brand mb-3">{event.title}</h3>
                    <div className="mb-3">
                      <div className="d-flex align-items-center text-muted mb-2">
                        <Calendar size={18} className="text-secondary-brand me-2 flex-shrink-0" />
                        <span className="small">{event.date}</span>
                      </div>
                      <div className="d-flex align-items-center text-muted mb-2">
                        <MapPin size={18} className="text-secondary-brand me-2 flex-shrink-0" />
                        <span className="small">{event.location}</span>
                      </div>
                      <div className="d-flex align-items-center text-muted mb-2">
                        <UsersIcon size={18} className="text-secondary-brand me-2 flex-shrink-0" />
                        <span className="small">{event.attendees} {t('attendees')}</span>
                      </div>
                    </div>
                    <p className="text-muted mb-3 small">{event.description}</p>
                    <button className="btn btn-primary w-100 btn-sm">
                      {t('registerNow')}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-light">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-5"
          >
            <h2 className="display-4 text-primary-brand mb-3">{t('ctaTitle')}</h2>
            <div className="section-divider"></div>
            <p className="lead text-muted mx-auto" style={{maxWidth: '800px'}}>
              {t('ctaSubtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="row justify-content-center"
          >
            <div className="col-lg-10">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="card border-0 shadow-sm mb-3"
                >
                  <div className="card-body p-3 p-md-4">
                    <button
                      className="btn btn-link text-decoration-none w-100 text-start p-0 d-flex align-items-center justify-content-between"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <h4 className="h6 h-md-5 text-primary-brand mb-0 pe-2">{faq.question}</h4>
                      <motion.div
                        animate={{ rotate: openFaq === index ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex-shrink-0"
                      >
                        <Plus size={24} className="text-secondary-brand" />
                      </motion.div>
                    </button>
                    
                    <motion.div
                      initial={false}
                      animate={{
                        height: openFaq === index ? 'auto' : 0,
                        opacity: openFaq === index ? 1 : 0,
                        marginTop: openFaq === index ? '16px' : 0
                      }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="text-muted mb-0 small">{faq.answer}</p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="card bg-gradient-brand text-white shadow-lg border-0"
          >
            <div className="card-body p-4 p-md-5 text-center">
              <h2 className="h3 mb-3">{t('letsBuildTogether')}</h2>
              <p className="mb-4 opacity-90" style={{maxWidth: '600px', margin: '0 auto'}}>
                {t('letsBuildTogetherDesc')}
              </p>
              <Link to="/contact" className="btn btn-light btn-lg d-inline-flex align-items-center gap-2">
                {t('contactUs')}
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
