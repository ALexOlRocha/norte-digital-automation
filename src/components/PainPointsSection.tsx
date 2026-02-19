import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import {
  RefreshCw,
  Copy,
  DollarSign,
  MessageSquare,
  Table,
} from "lucide-react";

const phrases = [
  "Você ainda opera assim?",
  "Tarefas repetitivas.",
  "Cadastro manual.",
  "Orçamentos feitos um por um.",
  "Sistemas desconectados.",
  "Erros constantes.",
  "Tempo perdido.",
  "Chega.",
  "Automatize processos.",
  "Integre sistemas.",
  "Reduza erros.",
  "Economize horas por semana.",
  "Transforme sua operação em uma máquina eficiente.",
];

const pains = [
  { icon: RefreshCw, text: "Faz tarefas repetitivas todos os dias" },
  { icon: Copy, text: "Copia descrições manualmente entre plataformas" },
  { icon: DollarSign, text: "Atualiza preços um por um" },
  { icon: MessageSquare, text: "Responde mensagens sem parar" },
  { icon: Table, text: "Controla tudo em planilhas gigantes" },
];

export default function AutomationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const cardsInView = useInView(cardsRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-32 relative overflow-hidden section-texture"
    >
      <div className="container mx-auto px-6 relative z-10">
        {/* ===== FRASES CINEMATOGRÁFICAS ===== */}
        <div className="space-y-24 mb-32">
          {phrases.map((phrase, index) => {
            const isEven = index % 2 === 0;
            const isNegative = index <= 6;

            return (
              <PhraseItem
                key={index}
                phrase={phrase}
                index={index}
                isEven={isEven}
                isNegative={isNegative}
              />
            );
          })}
        </div>

        {/* ===== CARDS DE DOR ===== */}
        <div ref={cardsRef}>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={cardsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-3xl md:text-5xl text-center mb-6"
          >
            Você ainda faz isso{" "}
            <span className="text-primary">manualmente</span>?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={cardsInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-center text-lg mb-16 max-w-xl mx-auto"
          >
            Se você se identificou, está perdendo tempo e dinheiro.
          </motion.p>

          <div className="grid md:grid-cols-5 gap-4 mb-16">
            {pains.map((pain, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={cardsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="glass-card p-6 text-center group hover:glow-border transition-all duration-300"
              >
                <pain.icon className="w-8 h-8 text-destructive mx-auto mb-3 group-hover:text-primary transition-colors" />
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {pain.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* ===== CTA FINAL ===== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={cardsInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-center"
          >
            <div className="inline-block glass-card glow-border p-8 md:p-12">
              <h3 className="font-display font-bold text-2xl md:text-4xl text-primary text-glow mb-3">
                Automatize isso hoje mesmo
              </h3>
              <p className="text-muted-foreground text-lg">
                Sem código. Sem complicação. Sob demanda.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PhraseItem({ phrase, index, isEven, isNegative }) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    isEven ? [-120, 0, 120] : [120, 0, -120],
  );

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const words = phrase.split(" ");
  const firstWord = words[0];
  const rest = words.slice(1).join(" ");

  return (
    <motion.div
      ref={ref}
      style={{ x, opacity }}
      className={`flex ${isEven ? "justify-start" : "justify-end"}`}
    >
      <h3 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold max-w-4xl">
        <span
          className={
            isNegative
              ? "bg-gradient-to-r from-red-500 to-red-700 text-transparent bg-clip-text"
              : "bg-gradient-to-r from-primary to-primary-glow text-transparent bg-clip-text"
          }
        >
          {firstWord}
        </span>{" "}
        {rest}
      </h3>
    </motion.div>
  );
}
