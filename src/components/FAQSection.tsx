import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { FAQItem } from "../types";

interface FAQSectionProps {
  items: FAQItem[];
}

export default function FAQSection({ items }: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div id="faq-list-container" className="max-w-2xl mx-auto space-y-4">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        return (
          <div
            id={`faq-item-row-${item.id}`}
            key={item.id}
            className="border-b border-gold/15 last:border-b-0 overflow-hidden"
          >
            <button
              id={`faq-btn-${item.id}`}
              onClick={() => toggleItem(item.id)}
              className="w-full flex justify-between items-center py-5 text-left text-white-soft hover:text-gold-light focus:outline-none group transition-colors duration-200"
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-[0.98rem] md:text-md pr-4 leading-snug">
                {item.question}
              </span>
              <div 
                id={`faq-icon-holder-${item.id}`}
                className={`w-7 h-7 min-w-[28px] border border-gold/30 rounded-full flex items-center justify-center text-gold group-hover:scale-105 transition-all duration-300 ${
                  isOpen ? "bg-gold/10 border-gold" : "bg-transparent"
                }`}
              >
                {isOpen ? <Minus size={14} /> : <Plus size={14} />}
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-answer-container-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="pb-5 text-sm md:text-[0.93rem] text-text-muted leading-relaxed font-sans">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
