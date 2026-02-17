import { useInView } from '../hooks/useInView';

const stats = [
  { value: '150+', label: 'Contributeurs' },
  { value: '12', label: 'Mois restants', border: true },
  { value: 'En cours', label: 'Collecte active' },
];

export default function CampaignProgress() {
  const title = useInView(0.2);
  const bar = useInView(0.2);
  const statsRow = useInView(0.2);
  const verset = useInView(0.1);

  return (
    <section className="py-20 px-6 lg:px-20 bg-white border-y border-primary/5">
      <div className="max-w-5xl mx-auto bg-primary/5 rounded-2xl p-8 lg:p-16 border border-primary/10">

        {/* Titre */}
        <div ref={title.ref} className={`reveal text-center mb-12 ${title.inView ? 'visible' : ''}`}>
          <h3 className="text-3xl font-bold text-primary mb-2">Avancement de la Collecte</h3>
          <p className="font-sans text-slate-500 font-medium">
            Rejoignez-nous dans cet appel de foi — chaque don compte !
          </p>
        </div>

        {/* Barre de progression */}
        <div ref={bar.ref} className={`reveal delay-100 ${bar.inView ? 'visible' : ''}`}>
          <div className="flex mb-4 items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-sans font-bold py-1 px-3 uppercase rounded-full text-primary bg-primary/20">
              Collecté
            </span>
            <div className="text-right">
              <span className="text-sm font-sans font-bold text-accent-gold">
                Objectif : Acquisition du terrain de l'église
              </span>
            </div>
          </div>

          <div className="overflow-hidden h-6 rounded-full bg-primary/10 border border-primary/5">
            <div
              className={`h-full flex items-center justify-center bg-gradient-to-r from-primary to-primary/80 rounded-full ${bar.inView ? 'progress-bar' : 'w-0'}`}
            >
              <span className="text-white text-xs font-sans font-bold">En progression</span>
            </div>
          </div>

          <div className="flex justify-between text-xs font-sans font-bold text-slate-400 px-1 mt-2">
            <span>Début de la collecte</span>
            <span>Objectif final atteint</span>
          </div>
        </div>

        {/* Stats */}
        <div
          ref={statsRow.ref}
          className={`reveal delay-200 mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center ${statsRow.inView ? 'visible' : ''}`}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`p-4 ${stat.border ? 'border-x border-primary/10' : ''}`}
              style={{ transitionDelay: `${i * 0.1 + 0.2}s` }}
            >
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="font-sans text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Verset d'encouragement */}
        <div ref={verset.ref} className={`reveal delay-300 mt-10 ${verset.inView ? 'visible' : ''}`}>
          <div className="border-t border-primary/10 pt-8 text-center">
            <p className="italic text-slate-600 text-sm leading-relaxed">
              « Celui qui sème peu moissonnera peu, et celui qui sème abondamment moissonnera abondamment. »
            </p>
            <p className="font-sans text-xs font-bold text-primary uppercase tracking-widest mt-2">
              2 Corinthiens 9 : 6
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
