import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ana Paula M.",
    text: "A Dra. Camila transformou a forma como eu enxergo meus desafios. Suas sessões me trouxeram clareza e paz interior.",
    rating: 5,
  },
  {
    name: "Roberto S.",
    text: "Depois de meses lutando sozinho contra a ansiedade, encontrei na terapia o acolhimento que precisava. Recomendo de olhos fechados.",
    rating: 5,
  },
  {
    name: "Mariana L.",
    text: "O atendimento online é excelente. Me sinto tão à vontade quanto presencialmente. A Dra. Camila é sensível e profissional.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary text-sm tracking-[0.2em] uppercase font-medium mb-3">Depoimentos</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            O que dizem os pacientes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-card p-8 rounded-2xl border border-border relative"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
              <p className="font-display font-semibold text-foreground">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
