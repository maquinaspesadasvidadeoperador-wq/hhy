import { Brain, Users, Heart, Sparkles, Video, Baby } from "lucide-react";
import atendimentoOnline from "@/assets/atendimento-online.jpg";

const services = [
  {
    icon: Brain,
    title: "Terapia Individual",
    desc: "Sessões personalizadas para autoconhecimento, ansiedade, depressão e desenvolvimento pessoal.",
  },
  {
    icon: Users,
    title: "Terapia de Casal",
    desc: "Melhore a comunicação e fortaleça os laços afetivos no seu relacionamento.",
  },
  {
    icon: Baby,
    title: "Terapia para Adolescentes",
    desc: "Apoio especializado para os desafios da adolescência e construção de identidade.",
  },
  {
    icon: Heart,
    title: "Luto e Perdas",
    desc: "Acompanhamento sensível para processar momentos difíceis de perda e mudança.",
  },
  {
    icon: Sparkles,
    title: "Autoestima e Autoconfiança",
    desc: "Trabalhe crenças limitantes e desenvolva uma relação mais saudável consigo mesma.",
  },
  {
    icon: Video,
    title: "Atendimento Online Internacional",
    desc: "Sessões por videochamada em Português e Español para brasileiros e latinos no mundo todo.",
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-accent/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary text-sm tracking-[0.2em] uppercase font-medium mb-3">Serviços</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Como posso te ajudar
          </h2>
          <p className="text-muted-foreground">
            Ofereço diferentes modalidades de atendimento para acolher suas necessidades.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-card p-8 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Online international service highlight */}
        <div className="mt-16 bg-card rounded-2xl border border-border overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-10 md:p-12">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                <Video className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Atendimento Online Internacional
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Atendo em <strong className="text-foreground">Português e Español</strong> para brasileiros e latinos residentes em qualquer lugar do mundo. Sessões por videochamada com a mesma qualidade do atendimento presencial.
              </p>
              <a
                href="#contato"
                className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-semibold tracking-wide uppercase hover:opacity-90 transition-opacity"
              >
                Agendar Online
              </a>
            </div>
            <div className="flex justify-center p-8 md:p-0">
              <img
                src={atendimentoOnline}
                alt="Atendimento online internacional - Português e Español"
                className="w-64 md:w-full md:h-full object-cover md:rounded-none rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
