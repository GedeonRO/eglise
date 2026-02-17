import { useInView } from '../hooks/useInView';

const cards = [
  {
    icon: 'volunteer_activism',
    title: 'Don en Espèces',
    desc: 'Déposez votre offrande directement à l\'église lors des cultes ou auprès de l\'équipe pastorale. Chaque don est accueilli avec gratitude et prière.',
    cta: null,
    extra: (
      <div className="mt-auto space-y-1 text-xs font-sans text-slate-500 text-center">
        <p className="font-bold text-primary">Contactez-nous pour un dépôt</p>
        <p>+228 96 31 70 06</p>
        <p>+228 90 26 28 50</p>
      </div>
    ),
  },
  {
    icon: 'account_balance',
    title: 'Virement Bancaire',
    desc: 'Effectuez un virement direct sur le compte de l\'église. 100 % de votre don est dédié à l\'acquisition du terrain, sans frais intermédiaires.',
    cta: null,
    extra: (
      <div className="mt-auto space-y-1 text-xs font-sans text-slate-500 text-center">
        <p className="font-bold text-primary">Coordonnées bancaires</p>
        <p>Contactez la trésorerie de l'église</p>
        <p>+228 96 31 70 06</p>
      </div>
    ),
  },
  {
    icon: 'phone_in_talk',
    title: 'Mobile Money',
    desc: 'Envoyez votre contribution par mobile money (Flooz / T-Money). Rapide, sécurisé et accessible depuis n\'importe où.',
    cta: null,
    extra: (
      <div className="mt-auto space-y-1 text-xs font-sans text-slate-500 text-center">
        <p className="font-bold text-primary">Numéros Mobile Money</p>
        <p>+228 96 31 70 06</p>
        <p>+228 90 26 28 50</p>
      </div>
    ),
  },
];

interface WaysToGiveProps {
  onDonClick: () => void;
}

export default function WaysToGive({ onDonClick }: WaysToGiveProps) {
  const title = useInView(0.1);
  const grid = useInView(0.1);
  const verset = useInView(0.1);

  return (
    <section id="don" className="py-24 px-6 lg:px-20 bg-background-light">
      <div className="max-w-7xl mx-auto">

        {/* Titre */}
        <div ref={title.ref} className={`reveal text-center mb-16 ${title.inView ? 'visible' : ''}`}>
          <h2 className="text-4xl font-bold text-primary mb-4">Comment Contribuer</h2>
          <p className="font-sans text-slate-600 max-w-2xl mx-auto">
            Chaque contribution, grande ou petite, pose une pierre supplémentaire dans la maison de Dieu.
            Choisissez la méthode qui vous convient le mieux.
          </p>
        </div>

        {/* Cartes */}
        <div ref={grid.ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className={`reveal bg-white p-8 rounded-xl shadow-sm border border-primary/5 flex flex-col items-center text-center
                hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300
                ${grid.inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-3xl">{card.icon}</span>
              </div>
              <h4 className="text-xl font-bold text-primary mb-3">{card.title}</h4>
              <p className="font-sans text-slate-600 text-sm mb-8 leading-relaxed">{card.desc}</p>
              {card.cta && (
                <button className="mt-auto font-sans font-bold text-sm text-primary hover:text-accent-gold transition-colors underline decoration-accent-gold/40 underline-offset-8">
                  {card.cta}
                </button>
              )}
              {card.extra}
            </div>
          ))}
        </div>

        {/* Verset + CTA */}
        <div ref={verset.ref} className={`reveal delay-300 mt-16 text-center ${verset.inView ? 'visible' : ''}`}>
          <div className="bg-primary rounded-2xl px-8 py-10 text-white max-w-3xl mx-auto shadow-xl shadow-primary/20">
            <span className="material-symbols-outlined icon-filled text-accent-gold text-4xl mb-4 block">favorite</span>
            <p className="text-xl font-bold italic mb-2">
              « Honorez l'Éternel avec tes biens, et avec les prémices de tout ton revenu. »
            </p>
            <p className="font-sans text-xs font-bold text-accent-gold uppercase tracking-widest mb-6">
              Proverbes 3 : 9
            </p>
            <button
              onClick={onDonClick}
              className="bg-accent-gold hover:bg-accent-gold/90 text-primary px-10 py-4 rounded-lg font-sans font-extrabold text-base transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              Participer maintenant
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
