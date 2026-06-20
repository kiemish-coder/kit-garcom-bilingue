import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import ProductBookMockup from "./ProductBookMockup";

interface PriceSectionProps {
  checkoutUrl: string;
}

export default function PriceSection({ checkoutUrl }: PriceSectionProps) {
  return (
    <section id="preco" className="py-20 md:py-28 px-4 bg-navy-deepest relative">
      {/* Golden Aura Glow */}
      <div id="price-glow" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container max-w-5xl mx-auto position-relative z-10">
        <p className="text-center text-xs md:text-sm font-semibold tracking-[0.25em] text-gold uppercase mb-3">
          Kit completo
        </p>
        <h2 className="font-playfair text-3xl md:text-5xl font-black text-center text-white mb-6 tracking-wide">
          Kit de Inglês Gastronômico
        </h2>
        <p className="text-center text-text-muted text-sm md:text-base max-w-2xl mx-auto mb-16 leading-relaxed">
          Apenas o inglês prático que você precisa para se destacar em restaurantes, bares, hotéis e cruzeiros internacionais.
        </p>

        {/* Huge Kit Offer Details Container */}
        <motion.div
          id="kit-offer-box"
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-br from-navy-mid/95 via-navy-deep/90 to-navy-deepest/95 border-2 border-gold/35 rounded-3xl p-8 md:p-12 shadow-[0_15px_60px_rgba(201,168,76,0.12)] overflow-hidden"
        >
          {/* Top Divider glow line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />

          {/* Bundle Mockup Row (Visually stunning stacks of book mockups) */}
          <div id="kit-collage" className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            <div id="stack-item-1" className="transform -rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300">
              <ProductBookMockup
                title="GARÇOM BILÍNGUE"
                subtitle="Manual de Inglês Gastronômico"
                badgeText="Manual Principal"
                isMini={true}
                imageUrl="https://i.imgur.com/EQHUcz9.png"
              />
            </div>
            <div id="stack-item-2" className="transform rotate-1 hover:rotate-0 hover:scale-105 transition-all duration-300">
              <ProductBookMockup
                title="BARTENDER BILÍNGUE"
                subtitle="Inglês para Coquetelaria"
                badgeText="Bônus Grátis"
                isMini={true}
                imageUrl="https://i.imgur.com/gxEYvVw.png"
              />
            </div>
            <div id="stack-item-3" className="transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300">
              <ProductBookMockup
                title="DICIONÁRIO DO GARÇOM"
                subtitle="Glossário de Termos"
                badgeText="Bônus Grátis"
                isMini={true}
                imageUrl="https://i.imgur.com/UMk8sRq.png"
              />
            </div>
          </div>

          <hr className="border-gold/15 mb-10" />

          {/* Double column layout (Features vs Price Box) */}
          <div className="grid lg:grid-cols-12 gap-10 items-stretch">
            {/* Features list */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 min-w-[24px] bg-gold/10 border border-gold/40 rounded-full flex items-center justify-center text-gold/90 font-bold text-xs mt-1">
                  ✦
                </div>
                <div>
                  <h4 className="font-semibold text-gold-light text-md uppercase tracking-wider mb-1 flex items-center flex-wrap gap-2">
                    <span>GARÇOM BILÍNGUE</span>
                    <span className="text-[11px] text-red-500/80 line-through font-mono">
                      De R$ 97,00
                    </span>
                  </h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Frases específicas para cada etapa do atendimento, cobrindo recepção, sugestão de pratos nacionais, fechamento de conta e atendimento a clientes VIP e eventos internacionais.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 min-w-[24px] bg-gold/10 border border-gold/40 rounded-full flex items-center justify-center text-gold/90 font-bold text-xs mt-1">
                  ✦
                </div>
                <div>
                  <h4 className="font-semibold text-gold-light text-md uppercase tracking-wider mb-1 flex items-center flex-wrap gap-2">
                    <span>BARTENDER BILÍNGUE</span>
                    <span className="text-[11px] text-red-500/80 line-through font-mono">
                      De R$ 37,00
                    </span>
                    <span className="text-[10px] bg-green-cta/15 text-green-cta px-2 py-0.5 rounded-full border border-green-cta/35 font-mono">
                      GRÁTIS
                    </span>
                  </h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Frases e termos rápidos essenciais para baristas e bartenders. Atendimento rápido de pedidos de coquetéis, sugestão de vinhos, cervejas artesanais e drinks no balcão.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 min-w-[24px] bg-gold/10 border border-gold/40 rounded-full flex items-center justify-center text-gold/90 font-bold text-xs mt-1">
                  ✦
                </div>
                <div>
                  <h4 className="font-semibold text-gold-light text-md uppercase tracking-wider mb-1 flex items-center flex-wrap gap-2">
                    <span>DICIONÁRIO DO GARÇOM</span>
                    <span className="text-[11px] text-red-500/80 line-through font-mono">
                      De R$ 27,00
                    </span>
                    <span className="text-[10px] bg-green-cta/15 text-green-cta px-2 py-0.5 rounded-full border border-green-cta/35 font-mono">
                      GRÁTIS
                    </span>
                  </h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Glossário prático inteligente com os termos gastronômicos, talheres, pontos de carne e ingredientes típicos para consultar direto no celular durante o turno.
                  </p>
                </div>
              </div>
            </div>

            {/* Giant price button stack */}
            <div className="lg:col-span-5 bg-navy-deepest/90 border border-gold/30 rounded-2xl p-6 md:p-8 flex flex-col justify-center items-center text-center shadow-[0_15px_40px_rgba(0,0,0,0.5)] relative overflow-hidden">
              {/* Badge promocional */}
              <div className="absolute top-0 right-0 bg-red-600 text-white text-[9px] font-black uppercase tracking-wider px-3 py-1 rounded-bl-md">
                77% OFF
              </div>

              <span className="text-[10px] font-mono text-text-muted/65 tracking-[0.2em] uppercase font-bold">
                VALOR COMPLETO DO KIT
              </span>
              
              {/* Preço de Ancoragem Riscado */}
              <div className="text-sm text-red-500/85 line-through font-bold mt-1">
                R$ 161,00
              </div>

              <span className="text-[10px] text-green-cta uppercase tracking-widest font-black mt-2 bg-green-cta/10 px-3 py-1 rounded-full border border-green-cta/20">
                hoje por apenas
              </span>
              
              <div className="flex items-start justify-center text-gold mt-3 mb-1">
                <span className="text-xl md:text-2xl font-black font-cinzel pt-2 pr-1">R$</span>
                <span className="text-6xl md:text-7xl font-sans font-black tracking-tight leading-none drop-shadow-[0_4px_15px_rgba(201,168,76,0.35)]">
                  29
                </span>
                <span className="text-sm text-text-muted font-sans font-medium self-end pb-2 pl-1">
                  ,90
                </span>
              </div>

              <span className="text-xs font-semibold text-gold-light mt-1 font-sans">
                ou até 7x de R$ 5,25
              </span>

              <div className="w-full h-[1px] bg-gold/10 my-5" />
              
              <ul className="text-xs text-text-muted space-y-2 mb-4">
                <li className="flex items-center gap-1.5 justify-center font-medium">
                  <CheckCircle2 size={13} className="text-green-cta shrink-0" /> Acesso imediato no e-mail
                </li>
                <li className="flex items-center gap-1.5 justify-center font-medium">
                  <CheckCircle2 size={13} className="text-green-cta shrink-0" /> Pagamento único
                </li>
              </ul>
            </div>
          </div>

          {/* Large Checkout CTA Button */}
          <div className="mt-12 text-center">
            <motion.div
              className="inline-block w-full max-w-md"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <a
                id="kit-checkout-cta"
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-green-cta to-green-cta-hover text-white font-bold text-base md:text-lg uppercase tracking-wide rounded-lg shadow-[0_12px_40px_rgba(29,185,84,0.4)] transition-all duration-300"
              >
                <span>🎓 QUERO SER GARÇOM BILÍNGUE</span>
                <ArrowRight size={20} />
              </a>
            </motion.div>
            
            <div className="flex items-start justify-center gap-2 mt-5 max-w-md mx-auto text-center">
              <span className="flex h-2.5 w-2.5 min-w-[10px] relative mt-1 select-none">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
              </span>
              <p className="text-xs md:text-sm text-red-500 font-semibold leading-relaxed">
                Restam apenas 14 kits no valor promocional. No próximo lote, os materiais serão vendidos separadamente no valor integral.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
