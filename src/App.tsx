/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Star, 
  ShieldAlert, 
  AlertCircle,
  XCircle, 
  Check, 
  Award, 
  Shield, 
  Lock, 
  Sparkles, 
  Bookmark, 
  ChevronRight 
} from "lucide-react";

import { 
  painCards, 
  benefits, 
  discoveries, 
  testimonials, 
  modules, 
  bonuses, 
  faqItems 
} from "./data";

import HeroSection from "./components/HeroSection";
import BonusSection from "./components/BonusSection";
import PriceSection from "./components/PriceSection";
import ProductBookMockup from "./components/ProductBookMockup";
import IconRenderer from "./components/IconRenderer";
import FAQSection from "./components/FAQSection";
import TestimonialCarousel from "./components/TestimonialCarousel";

export default function App() {
  const CHECKOUT_URL = "https://pay.wiapy.com/CnJ2nK4Id0I";

  return (
    <div id="landing-page-root" className="min-h-screen w-full overflow-x-hidden bg-navy-deepest text-white selection:bg-gold/35 selection:text-white">
      
      {/* 1. HERO SECTION */}
      <HeroSection checkoutUrl={CHECKOUT_URL} />

      {/* 2. PAIN SECTION ("Dor") */}
      <section id="dor" className="py-20 md:py-28 px-4 bg-gradient-to-b from-navy-deepest to-navy-deep relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        
        <div className="container max-w-4xl mx-auto">
          <p className="text-center text-xs md:text-sm font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            Você já viveu isso?
          </p>
          
          <motion.h2 
            id="pain-headline-txt"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-3xl md:text-5xl font-bold text-center leading-tight max-w-3xl mx-auto mb-16"
          >
            Você vê o turista chegando e já bate aquela <span className="text-gold italic">insegurança...</span>
          </motion.h2>

          <div id="pain-cards-grid" className="grid sm:grid-cols-3 gap-6">
            {painCards.map((card, idx) => (
              <motion.div
                id={`pain-card-${card.id}`}
                key={card.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-navy-mid/45 border border-gold/15 hover:border-gold/35 rounded-2xl p-6 md:p-8 backdrop-blur-md transition-all duration-300 hover:translate-y-[-5px] hover:shadow-[0_8px_30px_rgba(201,168,76,0.05)] flex flex-col items-center text-center"
              >
                <div id={`pain-icon-wrapper-${card.id}`} className="text-4xl mb-4 select-none filter drop-shadow">
                  {card.icon}
                </div>
                <h4 className="font-playfair text-lg text-gold-light font-bold mb-3">
                  {card.title}
                </h4>
                <p className="text-sm text-text-muted leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p 
            id="pain-footer-desc"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center text-text-muted text-lg mt-16 max-w-2xl mx-auto leading-relaxed border-t border-gold/10 pt-8"
          >
            Não porque trabalham melhor, mas porque aprenderam as frases e scripts de alto impacto que realmente são usadas no atendimento internacional de alto padrão.
          </motion.p>
        </div>
      </section>

      {/* 3. GRAMMAR SECTION ("Não Precisa de Gramática") */}
      <section id="gramatica" className="py-20 md:py-28 px-4 bg-navy-deep relative">
        <div className="container max-w-5xl mx-auto">
          <p className="text-center text-xs md:text-sm font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            A solução definitiva
          </p>
          
          <motion.h2 
            id="grammar-headline-txt"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-3xl md:text-5xl font-black text-center leading-tight mb-6"
          >
            Você <span className="text-gold">não precisa</span> estudar<br />gramática complicada por anos
          </motion.h2>

          <motion.p 
            id="grammar-subheader-txt"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center text-text-muted text-sm md:text-base max-w-2xl mx-auto mb-16 leading-relaxed"
          >
            Cursos tradicionais exigem tempo e dinheiro para focar em verbos e regras chatas que nunca serão usadas no restaurante. Você não precisa dominar o idioma inteiro — apenas o que importa no seu serviço.
          </motion.p>

          <div id="benefits-bento" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <motion.div
                id={`benefit-card-${benefit.id}`}
                key={benefit.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-gradient-to-br from-navy-mid/95 to-navy-light/40 border border-gold/15 rounded-2xl p-6 md:p-8 hover:border-gold/40 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(201,168,76,0.05)] overflow-hidden"
              >
                {/* Visual left bar highlight */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="bg-gold/10 border border-gold/30 rounded-xl w-12 h-12 flex items-center justify-center text-gold mb-5 group-hover:scale-105 transition-transform duration-300">
                  <IconRenderer name={benefit.iconName} id={benefit.id} size={22} />
                </div>

                <h4 className="text-gold-light font-bold text-md mb-2 font-sans tracking-wide">
                  {benefit.title}
                </h4>
                
                <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUCT PRESENTATION */}
      <section id="produto" className="py-20 md:py-28 px-4 bg-gradient-to-b from-navy-deep to-navy-mid relative overflow-hidden">
        {/* Glow ball */}
        <div className="absolute right-[-200px] top-[-200px] w-[500px] h-[500px] rounded-full bg-navy-accent/25 blur-3xl pointer-events-none" />

        <div className="container max-w-5xl mx-auto position-relative z-10">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            {/* Left column: Realistic 3D Cover */}
            <div id="product-cover-left" className="md:col-span-5 flex justify-center">
              <ProductBookMockup
                title="GARÇOM BILÍNGUE"
                subtitle="Manual de Inglês Gastronômico para Atendimento"
                badgeText="Guia de Alto Padrão"
                imageUrl="https://i.imgur.com/EQHUcz9.png"
              />
            </div>

            {/* Right column: Content copy */}
            <div id="product-details-right" className="md:col-span-7 space-y-6">
              <span className="inline-block bg-gold/10 border border-gold/30 text-gold text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest font-sans">
                Método exclusivo
              </span>
              
              <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-black text-gold leading-tight drop-shadow">
                GARÇOM
                <br />
                BILÍNGUE
              </h2>
              
              <p className="text-xs uppercase tracking-[0.2em] text-text-muted font-semibold">
                Manual de Inglês Gastronômico para Atendimento em Restaurante
              </p>

              <p className="text-sm md:text-base text-white-soft leading-relaxed font-sans">
                Um método direto, prático e 100% focado nas situações reais, diálogos e necessidades que garçons profissionais encontram todos os dias no atendimento internacional de prestígio.
              </p>

              <ul id="not-list" className="space-y-3 py-2">
                <li className="flex items-center gap-3 text-red-500 font-medium text-sm md:text-base">
                  <XCircle size={18} className="text-red-500 min-w-[18px]" />
                  <span>Sem enrolação pedagógica tediosa.</span>
                </li>
                <li className="flex items-center gap-3 text-red-500 font-medium text-sm md:text-base">
                  <XCircle size={18} className="text-red-500 min-w-[18px]" />
                  <span>Sem gramáticas complexas de cursinho.</span>
                </li>
                <li className="flex items-center gap-3 text-red-500 font-medium text-sm md:text-base">
                  <XCircle size={18} className="text-red-500 min-w-[18px]" />
                  <span>Sem precisar gastar rios de dinheiro e anos estudando.</span>
                </li>
              </ul>

              <p className="text-sm md:text-base text-white-soft leading-relaxed font-sans pb-4">
                Imagine atender qualquer turista sem travar, demonstrar absoluto profissionalismo ao sugerir e descrever pratos e bebidas brasileiras com sofisticação, e vê-lo sair extremamente grato, deixando gorjetas memoráveis.
              </p>

              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block w-full sm:w-auto"
              >
                <a
                  id="product-cta"
                  href="#preco"
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.getElementById("preco");
                    if (target) {
                      target.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="w-full sm:w-auto text-center inline-block px-8 py-4 bg-gradient-to-r from-green-cta to-green-cta-hover text-white font-bold text-sm uppercase tracking-wider rounded-md shadow-lg cursor-pointer"
                >
                  QUERO COMEÇAR AGORA
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DISCOVERIES SECTION ("Descobertas") */}
      <section id="descobertas" className="py-20 md:py-28 px-4 bg-navy-deepest relative">
        <div className="container max-w-5xl mx-auto">
          <p className="text-center text-xs md:text-sm font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            O que você vai dominar
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-black text-center text-white mb-16 leading-tight">
            Descubra o inglês que <span className="text-gold">realmente gera resultados</span> no restaurante
          </h2>

          <div id="discoveries-grid" className="grid sm:grid-cols-2 gap-5">
            {discoveries.map((item, index) => (
              <motion.div
                id={`discovery-item-${item.id}`}
                key={item.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -15 : 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="flex items-start gap-4 bg-navy-mid/30 border border-gold/10 hover:border-gold/25 rounded-xl p-5 hover:bg-navy-mid/50 transition-all duration-300"
              >
                <div className="w-5 h-5 min-w-[20px] bg-green-cta/15 border border-green-cta/40 rounded-full flex items-center justify-center text-green-cta mt-1">
                  <Check size={11} strokeWidth={3} />
                </div>
                <p className="text-sm md:text-[0.95rem] text-white-soft/90 leading-relaxed font-sans">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION ("Depoimentos") */}
      <section id="depoimentos" className="py-20 md:py-28 px-4 bg-gradient-to-b from-navy-deepest to-navy-deep relative">
        <div className="container max-w-5xl mx-auto relative z-10">
          
          {/* Big Trust counter banner */}
          <motion.div
            id="trust-counter-container"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-navy-mid via-navy-light to-navy-mid border border-gold/25 rounded-2xl p-8 md:p-12 text-center shadow-[0_15px_40px_rgba(5,13,26,0.5)] mb-20"
          >
            <span className="font-cinzel text-5xl md:text-7xl font-black text-gold block leading-none drop-shadow mb-3">
              +1500
            </span>
            <p className="text-white-soft text-md md:text-lg font-bold uppercase tracking-wider font-sans">
              Garçons que já destravaram o inglês no atendimento
            </p>
          </motion.div>

          {/* Sparkles divider */}
          <div className="flex items-center gap-4 max-w-xs mx-auto mb-16">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-gold" />
            <Sparkles size={16} className="text-gold" />
            <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-gold" />
          </div>

          {/* Testimonies grid replaced with dynamic auto-advancing carousel */}
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* 7. MODULES SECTION ("Módulos") */}
      <section id="modulos" className="py-20 md:py-28 px-4 bg-navy-mid relative">
        <div className="absolute inset-0 bg-radial from-navy-deepest/50 via-transparent to-transparent pointer-events-none" />
        
        <div className="container max-w-5xl mx-auto position-relative z-10">
          <p className="text-center text-xs md:text-sm font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            O que você recebe
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-black text-center text-white mb-4 leading-tight">
            Ao entrar hoje, você recebe <span className="text-gold">6 módulos completos</span>
          </h2>
          <p className="text-center text-text-muted text-sm md:text-base max-w-xl mx-auto mb-16 leading-relaxed">
            Conteúdo cirúrgico e estruturado para você estudar rapidamente e aplicar desde o seu primeiro atendimento internacional.
          </p>

          <div id="modules-grid" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod, index) => (
              <motion.div
                id={`module-card-${mod.id}`}
                key={mod.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative bg-gradient-to-br from-navy-deepest/90 to-navy-mid/60 border border-gold/15 rounded-xl p-6 md:p-8 flex flex-col justify-between hover:border-gold/30 hover:scale-[1.02] transition-all duration-300 overflow-hidden"
              >
                <div>
                  <span className="font-cinzel text-[10px] tracking-[0.2em] text-gold-dim group-hover:text-gold transition-colors duration-300 block mb-3 uppercase">
                    {mod.numLabel}
                  </span>
                  <h3 className="font-playfair text-gold-light font-bold text-lg mb-3">
                    {mod.title}
                  </h3>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed font-sans">
                    {mod.description}
                  </p>
                </div>

                {/* Hover Accent bar at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-gold via-gold-light to-transparent transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BONUS EXPANSION */}
      <BonusSection bonuses={bonuses} />

      {/* 9. KIT & PRICE BLOCK */}
      <PriceSection checkoutUrl={CHECKOUT_URL} />

      {/* 10. GUARANTEE BLOCK */}
      <section id="garantia" className="py-16 md:py-24 px-4 bg-gradient-to-b from-navy-deepest to-navy-deep relative">
        <div className="container max-w-4xl mx-auto">
          <motion.div
            id="garantia-card"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid sm:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center bg-navy-mid/40 border border-gold/25 rounded-2xl p-8 md:p-12 shadow-xl"
          >
            {/* Guarantee Seal Stamp */}
            <div className="flex justify-center">
              <div className="w-[140px] h-[140px] rounded-full bg-gradient-to-br from-navy-mid to-navy-light border-[3px] border-gold flex flex-col items-center justify-center text-center shadow-[0_0_35px_rgba(201,168,76,0.15)] select-none">
                <span className="font-cinzel text-4xl md:text-5xl font-black text-gold leading-none">
                  15
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-gold-dim">
                  dias
                </span>
                <span className="font-cinzel text-[10px] font-bold text-gold-bright tracking-wider mt-1 border-t border-gold/20 pt-1">
                  GARANTIA
                </span>
              </div>
            </div>

            {/* Guarantee copy text */}
            <div className="space-y-3">
              <h3 className="font-playfair text-gold text-2xl font-bold tracking-wide">
                Você tem 15 dias de Garantia Total
              </h3>
              <p className="text-sm md:text-base text-white-soft leading-relaxed font-sans">
                Você tem 15 dias completos para acessar o material digital, testar as frases e scripts de atendimento rápidos diretamente no seu restaurante e tirar as conclusões. Se não perceber aumento na confiança com turistas, simplesmente peça seu reembolso.
              </p>
              <p className="text-xs md:text-sm text-gold/80 italic font-mono">
                O risco é absolutamente todo nosso.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 11. FAQ ACCORDION SECTION */}
      <section id="faq" className="py-20 md:py-28 px-4 bg-navy-deepest relative">
        <div className="container max-w-4xl mx-auto">
          <p className="text-center text-xs md:text-sm font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            Dúvidas comuns?
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-black text-center text-white mb-16 leading-tight">
            Perguntas <span className="text-gold">Frequentes</span>
          </h2>
          
          <FAQSection items={faqItems} />
        </div>
      </section>

      {/* 12. FINAL CALL TO ACTION (CTA) */}
      <section id="final-cta" className="py-24 px-4 bg-gradient-to-b from-navy-deepest to-navy-mid text-center relative overflow-hidden">
        {/* visual glowing backdrop */}
        <div className="absolute inset-0 bg-radial from-navy-accent/30 via-transparent to-transparent pointer-events-none" />

        <div className="container max-w-4xl mx-auto position-relative z-10 flex flex-col items-center">
          {/* Sparkle divider */}
          <div className="flex items-center gap-4 w-40 mx-auto mb-12">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-gold" />
            <Sparkles size={16} className="text-gold" />
            <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-gold" />
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight max-w-2xl mb-6">
            Pronto para <span className="text-gold italic">atender turistas</span> com total confiança?
          </h2>
          
          <p className="text-sm md:text-base text-text-muted max-w-xl mb-12 leading-relaxed">
            Junte-se a mais de 1500 garçons competentes que já revolucionaram o atendimento bilíngue internacional e viram seus elogios e gorjetas multiplicarem.
          </p>

          {/* Golden CTA Button */}
          <motion.div
            className="w-full sm:w-auto"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <a
              id="final-checkout-btn"
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-12 py-5 bg-gradient-to-r from-green-cta to-green-cta-hover text-white font-bold text-base uppercase tracking-wider rounded-lg shadow-2xl"
            >
              <span>🍽️ QUERO ATENDER EM INGLÊS</span>
              <ChevronRight size={18} />
            </a>
          </motion.div>

          <p className="text-[10px] md:text-xs text-text-muted uppercase tracking-[0.15em] font-medium mt-6 flex flex-wrap justify-center items-center gap-3">
            <span>🔒 COMPRA CRIPTOGRAFADA SEGURA</span>
            <span className="hidden sm:inline text-gold/30">•</span>
            <span>✅ LIBERAÇÃO IMEDIATA</span>
            <span className="hidden sm:inline text-gold/30">•</span>
            <span>💰 GARANTIA TOTAL DE 15 DIAS</span>
          </p>
        </div>
      </section>

      {/* 13. GLOBAL ACCORDION FOOTER */}
      <footer className="bg-navy-deepest border-t border-gold/10 py-12 px-6 text-center text-text-muted text-xs">
        <div className="container max-w-4xl mx-auto space-y-4">
          <p className="text-text-muted/65 leading-relaxed">
            © 2026 Garçom Bilíngue. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
