import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Testimonial } from "../types";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = testimonials.length;

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + total) % total);
  };

  const handleDotClick = (targetIndex: number) => {
    if (targetIndex === index) return;
    setDirection(targetIndex > index ? 1 : -1);
    setIndex(targetIndex);
  };

  // Safe auto-advance loop with 5-second interval
  useEffect(() => {
    if (isHovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [index, isHovered]);

  const activeTestimonial = testimonials[index];

  // Slide animation variants
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <div
      id="testimonial-carousel-container"
      className="relative w-full max-w-3xl mx-auto px-4 py-8 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Outer focus card frame */}
      <div 
        id="testimonial-carousel-track"
        className="relative bg-gradient-to-br from-navy-mid/60 to-navy-light/20 border border-gold/20 hover:border-gold/35 rounded-3xl p-6 sm:p-12 md:p-16 backdrop-blur-md min-h-[340px] flex flex-col justify-between shadow-[0_15px_45px_rgba(5,13,26,0.5)] transition-all duration-300 overflow-hidden"
      >
        {/* Floating background quotation marks for subtle design depth */}
        <div 
          id="testimonial-quote-bg-symbol"
          className="absolute top-4 right-10 font-playfair text-[8rem] font-bold text-gold/5 leading-none pointer-events-none select-none"
        >
          ”
        </div>

        {/* Dynamic Carousel Slide area */}
        <div id="carousel-viewport" className="relative flex-grow flex flex-col justify-center overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              id={`carousel-slide-${activeTestimonial.id}`}
              key={activeTestimonial.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full flex flex-col items-center flex-grow text-center"
            >
              {/* Rating stars */}
              <div id="slide-rating" className="flex gap-1.5 mb-6 justify-center">
                {[...Array(activeTestimonial.stars)].map((_, i) => (
                  <Star key={i} size={15} className="text-gold fill-gold drop-shadow" />
                ))}
              </div>

              {/* Headline block quote */}
              <blockquote 
                id="slide-quote"
                className="text-white-soft text-base sm:text-lg md:text-xl italic font-sans font-medium leading-relaxed max-w-2xl px-2 sm:px-6 mb-8 text-center"
              >
                "{activeTestimonial.quote}"
              </blockquote>

              {/* Author alignment */}
              <div id="slide-author-info" className="flex flex-col sm:flex-row items-center gap-3.5 mt-auto pt-6 border-t border-gold/10 w-full max-w-md justify-center">
                {activeTestimonial.imageUrl ? (
                  <img
                    src={activeTestimonial.imageUrl}
                    alt={activeTestimonial.author}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold/30 shadow select-none"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy-light to-navy-accent border-2 border-gold/30 flex items-center justify-center text-gold font-cinzel font-black text-sm shadow">
                    {activeTestimonial.avatarInitials}
                  </div>
                )}
                <div className="text-center sm:text-left">
                  <h5 className="font-bold text-white text-sm sm:text-base tracking-wide">
                    {activeTestimonial.author}
                  </h5>
                  <p className="text-[10px] sm:text-xs text-text-muted font-medium font-mono">
                    {activeTestimonial.handle}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel indicator progress bar lines at the bottom container margin */}
        <div id="carousel-indicators-container" className="flex justify-center items-center gap-2 mt-8 z-10">
          {testimonials.map((test, idx) => (
            <button
              id={`carousel-indicator-dot-${test.id}`}
              key={test.id}
              onClick={() => handleDotClick(idx)}
              className={`h-1.5 transition-all duration-300 rounded-full focus:outline-none ${
                idx === index ? "w-6 bg-gold" : "w-1.5 bg-gold/20 hover:bg-gold/45"
              }`}
              aria-label={`Ir para depoimento ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Manual navigational arrow controls */}
      <button
        id="carousel-nav-btn-prev"
        onClick={handlePrev}
        className="absolute left-2 md:left-[-35px] top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-navy-mid/80 border border-gold/25 hover:border-gold text-gold hover:text-gold-bright hover:bg-navy-light/90 shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 z-20 focus:outline-none cursor-pointer"
        aria-label="Depoimento Anterior"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        id="carousel-nav-btn-next"
        onClick={handleNext}
        className="absolute right-2 md:right-[-35px] top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-navy-mid/80 border border-gold/25 hover:border-gold text-gold hover:text-gold-bright hover:bg-navy-light/90 shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 z-20 focus:outline-none cursor-pointer"
        aria-label="Próximo Depoimento"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
