interface HeroProps {
  onDonClick: () => void;
}

export default function Hero({ onDonClick }: HeroProps) {
  return (
    <section id="projet" className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Image de fond */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Assemblée de l'église en prière"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzl01AqeR-QVDsg0wYi9VlkWQ-1keHqBsfFMPOZ0bEdiVCrsPF-dcnrucS9052qvqbRf5alhRwwSNJt623iG3_tsYzcnYKeD0PPshIB63tswSjTFjbtGnUvCqU2poUw8oPz-plnWdqpmg6gBfw74SjU2oFpU-siyeaUbCD9h6zxRbRDwE0NPF4Cww9I2cw0fRaHRU2e98NurXlXI68xeBRNZr6ummH4GCBQHayKB0AVZyyeTjfW6H1QRJAdLX2YN9OJJj-h0rq29o"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/88 via-primary/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="text-white space-y-8">
          {/* Badge */}
          <div className="hero-animate inline-block px-4 py-1.5 border border-accent-gold/50 rounded-full bg-accent-gold/10 backdrop-blur-sm">
            <p className="text-accent-gold font-sans text-xs font-bold tracking-widest uppercase">
              Ensemble, bâtissons pour l'Éternel
            </p>
          </div>

          {/* Titre */}
          <h2 className="hero-animate-delay text-5xl lg:text-7xl font-bold leading-[1.1]">
            Projet<br />d'Acquisition<br />
            <span className="text-accent-gold">du Terrain</span>
          </h2>

          {/* Description */}
          <p className="hero-animate-delay-2 text-xl font-sans text-white/90 max-w-lg leading-relaxed">
            Notre église repose sur ce sol depuis des années. Aujourd'hui, nous avons
            l'opportunité d'en devenir propriétaires pour sécuriser notre maison de Dieu
            pour les générations futures.
          </p>

          {/* Verset */}
          <p className="hero-animate-delay-2 font-sans text-sm italic text-white/70 border-l-2 border-accent-gold pl-4">
            « Donnez, et il vous sera donné. » — Luc 6 : 38
          </p>

          {/* Boutons */}
          <div className="hero-animate-delay-2 flex flex-wrap gap-4">
            <button
              onClick={onDonClick}
              className="bg-accent-gold hover:bg-accent-gold/90 text-primary px-8 py-4 rounded-lg font-sans font-extrabold text-base transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-gold/30"
            >
              Participer à l'Appel de Don
            </button>
            <button className="border-2 border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg font-sans font-bold text-base transition-all hover:-translate-y-0.5">
              En savoir plus
            </button>
          </div>
        </div>
      </div>

      {/* Indicateur de défilement */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hero-animate-delay-2 flex flex-col items-center gap-1">
        <span className="font-sans text-xs tracking-widest uppercase">Défiler</span>
        <span className="material-symbols-outlined animate-bounce">expand_more</span>
      </div>
    </section>
  );
}
