import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Send,
  Building2,
  User,
  Mail,
  Phone,
  FileText,
  Link2,
  DollarSign,
  CalendarClock,
  CheckCircle2,
  Zap,
  Bot,
  Workflow,
  Sparkles,
} from "lucide-react";

const quizQuestions = [
  {
    icon: Workflow,
    question: "Você copia dados entre plataformas todo dia?",
    options: ["Nunca", "Às vezes", "Todo santo dia"],
  },
  {
    icon: Bot,
    question: "Você transfere informações de um sistema pro outro manualmente?",
    options: ["Raramente", "Algumas vezes por semana", "Sempre"],
  },
  {
    icon: Zap,
    question: "Você faz tarefas repetitivas que poderiam ser automáticas?",
    options: ["Quase nunca", "Algumas tarefas", "Muitas tarefas"],
  },
];

const QuizFormSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [phase, setPhase] = useState<"quiz" | "form">("quiz");
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [formStep, setFormStep] = useState(0);
  const [formData, setFormData] = useState({
    empresa: "",
    responsavel: "",
    email: "",
    whatsapp: "",
    processo: "",
    passos: "",
    plataformas: "",
    links: "",
    acesso: "Não",
    orcamento: "",
    prazo: "",
  });

  const answerQuiz = (answer: string) => {
    const newAnswers = [...quizAnswers, answer];
    setQuizAnswers(newAnswers);
    if (quizStep < quizQuestions.length - 1) setQuizStep(quizStep + 1);
    else setPhase("form");
  };

  const handleSubmit = () => {
    const msg = encodeURIComponent(
      `*Novo Orçamento - Automação Sob Demanda*\n\nEmpresa: ${formData.empresa}\nResponsável: ${formData.responsavel}\nEmail: ${formData.email}\nWhatsApp: ${formData.whatsapp}\n\nProcesso: ${formData.processo}\nPassos: ${formData.passos}\nPlataformas: ${formData.plataformas}\nLinks: ${formData.links}\nAcesso: ${formData.acesso}\n\nOrçamento: ${formData.orcamento}\nPrazo: ${formData.prazo}`,
    );
    window.open(`https://wa.me/5511999825835?text=${msg}`, "_blank");
  };

  const updateField = (key: string, value: string) =>
    setFormData((p) => ({ ...p, [key]: value }));

  const stepLabels = ["Empresa", "Processo", "Orçamento"];
  const stepIcons = [Building2, FileText, DollarSign];

  const inputClass =
    "w-full bg-background/60 border border-border/60 rounded-xl px-5 py-3.5 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-all text-sm";
  const labelClass =
    "text-xs font-display font-semibold text-muted-foreground flex items-center gap-1.5 mb-1.5";

  const formSteps = [
    // Step 1: Empresa
    <div key="s1" className="space-y-6">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>
            <Building2 className="w-3.5 h-3.5" /> Empresa
          </label>
          <input
            className={inputClass}
            placeholder="Nome da empresa"
            value={formData.empresa}
            onChange={(e) => updateField("empresa", e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass}>
            <User className="w-3.5 h-3.5" /> Responsável
          </label>
          <input
            className={inputClass}
            placeholder="Seu nome"
            value={formData.responsavel}
            onChange={(e) => updateField("responsavel", e.target.value)}
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>
            <Mail className="w-3.5 h-3.5" /> Email
          </label>
          <input
            className={inputClass}
            placeholder="email@empresa.com"
            type="email"
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass}>
            <Phone className="w-3.5 h-3.5" /> WhatsApp
          </label>
          <input
            className={inputClass}
            placeholder="(00) 00000-0000"
            value={formData.whatsapp}
            onChange={(e) => updateField("whatsapp", e.target.value)}
          />
        </div>
      </div>
    </div>,
    // Step 2: Processo
    <div key="s2" className="space-y-6">
      <div>
        <label className={labelClass}>
          <FileText className="w-3.5 h-3.5" /> O que você faz manualmente hoje?
        </label>
        <textarea
          className={`${inputClass} min-h-[100px] resize-none`}
          placeholder="Descreva o processo que você quer automatizar..."
          value={formData.processo}
          onChange={(e) => updateField("processo", e.target.value)}
        />
      </div>
      <div>
        <label className={labelClass}>
          Passo a passo do que precisa ser automático
        </label>
        <textarea
          className={`${inputClass} min-h-[100px] resize-none`}
          placeholder="Ex: 1. Receber pedido no WhatsApp → 2. Cadastrar no sistema → 3. Enviar confirmação..."
          value={formData.passos}
          onChange={(e) => updateField("passos", e.target.value)}
        />
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Plataformas envolvidas</label>
          <input
            className={inputClass}
            placeholder="Ex: Shopee, WhatsApp, Planilhas..."
            value={formData.plataformas}
            onChange={(e) => updateField("plataformas", e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass}>
            <Link2 className="w-3.5 h-3.5" /> Links relevantes
          </label>
          <input
            className={inputClass}
            placeholder="URLs úteis (opcional)"
            value={formData.links}
            onChange={(e) => updateField("links", e.target.value)}
          />
        </div>
      </div>
      <div>
        <label className={`${labelClass} mb-2.5`}>
          Precisa de acesso às suas contas?
        </label>
        <div className="flex gap-3">
          {["Sim", "Não"].map((v) => (
            <button
              key={v}
              onClick={() => updateField("acesso", v)}
              className={`px-6 py-2.5 rounded-xl text-sm font-display font-semibold transition-all duration-300 ${formData.acesso === v ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-secondary/40 text-muted-foreground border border-border hover:border-primary/40"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
    </div>,
    // Step 3: Orçamento
    <div key="s3" className="space-y-8">
      <div>
        <label className={`${labelClass} mb-4`}>
          <DollarSign className="w-3.5 h-3.5" /> Investimento disponível
        </label>
        <div className="grid grid-cols-3 gap-4">
          {[
            { value: "R$ 400 – R$ 800", label: "Básico", range: "R$800+" },
            {
              value: "R$ 600 – R$ 1.000",
              label: "Intermediário",
              range: "R$800 - 1k+",
            },
            { value: "R$ 1.000+", label: "Avançado", range: "R$1k+" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateField("orcamento", opt.value)}
              className={`p-5 rounded-2xl text-center transition-all duration-300 border ${
                formData.orcamento === opt.value
                  ? "bg-primary/10 border-primary text-primary shadow-lg shadow-primary/10"
                  : "bg-secondary/30 border-border text-muted-foreground hover:border-primary/30 hover:bg-secondary/50"
              }`}
            >
              <p className="font-display font-bold text-lg">{opt.range}</p>
              <p className="text-[11px] mt-1.5 opacity-60">{opt.label}</p>
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className={`${labelClass} mb-4`}>
          <CalendarClock className="w-3.5 h-3.5" /> Prazo desejado
        </label>
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              value: "Urgente",
              label: "Urgente",
              desc: "< 3 dias",
              color: "text-red-400",
            },
            {
              value: "1 semana",
              label: "Normal",
              desc: "~7 dias",
              color: "text-yellow-400",
            },
            {
              value: "2 semanas+",
              label: "Flexível",
              desc: "14+ dias",
              color: "text-primary",
            },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateField("prazo", opt.value)}
              className={`p-5 rounded-2xl text-center transition-all duration-300 border ${
                formData.prazo === opt.value
                  ? "bg-primary/10 border-primary shadow-lg shadow-primary/10"
                  : "bg-secondary/30 border-border hover:border-primary/30 hover:bg-secondary/50"
              }`}
            >
              <p
                className={`font-display font-bold text-sm ${formData.prazo === opt.value ? "text-primary" : opt.color}`}
              >
                {opt.label}
              </p>
              <p className="text-[11px] text-muted-foreground mt-1.5">
                {opt.desc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>,
  ];

  return (
    <section id="contact" className="py-28 relative particle-bg" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display font-semibold text-sm tracking-widest uppercase mb-3">
            Orçamento
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
            Solicite seu <span className="text-primary">orçamento</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descreva seu processo e receba uma proposta rápida e personalizada.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid lg:grid-cols-5 gap-0 rounded-3xl overflow-hidden border border-primary/10 shadow-2xl shadow-primary/5 bg-card/50 backdrop-blur-sm">
            {/* Left: Form (3 cols) */}
            <div className="lg:col-span-3 p-8 md:p-12">
              <AnimatePresence mode="wait">
                {phase === "quiz" ? (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                  >
                    {/* Progress */}
                    <div className="flex gap-2 mb-10">
                      {quizQuestions.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= quizStep ? "bg-primary" : "bg-border/50"}`}
                        />
                      ))}
                    </div>
                    <div>
                      {(() => {
                        const Icon = quizQuestions[quizStep].icon;
                        return (
                          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                            <Icon className="w-7 h-7 text-primary" />
                          </div>
                        );
                      })()}
                      <h3 className="font-display font-bold text-xl md:text-2xl mb-8 leading-snug">
                        {quizQuestions[quizStep].question}
                      </h3>
                      <div className="space-y-3">
                        {quizQuestions[quizStep].options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => answerQuiz(opt)}
                            className="w-full bg-secondary/30 border border-border/50 px-6 py-4 rounded-2xl text-left hover:border-primary hover:bg-primary/5 transition-all duration-300 text-sm font-display font-medium group"
                          >
                            <span className="group-hover:text-primary transition-colors">
                              {opt}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                  >
                    {/* Step indicators */}
                    <div className="flex items-center gap-1 mb-10">
                      {stepLabels.map((label, i) => {
                        const Icon = stepIcons[i];
                        const isActive = i === formStep;
                        const isDone = i < formStep;
                        return (
                          <div key={i} className="flex items-center">
                            <div
                              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-display font-semibold transition-all ${
                                isActive
                                  ? "bg-primary/15 text-primary border border-primary/30"
                                  : isDone
                                    ? "text-primary"
                                    : "text-muted-foreground/50"
                              }`}
                            >
                              {isDone ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <Icon className="w-3.5 h-3.5" />
                              )}
                              <span className="hidden sm:inline">{label}</span>
                            </div>
                            {i < stepLabels.length - 1 && (
                              <div
                                className={`w-8 h-px mx-1 ${i < formStep ? "bg-primary" : "bg-border/30"}`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={formStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        {formSteps[formStep]}
                      </motion.div>
                    </AnimatePresence>

                    <div className="flex justify-between mt-10 pt-6 border-t border-border/30">
                      <button
                        onClick={() =>
                          formStep === 0
                            ? (() => {
                                setPhase("quiz");
                                setQuizStep(2);
                              })()
                            : setFormStep(formStep - 1)
                        }
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors font-display"
                      >
                        <ArrowLeft className="w-4 h-4" /> Voltar
                      </button>
                      {formStep < formSteps.length - 1 ? (
                        <button
                          onClick={() => setFormStep(formStep + 1)}
                          className="flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-xl font-display font-bold text-sm btn-glow hover:scale-105 transition-transform"
                        >
                          Próximo <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={handleSubmit}
                          className="flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-xl font-display font-bold text-sm btn-glow hover:scale-105 transition-transform"
                        >
                          Solicitar Orçamento <Send className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Illustration (2 cols) */}
            <div className="hidden lg:flex lg:col-span-2 bg-gradient-to-br from-primary/5 via-secondary/30 to-background border-l border-border/20 flex-col items-center justify-center p-10 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute bottom-20 left-10 w-32 h-32 rounded-full bg-primary/5 blur-2xl" />
              </div>

              <div className="relative z-10 text-center space-y-8">
                <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
                  <Sparkles className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-3 text-foreground">
                    Automação Inteligente
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-[240px] mx-auto">
                    Receba uma proposta personalizada em até 24 horas após o
                    envio.
                  </p>
                </div>

                <div className="space-y-4 w-full max-w-[260px]">
                  {[
                    { icon: Zap, text: "Entrega em até 72h" },
                    { icon: Bot, text: "100% personalizado" },
                    { icon: Workflow, text: "Suporte contínuo" },
                  ].map(({ icon: Icon, text }) => (
                    <div
                      key={text}
                      className="flex items-center gap-3 bg-background/40 border border-border/30 rounded-xl px-4 py-3"
                    >
                      <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground/80 font-display">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QuizFormSection;
