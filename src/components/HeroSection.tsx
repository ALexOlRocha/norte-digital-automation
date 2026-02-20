import { motion } from "framer-motion";
import Particles from "./Particles";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/80" />

      {/* Particles */}
      <Particles />

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Badge */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-primary font-display font-semibold text-sm tracking-widest uppercase mb-6"
        >
          Automação Inteligente Sob Medida
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 text-glow"
        >
          Se é repetitivo, dá para automatizar.
          <br />
          Transforme tarefas manuais em{" "}
          <span className="text-primary">robôs trabalhando 24h por você</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto mb-8"
        >
          Desenvolvemos robôs personalizados que executam tarefas no seu sistema
          automaticamente — copiando, exportando, cadastrando e atualizando
          dados sem erro e sem depender de funcionário clicando o dia todo.
        </motion.p>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="text-sm text-muted-foreground mb-10"
        >
          Entrega em até 72h • 100% personalizado • Suporte incluso
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => scrollTo("contact")}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-display font-bold text-lg btn-glow hover:scale-105 transition-transform animate-pulse-glow"
          >
            Quero Automatizar Meu Processo
          </button>

          <button
            onClick={() => scrollTo("integrations")}
            className="border border-foreground/30 text-foreground px-8 py-4 rounded-full font-display font-semibold text-lg hover:border-primary hover:text-primary transition-all duration-300 hover:scale-105"
          >
            Ver Exemplos Reais
          </button>
        </motion.div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
