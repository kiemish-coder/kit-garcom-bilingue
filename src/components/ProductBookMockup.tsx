import { motion } from "motion/react";
import { BookOpen, Award, Flame } from "lucide-react";

interface ProductBookMockupProps {
  title: string;
  subtitle: string;
  badgeText?: string;
  isMini?: boolean;
  imageUrl?: string;
}

export default function ProductBookMockup({
  title,
  subtitle,
  badgeText,
  isMini = false,
  imageUrl
}: ProductBookMockupProps) {
  // Size-dependent classes
  const containerClasses = isMini
    ? "w-full max-w-[180px] aspect-[3/4] h-[240px]"
    : "w-full max-w-[320px] aspect-[3/4] h-[420px]";

  const titleSize = isMini ? "text-xl" : "text-3xl md:text-4xl";
  const subtitleSize = isMini ? "text-[8px] tracking-widest" : "text-[10px] md:text-md tracking-[0.2em]";
  const badgeSize = isMini ? "text-[7px] py-1 px-2" : "text-[9px] py-1.5 px-3";

  return (
    <motion.div
      id={`book-mockup-${title.toLowerCase().replace(/\s+/g, '-')}`}
      className={`relative mx-auto flex items-center justify-center ${containerClasses} group perspective-1000`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Background Aura Glow */}
      <div 
        id="book-aura"
        className="absolute inset-0 bg-radial from-gold/15 to-transparent blur-3xl opacity-80 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" 
      />

      {/* 3D Book Container */}
      <div 
        id="book-spine-container"
        className="relative w-full h-full transition-transform duration-500 ease-out preserve-3d group-hover:rotate-y-[-14deg] group-hover:rotate-x-[5deg] group-hover:scale-105"
      >
        {/* Soft Shadow behind the book */}
        <div 
          id="book-drop-shadow"
          className="absolute -inset-2 bg-black/40 rounded-r-xl blur-lg transform translate-x-4 translate-y-3 group-hover:translate-x-6 group-hover:translate-y-5 transition-all duration-500" 
        />

        {/* 3D Spine (Visible when rotated) */}
        <div 
          id="book-spine"
          className="absolute top-0 bottom-0 left-0 w-[24px] bg-gradient-to-r from-navy-deepest via-navy-deep to-navy-mid origin-left transform -rotate-y-90 translate-x-[1px] rounded-l-md border-r border-gold/20"
        />

        {/* Cover Face */}
        <div 
          id="book-cover-face"
          className="absolute inset-0 bg-gradient-to-br from-navy-deep via-navy-mid to-navy-deepest rounded-r-xl border-[2px] border-gold/30 flex flex-col justify-between overflow-hidden shadow-2xl backface-hidden"
        >
          {imageUrl ? (
            <div className="absolute inset-0 w-full h-full rounded-r-lg overflow-hidden bg-navy-mid">
              <img 
                src={imageUrl} 
                alt={title}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-r-lg"
              />
              {/* Highlight Overlay to simulate paper glare */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-white/[0.04] to-white/[0.12] pointer-events-none" />
            </div>
          ) : (
            <>
              {/* Cover Geometric Borders */}
              <div className="absolute inset-2 border border-gold/15 rounded-lg pointer-events-none" />
              <div className="absolute inset-[10px] border border-gold/10 rounded-md pointer-events-none" />

              {/* Golden Corner Accents */}
              <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-gold/40" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-gold/40" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-gold/40" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-gold/40" />

              {/* Top Info */}
              <div className="z-10 text-center flex flex-col items-center mt-3">
                {badgeText && (
                  <span className={`bg-gold/12 border border-gold/30 text-gold-light font-sans ${badgeSize} uppercase tracking-[0.25em] rounded-full font-medium mb-3`}>
                    {badgeText}
                  </span>
                )}
                <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-gold to-transparent opacity-80" />
              </div>

              {/* Center Title Layout */}
              <div className="z-10 text-center my-auto px-1 md:px-3">
                <h1 className={`font-cinzel font-black tracking-wider text-gold drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] ${titleSize} leading-none`}>
                  {title}
                </h1>
                <p className={`font-sans uppercase text-white-soft/80 mt-3 font-semibold drop-shadow ${subtitleSize}`}>
                  {subtitle}
                </p>
              </div>

              {/* Bottom Info & Crest */}
              <div className="z-10 text-center flex flex-col items-center mb-2">
                <div className="relative mb-2">
                  <div className="absolute -inset-1 bg-gold/10 rounded-full blur-sm" />
                  <div className="relative bg-navy-deepest/90 border border-gold/25 w-10 h-10 rounded-full flex items-center justify-center text-gold">
                    {title.includes("BARTENDER") ? (
                      <Flame size={18} className="animate-pulse" />
                    ) : isMini ? (
                      <Award size={16} />
                    ) : (
                      <BookOpen size={18} />
                    )}
                  </div>
                </div>
                <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-gold/50 to-transparent mb-1" />
                <span className="text-[7px] md:text-[9px] font-sans text-text-muted tracking-[0.15em] uppercase font-bold">
                  Premium Edition
                </span>
              </div>
            </>
          )}

          {/* Luxury Metallic Sheen Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent mix-blend-overlay pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
}
