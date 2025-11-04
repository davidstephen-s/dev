import { Building2, Factory, Home as HomeIcon, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { HeroWithBreadcrumb } from "../components/HeroWithBreadcrumb";

export default function Projects() {
  const { t, isRTL } = useLanguage();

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
        title={t('projectsTitle')}
        breadcrumbs={[{ name: t('projects'), path: '/projects' }]}
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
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
                  className="col-md-6"
                >
                  <div className="card h-100 shadow card-hover border-0">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="bg-primary-brand text-white rounded d-flex align-items-center justify-content-center" style={{width: '56px', height: '56px'}}>
                          <Icon size={28} />
                        </div>
                        <div className="text-end">
                          <span className={`badge ${project.status === t('completed') ? 'bg-success' : 'bg-secondary-brand'} mb-2`}>
                            {project.status}
                          </span>
                          <div className="small text-muted">{project.year}</div>
                        </div>
                      </div>
                      <h2 className="h4 text-primary-brand mb-2">{project.title}</h2>
                      <p className="small text-secondary-brand mb-2">{project.category}</p>
                      <p className="text-muted mb-0">{project.description}</p>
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
            <div className="card-body p-5 text-center">
              <h2 className="h3 mb-4">{t('projectSuccessRate')}</h2>
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="display-3 fw-bold">150+</div>
                  <p className="h5 mb-0">{t('projectsCompleted')}</p>
                </div>
                <div className="col-md-4">
                  <div className="display-3 fw-bold">98%</div>
                  <p className="h5 mb-0">{t('clientSatisfaction')}</p>
                </div>
                <div className="col-md-4">
                  <div className="display-3 fw-bold">100%</div>
                  <p className="h5 mb-0">{t('onTimeDelivery')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
