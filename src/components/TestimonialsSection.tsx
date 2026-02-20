import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote, BadgeCheck } from "lucide-react";

const testimonials = [
  {
    name: "Kevin Costa",
    company: "MK Pulis Distribuidora",
    role: "Administrador na MK Distribuidora",
    text: "Depois das automações o processo de adicionar descontos e trocar preços nas notas fiscais no Tiny ficou 100% automático. O tempo gasto nessa tarefa caiu de horas para minutos.",
    stars: 5,
    avatar: "https://i.pravatar.cc/150?img=12",
    platform: "Tiny ERP",
    extension: "Integração ERP + Automação de Processos",
  },
  {
    name: "Claudia ",
    company: "Abilico",
    role: "Assistente de ecommerce",
    text: "Antes o nosso tempo de atendimento estava em 38% hoje com o chatbot integrado na Shopee estamos com 97% na taxa de atendimento automático, o que nos permite focar em outras áreas do negócio.",
    stars: 5,
    avatar: "https://i.pravatar.cc/150?img=32",
    platform: "Shopee",
    extension: "Chatbot de Atendimento",
  },
  {
    name: "Ana Paula de Oliveira",
    company: "Pedroni",
    role: "Vendedora ",
    text: "A integração WhatsApp + a automação de envio em massa de mensagens aumentou as vendas fora o tempo que eu perdia fazem esse processo manual.",
    stars: 5,
    avatar: "https://i.pravatar.cc/150?img=5",
    platform: "WhatsApp",
    extension: "Envio em Massa de Mensagens",
  },
];

const StarRating = ({ count }: { count: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
    ))}
  </div>
);

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="testimonials"
      className="py-32 relative section-texture"
      ref={ref}
    >
      <div className="container mx-auto px-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
            Prova Social
          </p>
          <h2 className="font-display font-bold text-4xl md:text-6xl mb-6">
            Empresas que já{" "}
            <span className="bg-gradient-to-r from-primary to-primary-glow text-transparent bg-clip-text">
              automatizaram
            </span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Resultados reais de operações que deixaram o manual para trás.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i }}
              className="relative group bg-background/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_20px_80px_-20px_hsl(var(--primary)/0.25)]"
            >
              {/* PLATFORM BADGE */}
              <div className="absolute top-6 right-6 text-xs bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                {t.platform}
              </div>

              {/* QUOTE ICON */}
              <Quote className="w-8 h-8 text-primary/20 mb-6" />

              {/* TEXT */}
              <p className="text-foreground/90 leading-relaxed mb-8 font-medium">
                "{t.text}"
              </p>

              {/* EXTENSION BADGE */}
              <div className="flex items-center gap-2 mb-6">
                <BadgeCheck className="w-4 h-4 text-primary" />
                <span className="text-xs text-primary font-semibold">
                  {t.extension}
                </span>
              </div>

              {/* USER INFO */}
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-primary/30"
                />

                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-primary font-semibold">
                    {t.company}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>

              {/* STARS */}
              <div className="mt-6">
                <StarRating count={t.stars} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-20"
        >
          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-primary text-primary-foreground px-10 p-2  md:py-5 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_hsl(var(--primary)/0.5)]"
          >
            Quero automatizar minha operação
          </button>
        </motion.div>
      </div>
    </section>
  );
}
