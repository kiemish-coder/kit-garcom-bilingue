import { motion } from "motion/react";
import ProductBookMockup from "./ProductBookMockup";
import { BonusItem } from "../types";

interface BonusSectionProps {
  bonuses: BonusItem[];
}

export default function BonusSection({ bonuses }: BonusSectionProps) {
  return (
    <section id="bonus" className="py-20 md:py-28 px-4 bg-gradient-to-b from-navy-mid to-navy-deep relative overflow-hidden">
      {/* Decorative Aura */}
      <div id="bonus-bg-glow" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container max-w-5xl mx-auto position-relative z-10">
        <p className="text-center text-xs md:text-sm font-semibold tracking-[0.25em] text-gold uppercase mb-3">
          Bônus exclusivos
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-black text-center text-white mb-16 leading-tight">
          Além disso, você também receberá{" "}
          <span className="text-gold-light">2 bônus 100% grátis</span>
        </h2>

        <div id="bonus-grid" className="grid md:grid-cols-2 gap-8 md:gap-12">
          {bonuses.map((bonus, index) => (
            <motion.div
              id={`bonus-card-wrap-${bonus.id}`}
              key={bonus.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="flex flex-col bg-gradient-to-br from-navy-deepest/95 via-navy-deep/80 to-navy-mid/60 border border-gold/20 rounded-2xl p-6 md:p-8 text-center hover:shadow-[0_12px_40px_rgba(201,168,76,0.08)] hover:border-gold/45 transition-all duration-300"
            >
              {/* Product Cover mockup instead of empty svg placeholder */}
              <div id={`bonus-mockup-wrapper-${bonus.id}`} className="mb-8 relative flex items-center justify-center p-4">
                <ProductBookMockup
                  title={bonus.title}
                  subtitle={bonus.subtitle}
                  badgeText="Bônus Exclusivo"
                  isMini={true}
                  imageUrl={bonus.imageUrl}
                />
              </div>

              {/* Bonus Tag */}
              <div className="mb-4">
                <span className="inline-block bg-gold/10 border border-gold/30 text-gold text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  {bonus.tag}
                </span>
              </div>

              <h3 className="font-cinzel text-xl text-gold font-bold mb-1 tracking-wide">
                {bonus.title}
              </h3>
              <p className="text-sm text-text-muted mb-8 leading-relaxed">
                {bonus.subtitle}
              </p>

              {/* Price comparison layout */}
              <div className="mt-auto pt-6 border-t border-gold/10">
                <p className="text-xs text-text-muted line-through mb-1 uppercase tracking-wider">
                  {bonus.oldPrice}
                </p>
                <p className="text-xl md:text-2xl font-cinzel text-green-cta font-bold tracking-widest animate-pulse">
                  GRÁTIS
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
