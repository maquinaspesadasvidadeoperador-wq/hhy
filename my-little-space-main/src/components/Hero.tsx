import heroBg from "@/assets/hero-bg.jpg";
import profilePhoto from "@/assets/photo-profile.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Consultório de psicologia acolhedor"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <p className="text-sage-light text-sm tracking-[0.3em] uppercase mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
              Psicanalista Clínica &amp; Terapeuta
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-cream leading-tight mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s" }}>
              Cuidar da mente é um ato de <em className="italic text-sage-light">coragem</em>
            </h1>
            <p className="text-lg text-cream/80 mb-10 max-w-lg leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.6s" }}>
              Um espaço seguro e acolhedor para você se reconectar consigo mesma e encontrar equilíbrio emocional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: "0.8s" }}>
              <a
                href="#contato"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-sm font-semibold tracking-wide uppercase hover:opacity-90 transition-opacity text-center"
              >
                Agendar Consulta
              </a>
              <a
                href="#sobre"
                className="border border-cream/30 text-cream px-8 py-4 rounded-lg text-sm font-semibold tracking-wide uppercase hover:bg-cream/10 transition-colors text-center"
              >
                Saiba Mais
              </a>
            </div>
          </div>

          {/* Profile photo */}
          <div className="hidden md:flex justify-center animate-fade-in opacity-0" style={{ animationDelay: "0.6s" }}>
            <div className="relative">
              <img
                src={profilePhoto}
                alt="Elisandra Valgas - Psicanalista Clínica Terapeuta"
                className="w-72 lg:w-80 h-[28rem] lg:h-[32rem] object-cover object-top rounded-2xl shadow-2xl border-2 border-cream/20"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-sage-light/20 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
