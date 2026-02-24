import { Heart, Award, BookOpen } from "lucide-react";
import profilePhoto from "@/assets/photo-profile.jpg";

const About = () => {
  const highlights = [
    { icon: Heart, label: "+500", desc: "Pacientes atendidos" },
    { icon: Award, label: "12 anos", desc: "De experiência" },
    { icon: BookOpen, label: "Mestrado", desc: "Em Psicologia Clínica" },
  ];

  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-primary text-sm tracking-[0.2em] uppercase font-medium mb-3">Sobre Mim</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Acredito no poder da <em className="italic text-primary">escuta acolhedora</em>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sou Elisandra Valgas, psicanalista clínica e terapeuta. Meu trabalho é criar um ambiente seguro onde você possa explorar seus sentimentos, superar desafios e construir uma vida com mais significado.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Atendo adolescentes e adultos, presencialmente em São Paulo e também de forma online para todo o Brasil.
            </p>

            <div className="flex gap-8">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="text-center">
                  <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="font-display text-2xl font-bold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Photo + quote */}
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative">
              <img
                src={profilePhoto}
                alt="Dra. Camila Oliveira - Psicóloga Clínica"
                className="w-80 h-96 object-cover object-top rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-secondary rounded-2xl -z-10" />
            </div>
            <div className="bg-accent rounded-2xl p-6 border border-border max-w-sm">
              <blockquote className="font-display text-lg italic text-foreground leading-relaxed mb-2">
                "A terapia não é sobre encontrar respostas prontas, mas sobre aprender a fazer as perguntas certas."
              </blockquote>
              <p className="text-primary font-medium text-sm">— Elisandra Valgas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
