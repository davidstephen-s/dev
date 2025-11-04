import { Calendar, MapPin, Users as UsersIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { HeroWithBreadcrumb } from "../components/HeroWithBreadcrumb";

export default function Events() {
  const { t, isRTL } = useLanguage();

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
        title={t('eventsTitle')}
        breadcrumbs={[{ name: t('events'), path: '/events' }]}
        backgroundImage="https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-5"
          >
            <p className="lead text-muted mx-auto" style={{maxWidth: '800px'}}>
              {t('eventsSubtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="row g-4 mb-5"
          >
            {events.map((event, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="col-md-4"
              >
                <div className="card h-100 shadow card-hover border-0">
                  <div className="card-body p-4">
                    <span className="badge bg-secondary-brand mb-3">{event.type}</span>
                    <h2 className="h5 text-primary-brand mb-3">{event.title}</h2>
                    <div className="mb-3">
                      <div className="d-flex align-items-center text-muted mb-2">
                        <Calendar size={20} className="text-secondary-brand me-2" />
                        <span className="small">{event.date}</span>
                      </div>
                      <div className="d-flex align-items-center text-muted mb-2">
                        <MapPin size={20} className="text-secondary-brand me-2" />
                        <span className="small">{event.location}</span>
                      </div>
                      <div className="d-flex align-items-center text-muted mb-2">
                        <UsersIcon size={20} className="text-secondary-brand me-2" />
                        <span className="small">{event.attendees} {t('attendees')}</span>
                      </div>
                    </div>
                    <p className="text-muted mb-3">{event.description}</p>
                    <button className="btn btn-primary w-100">
                      {t('registerNow')}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="card bg-light border-0"
          >
            <div className="card-body p-5 text-center">
              <h2 className="h3 text-primary-brand mb-3">{t('stayUpdated')}</h2>
              <p className="text-muted mb-4 mx-auto" style={{maxWidth: '600px'}}>
                {t('stayUpdatedDesc')}
              </p>
              <div className="row justify-content-center">
                <div className="col-md-6">
                  <div className="input-group">
                    <input
                      type="email"
                      className="form-control"
                      placeholder={t('enterEmail')}
                    />
                    <button className="btn btn-secondary" type="button">
                      {t('subscribe')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
