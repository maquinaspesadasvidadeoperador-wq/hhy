import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-accent/50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p className="text-primary text-sm tracking-[0.2em] uppercase font-medium mb-3">Contato</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Vamos conversar?
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              O primeiro passo é sempre o mais importante. Entre em contato para agendar sua consulta ou tirar dúvidas. Terei prazer em te receber.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: "(11) 99999-0000", href: "tel:+5511999990000" },
                { icon: Mail, label: "contato@elisandravalgas.com.br", href: "mailto:contato@elisandravalgas.com.br" },
                { icon: Instagram, label: "@elisandravalgas", href: "https://instagram.com" },
                { icon: MapPin, label: "Rua Augusta, 1234 — São Paulo, SP" },
                { icon: Clock, label: "Seg a Sex — 8h às 20h" },
              ].map(({ icon: Icon, label, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  {href ? (
                    <a href={href} className="text-foreground hover:text-primary transition-colors">
                      {label}
                    </a>
                  ) : (
                    <span className="text-foreground">{label}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-card p-8 md:p-10 rounded-2xl border border-border">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-6">Agende sua consulta</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Nome</label>
                <input
                  type="text"
                  placeholder="Seu nome completo"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">E-mail</label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Telefone</label>
                <input
                  type="tel"
                  placeholder="(11) 99999-0000"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Mensagem</label>
                <textarea
                  rows={4}
                  placeholder="Conte um pouco sobre o que você busca..."
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-semibold text-sm tracking-wide uppercase hover:opacity-90 transition-opacity"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
