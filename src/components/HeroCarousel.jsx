import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';


export function HeroCarousel() {
  const { t, isRTL } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1681216868987-b7268753b81c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjIwOTMzOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      titleKey: 'carouselSlide1Title',
      descKey: 'carouselSlide1Desc'
    },
    {
      image: "https://images.unsplash.com/photo-1609293241092-8c4e5cf64af8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMGNvbnN0cnVjdGlvbiUyMHNpdGV8ZW58MXx8fHwxNzYyMDg5OTI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      titleKey: 'carouselSlide2Title',
      descKey: 'carouselSlide2Desc'
    },
    {
      image: "https://images.unsplash.com/photo-1695891583421-3cbbf1c2e3bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjIxNTgxNzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      titleKey: 'carouselSlide3Title',
      descKey: 'carouselSlide3Desc'
    },
    {
      image: "https://images.unsplash.com/photo-1646579886741-12b59840c63f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2MjE0NjI2MHww&ixlib=rb-4.1.0&q=80&w=1080",
      titleKey: 'carouselSlide4Title',
      descKey: 'carouselSlide4Desc'
    },
    {
      image: "https://images.unsplash.com/photo-1658806300183-342fe517d68f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZGVzaWduJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjIxNjgyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      titleKey: 'carouselSlide5Title',
      descKey: 'carouselSlide5Desc'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <div className="position-relative w-100 h-100 overflow-hidden">
      {/* Slides */}
      <div className="position-relative w-100 h-100">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="position-absolute top-0 start-0 w-100 h-100"
          >
            <img
              src={slides[currentSlide].image}
              alt={t(slides[currentSlide].titleKey)}
              className="w-100 h-100 object-fit-cover"
            />
            {/* Dark overlay */}
            <div 
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background: 'linear-gradient(135deg, rgba(131,55,52,0.7) 0%, rgba(131,55,52,0.6) 50%, rgba(228,155,71,0.5) 100%)'
              }}
            ></div>
            
            {/* Text content */}
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
              <div className="container text-center text-white px-3">
                <motion.h2
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="display-3 fw-bold mb-4"
                >
                  {t(slides[currentSlide].titleKey)}
                </motion.h2>
                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="lead fs-4 opacity-90"
                >
                  {t(slides[currentSlide].descKey)}
                </motion.p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className={`btn btn-light bg-white bg-opacity-25 border-0 position-absolute top-50 translate-middle-y ${isRTL ? 'end-0 me-3' : 'start-0 ms-3'} rounded-circle p-3`}
        style={{ zIndex: 10 }}
        aria-label="Previous slide"
      >
        {isRTL ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
      </button>
      <button
        onClick={nextSlide}
        className={`btn btn-light bg-white bg-opacity-25 border-0 position-absolute top-50 translate-middle-y ${isRTL ? 'start-0 ms-3' : 'end-0 me-3'} rounded-circle p-3`}
        style={{ zIndex: 10 }}
        aria-label="Next slide"
      >
        {isRTL ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
      </button>

      {/* Line indicators */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4 d-flex gap-2 align-items-center" style={{ zIndex: 10 }}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="btn p-0 border-0 position-relative overflow-hidden"
            style={{
              width: '60px',
              height: '4px',
              background: 'rgba(255, 255, 255, 0.3)',
              borderRadius: '2px'
            }}
            aria-label={`Go to slide ${index + 1}`}
          >
            {/* Animated progress bar */}
            <motion.div
              initial={{ width: '0%' }}
              animate={{ 
                width: index === currentSlide ? '100%' : '0%'
              }}
              transition={{ 
                duration: index === currentSlide ? 5 : 0,
                ease: 'linear'
              }}
              className="position-absolute top-0 start-0 h-100 bg-white"
              style={{ borderRadius: '2px' }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
