import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-semibold text-background">
              Elisandra <span className="text-sage-light">Valgas</span>
            </p>
            <p className="text-background/60 text-sm mt-1">Psicanalista Clínica &amp; Terapeuta</p>
          </div>
          <p className="text-background/40 text-sm flex items-center gap-1">
            Feito com <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> para cuidar de você
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
