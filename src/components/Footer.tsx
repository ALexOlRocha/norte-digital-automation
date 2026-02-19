import { MessageCircle, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border section-texture">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-11 h-11 rounded-full bg-white p-1 shadow-md">
              <img
                src="/logo.png"
                alt="Norte Digital"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div>
              <p className="text-primary font-display font-semibold text-sm tracking-widest uppercase">
                Norte Digital Automation
              </p>
              <p className="text-sm text-muted-foreground">
                Transformando seu negócio com automações inteligentes.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Sobre
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Contato
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/5511999825835"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href="mailto:nortedigital2026@gmail.com"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" /> Email
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026{" "}
            <span className="text-primary text-glow">
              Automação Sob Demanda
            </span>
            . Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
