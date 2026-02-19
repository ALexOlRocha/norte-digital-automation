import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Check,
  Zap,
  Settings,
  Crown,
  ArrowRight,
  Clock,
  Shield,
  Headphones,
  Target,
} from "lucide-react";

const plans = [
  {
    name: "START",
    subtitle: "Automação Rápida",
    icon: Zap,
    description:
      "Ideal para resolver uma tarefa específica que toma tempo diariamente.",
    price: "R$ 400 – R$ 800",
    delivery: "2–3 dias",
    features: ["1 automação focada", "Entrega em 2–3 dias"],
    examples: [
      "Copiar pedidos e gerar planilha organizada",
      "Atualizar rastreio de pedidos automaticamente",
      "Cadastrar produtos em massa",
      "Exportar dados e organizar relatórios",
    ],
    target:
      "Empresas que querem começar a automatizar e ganhar tempo imediatamente.",
    result: "Economia de horas semanais em tarefas manuais.",
    popular: false,
  },
  {
    name: "PRO",
    subtitle: "Automação de Processo",
    icon: Settings,
    description:
      "Resolvemos um fluxo completo do seu negócio, do início ao fim.",
    price: "R$ 600 – R$ 1.000",
    delivery: "7–10 dias",
    features: ["1 processo automatizado completo", "Entrega em 7–10 dias"],
    examples: [
      "Entrar na Shopee e puxar pedidos",
      "Atualizar informações no Tiny",
      "Gerar planilha organizada",
      "Atualizar controle de estoque",
    ],
    target: "Automatize um sistema de trabalho inteiro, não apenas uma tarefa.",
    result: "Redução de retrabalho e padronização da operação.",
    popular: true,
  },
  {
    name: "ELITE",
    subtitle: "Sistema Personalizado",
    icon: Crown,
    description:
      "Solução completa e estratégica para empresas que querem escalar.",
    price: "A partir de R$ 1.000",
    delivery: "10–20 dias",
    features: ["Integrações múltiplas", "Vários fluxos automatizados"],
    examples: [
      "Sincronização Shopee + Tiny + Mercado Livre",
      "Atualização automática de estoque",
      "Relatório diário automatizado",
      "Notificação automática no WhatsApp",
    ],
    target: "Crie uma estrutura digital inteligente para sua operação.",
    result: "Aumento de produtividade e escalabilidade do negócio.",
    popular: false,
  },
];

const steps = [
  { icon: Target, text: "Analisamos seu processo atual (gratuito)" },
  { icon: Settings, text: "Identificamos pontos de automação" },
  { icon: Zap, text: "Desenvolvemos a solução sob medida" },
  { icon: Shield, text: "Entregamos, testamos e ajustamos" },
];

const differentials = [
  { icon: Settings, text: "Desenvolvimento personalizado" },
  { icon: Clock, text: "Foco em ganho real de tempo" },
  { icon: Zap, text: "Implementação rápida" },
  { icon: Headphones, text: "Suporte pós-entrega" },
];

const PricingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="py-28 relative section-texture" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <p className="text-primary font-display font-semibold text-sm tracking-widest uppercase mb-3">
            Planos & Pacotes
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
            Soluções de Automação para{" "}
            <span className="text-primary">Negócios Digitais</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Automatize tarefas repetitivas, reduza erros operacionais e
            economize horas de trabalho toda semana.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-muted-foreground text-sm text-center max-w-xl mx-auto mb-16"
        >
          Desenvolvemos automações sob medida para e-commerces, marketplaces e
          empresas que querem ganhar eficiência sem aumentar equipe.
        </motion.p>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i + 0.3, duration: 0.5 }}
              className={`relative group flex flex-col glass-card rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                plan.popular
                  ? "border-primary/40 hover:border-primary/60 shadow-[0_0_40px_hsl(var(--primary)/0.12)]"
                  : "border-primary/10 hover:border-primary/30"
              } hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.18)]`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-display font-bold px-5 py-1.5 rounded-full tracking-wider uppercase">
                  Mais Popular
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${plan.popular ? "bg-primary/20" : "bg-primary/10"}`}
                  >
                    <plan.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-xs text-primary tracking-widest uppercase">
                      Plano {plan.name}
                    </p>
                    <p className="font-display font-semibold text-foreground text-sm">
                      {plan.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-border/50">
                <p className="font-display font-bold text-2xl text-foreground">
                  {plan.price}
                </p>
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Entrega em {plan.delivery}
                </p>
              </div>

              {/* Features */}
              <div className="mb-6 space-y-2.5">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-foreground/90 text-sm">{f}</span>
                  </div>
                ))}
              </div>

              {/* Examples */}
              <div className="mb-6 flex-1">
                <p className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3">
                  Exemplos
                </p>
                <ul className="space-y-2">
                  {plan.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-primary/60 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground text-xs leading-relaxed">
                        {ex}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Result */}
              <div className="mb-6 p-3 rounded-xl bg-primary/5 border border-primary/10">
                <p className="text-xs text-foreground/80">
                  <span className="text-primary font-semibold">Resultado:</span>{" "}
                  {plan.result}
                </p>
              </div>

              {/* CTA */}
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className={`w-full py-3.5 rounded-2xl font-display font-bold text-sm transition-all duration-300 ${
                  plan.popular
                    ? "bg-primary text-primary-foreground btn-glow hover:scale-[1.02]"
                    : "border border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/50"
                }`}
              >
                Solicitar Orçamento
              </button>
            </motion.div>
          ))}
        </div>
        {/* How it works + Differentials */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto relative">
          {/* Glow Background */}
          <div className="absolute inset-0 blur-3xl opacity-20 bg-gradient-to-r from-primary/30 via-transparent to-primary/30 pointer-events-none" />

          {/* ================= HOW IT WORKS ================= */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="relative group backdrop-blur-xl bg-gradient-to-b from-background/60 to-background/30 border border-white/10 rounded-3xl p-10 overflow-hidden hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_80px_-20px_hsl(var(--primary)/0.25)]"
          >
            {/* Header */}
            <div className="mb-8">
              <h3 className="font-display font-bold text-2xl text-foreground mb-2">
                Como funciona
              </h3>
              <div className="w-16 h-[3px] bg-gradient-to-r from-primary to-primary-glow rounded-full" />
            </div>

            {/* Steps */}
            <div className="space-y-6">
              {steps.map((s, i) => (
                <div key={i} className="flex gap-5 items-start group/item">
                  {/* Number */}
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover/item:bg-primary/20 transition-all duration-300">
                      <span className="text-primary font-bold text-sm">
                        {i + 1}
                      </span>
                    </div>

                    {/* Vertical line */}
                    {i !== steps.length - 1 && (
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[2px] h-8 bg-gradient-to-b from-primary/30 to-transparent" />
                    )}
                  </div>

                  <p className="text-foreground/80 text-sm leading-relaxed">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ================= DIFFERENTIALS ================= */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="relative group backdrop-blur-xl bg-gradient-to-b from-background/60 to-background/30 border border-white/10 rounded-3xl p-10 overflow-hidden hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_80px_-20px_hsl(var(--primary)/0.25)]"
          >
            {/* Header */}
            <div className="mb-8">
              <h3 className="font-display font-bold text-2xl text-foreground mb-2">
                Por que escolher a gente
              </h3>
              <div className="w-16 h-[3px] bg-gradient-to-r from-primary to-primary-glow rounded-full" />
            </div>

            {/* Items */}
            <div className="space-y-6">
              {differentials.map((d, i) => (
                <div key={i} className="flex gap-5 items-start group/item">
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover/item:bg-primary/20 transition-all duration-300">
                    <d.icon className="w-5 h-5 text-primary" />
                  </div>

                  <p className="text-foreground/80 text-sm leading-relaxed">
                    {d.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
