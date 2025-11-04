import { Pencil, ClipboardList, HardHat, Laptop } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { HeroWithBreadcrumb } from "../components/HeroWithBreadcrumb";

export default function Services() {
  const { t, isRTL } = useLanguage();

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
        title={t('servicesTitle')}
        breadcrumbs={[{ name: t('services'), path: '/services' }]}
        backgroundImage="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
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
                  className="col-md-6"
                >
                  <div className={`card h-100 shadow card-hover border-0 ${isRTL ? 'border-end' : 'border-start'} border-secondary-brand border-4`}>
                    <div className="card-body p-4">
                      <div className="d-flex gap-3 mb-3">
                        <div className="bg-gradient-brand text-white rounded d-flex align-items-center justify-content-center flex-shrink-0" style={{width: '64px', height: '64px'}}>
                          <Icon size={32} />
                        </div>
                        <div className="flex-grow-1">
                          <h2 className="h4 text-primary-brand mb-3">{service.title}</h2>
                          <p className="text-muted mb-3">{service.description}</p>
                          <ul className="list-unstyled">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="d-flex align-items-center text-muted mb-2">
                                <span className="bg-secondary-brand rounded-circle me-2" style={{width: '8px', height: '8px', display: 'inline-block'}}></span>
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
    </div>
  );
}
