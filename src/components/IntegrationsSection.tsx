import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingCart, MessageCircle, Mail, FileSpreadsheet, Globe, Package, ArrowRight, Zap, Settings, BarChart3 } from "lucide-react";

const platforms = [
  { icon: ShoppingCart, label: "Mercado Livre", desc: "Marketplace" },
  { icon: Package, label: "Shopee", desc: "E-commerce" },
  { icon: MessageCircle, label: "WhatsApp", desc: "Mensageria" },
];

const outputs = [
  { icon: Mail, label: "Email Automático", desc: "Notificações" },
  { icon: FileSpreadsheet, label: "Planilhas", desc: "Relatórios" },
  { icon: Globe, label: "Sistemas Web", desc: "APIs & Webhooks" },
];

const coreFeatures = [
  { icon: Zap, label: "Automação", desc: "Fluxos inteligentes" },
  { icon: Settings, label: "Configuração", desc: "Setup personalizado" },
  { icon: BarChart3, label: "Monitoramento", desc: "Acompanhamento" },
];

const IntegrationsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const cardVariant = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, delay },
  });

  return (
    <section id="integrations" className="py-24 relative particle-bg overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex justify-center mb-4"
        >
          <span className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground border border-border rounded-full px-4 py-1.5">
            Funcionalidades
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-4"
        >
          Tudo <span className="text-primary">conectado</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-center text-lg mb-6 max-w-2xl mx-auto"
        >
          Integramos suas plataformas em um fluxo automatizado e inteligente.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-16"
        >
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 border border-border rounded-full px-6 py-3 text-sm font-display font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            Solicitar Orçamento <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Diagram - Desktop */}
        <div className="hidden lg:grid grid-cols-[1fr_auto_1.2fr_auto_1fr] items-start gap-6">
          {/* Left column - Plataformas */}
          <div className="space-y-4">
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-4">Suas Plataformas</p>
            {platforms.map((item, i) => (
              <motion.div
                key={item.label}
                {...cardVariant(0.4 + i * 0.1)}
                className="glass-card p-4 flex items-center gap-4 hover:glow-border transition-all duration-300 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Arrow left */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="flex flex-col items-center justify-center h-full pt-10"
          >
            <svg width="60" height="200" className="text-primary/40">
              <line x1="0" y1="40" x2="40" y2="100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="0" y1="100" x2="40" y2="100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="0" y1="160" x2="40" y2="100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
              <polygon points="40,95 40,105 55,100" fill="currentColor" />
            </svg>
          </motion.div>

          {/* Center - Gateway */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="glass-card border-primary/30 p-6 glow-border"
          >
            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 rounded-2xl bg-primary/15 border-2 border-primary/40 flex items-center justify-center animate-pulse-glow">
                <Zap className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h3 className="font-display font-bold text-lg text-primary text-center mb-1">Automação Digital</h3>
            <p className="text-xs text-muted-foreground text-center mb-6">Motor de automação inteligente</p>

            <div className="grid grid-cols-3 gap-3">
              {coreFeatures.map((f) => (
                <div key={f.label} className="bg-secondary/50 border border-border rounded-lg p-3 text-center">
                  <f.icon className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                  <p className="text-[10px] font-display font-semibold text-foreground">{f.label}</p>
                  <p className="text-[9px] text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Arrow right */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="flex flex-col items-center justify-center h-full pt-10"
          >
            <svg width="60" height="200" className="text-primary/40">
              <line x1="15" y1="100" x2="60" y2="40" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="15" y1="100" x2="60" y2="100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="15" y1="100" x2="60" y2="160" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
              <polygon points="5,95 5,105 20,100" fill="currentColor" transform="rotate(180, 12.5, 100)" />
            </svg>
          </motion.div>

          {/* Right column - Saídas */}
          <div className="space-y-4">
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-4">Saídas Automatizadas</p>
            {outputs.map((item, i) => (
              <motion.div
                key={item.label}
                {...cardVariant(0.6 + i * 0.1)}
                className="glass-card p-4 flex items-center gap-4 hover:glow-border transition-all duration-300 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile layout */}
        <div className="grid grid-cols-2 gap-4 lg:hidden">
          {[...platforms, ...outputs].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="glass-card p-4 flex flex-col items-center text-center"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-2">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-display font-semibold text-foreground">{item.label}</span>
              <span className="text-[10px] text-muted-foreground">{item.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
