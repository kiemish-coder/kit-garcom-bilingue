import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Check } from "lucide-react";

interface HeroSectionProps {
  checkoutUrl: string;
}

export default function HeroSection({ checkoutUrl }: HeroSectionProps) {
  return (
    <section 
      id="hero" 
      className="relative min-h-0 md:min-h-[90vh] lg:min-h-[95vh] flex flex-col items-center justify-start pb-12 md:pb-16 text-center overflow-hidden bg-gradient-to-b from-navy-deep to-navy-deepest"
    >
      {/* Visual background elements */}
      <div 
        id="hero-radial-1"
        className="absolute inset-0 bg-radial from-navy-accent/40 via-transparent to-transparent blur-3xl pointer-events-none" 
      />
      <div 
        id="hero-radial-2"
        className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-gold/5 blur-3xl pointer-events-none" 
      />
      <div 
        id="hero-radial-3"
        className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-navy-accent/20 blur-3xl pointer-events-none" 
      />

      {/* Barra de Atenção - Colada na margem superior */}
      <div
        id="hero-attention-bar"
        className="w-full bg-gold text-navy-deepest py-3 px-4 flex items-center justify-center gap-2 text-xs md:text-sm font-black tracking-[0.2em] uppercase select-none z-20 shadow-[0_2px_15px_rgba(201,168,76,0.25)] mb-8 md:mb-12"
      >
        <CheckCircle2 size={15} className="text-navy-deepest shrink-0 fill-current/10" />
        <span>Garçom Bilíngue</span>
      </div>

      <div className="container max-w-4xl mx-auto px-4 position-relative z-10 flex flex-col items-center">
        {/* Headline */}
        <h2
          id="hero-headline"
          className="font-playfair font-bold text-2xl sm:text-4xl md:text-5xl text-white leading-tight max-w-3xl mb-6 px-2"
        >
          Domine as frases em inglês que podem{" "}
          <span className="text-gold-light underline decoration-gold/40 decoration-wavy underline-offset-4">
            aumentar suas gorjetas
          </span>{" "}
          já no próximo atendimento
        </h2>

        {/* Subheadline (Bullet description) */}
        <p
          id="hero-sub"
          className="text-base sm:text-lg text-text-muted max-w-2xl mb-8 leading-relaxed font-sans"
        >
          Sem gramática complicada. Sem anos de estudo. Apenas o inglês comercial que você realmente precisa para atender turistas com extrema confiança.
        </p>

        {/* Presentation Product Image */}
        <div
          id="hero-presentation-image-wrapper"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mb-8 select-none pointer-events-none rounded-2xl overflow-hidden shadow-[0_15px_45px_rgba(0,0,0,0.65)] border border-gold/15 bg-navy-mid/30 min-h-[220px]"
        >
          <img
            id="hero-presentation-img"
            src="https://i.imgur.com/KM81KCt.png"
            alt="Garçom Bilíngue Gold Bundle Preview"
            width={550}
            height={420}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-auto object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Master CTA Button */}
        <div
          id="hero-cta-button-wrap"
          className="w-full sm:w-auto transform transition duration-300 hover:scale-[1.03] active:scale-[0.98]"
        >
          <a
            id="hero-btn-cta"
            href="#preco"
            onClick={(e) => {
              e.preventDefault();
              const target = document.getElementById("preco");
              if (target) {
                target.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-green-cta to-green-cta-hover text-white font-bold text-sm md:text-base uppercase tracking-[0.1em] rounded-md shadow-[0_10px_35px_rgba(29,185,84,0.35)] hover:shadow-[0_15px_40px_rgba(29,185,84,0.5)] transition-all duration-300 cursor-pointer"
          >
            <span>🚀 QUERO SER GARÇOM BILÍNGUE</span>
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Small Highlight Info Bullet Points */}
        <div
          id="hero-highlight-benefits"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-6 text-text-muted text-xs md:text-sm font-semibold select-none"
        >
          <div className="flex items-center gap-1.5">
            <Check size={14} className="text-gold" />
            <span>Sem mensalidade</span>
          </div>
          <div className="h-3 w-[1px] bg-gold/20 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <Check size={14} className="text-gold" />
            <span>Acesso Imediato</span>
          </div>
          <div className="h-3 w-[1px] bg-gold/20 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <Check size={14} className="text-gold" />
            <span>Bônus Grátis</span>
          </div>
        </div>
      </div>
    </section>
  );
}
