import { Award, Users, Target, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { HeroWithBreadcrumb } from "../components/HeroWithBreadcrumb";

export default function About() {
  const { t, isRTL } = useLanguage();

  const values = [
    {
      icon: Award,
      title: t('excellence'),
      description: t('excellenceDesc')
    },
    {
      icon: Users,
      title: t('collaboration'),
      description: t('collaborationDesc')
    },
    {
      icon: Target,
      title: t('precision'),
      description: t('precisionDesc')
    },
    {
      icon: Lightbulb,
      title: t('innovation'),
      description: t('innovationDesc')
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
        title={t('aboutTitle')}
        breadcrumbs={[{ name: t('aboutUs'), path: '/about' }]}
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      {/* About Section */}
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
                  <h2 className="h3 text-primary-brand mb-3">{t('ourStory')}</h2>
                  <p className="text-muted mb-3">{t('ourStoryText1')}</p>
                  <p className="text-muted">{t('ourStoryText2')}</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="col-md-6">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body p-4">
                  <h2 className="h3 text-primary-brand mb-3">{t('ourMission')}</h2>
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
                  className="col-sm-6 col-lg-3"
                >
                  <div className="card h-100 card-hover shadow-sm border-0 border-top border-secondary-brand border-4">
                    <div className="card-body p-4 text-center">
                      <div className="bg-primary-brand text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '64px', height: '64px'}}>
                        <Icon size={32} />
                      </div>
                      <h3 className="h5 text-primary-brand mb-2">{value.title}</h3>
                      <p className="text-muted mb-0">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
