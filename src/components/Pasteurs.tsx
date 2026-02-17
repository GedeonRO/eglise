import { useInView } from '../hooks/useInView';

const pasteurs = [
  { nom: 'AHIAVE Koffi Charles', prenom: 'Pasteur Titulaire', initiales: 'AC', featured: true },
  { nom: 'ATTISSOU Komlan Augustin', prenom: 'Pasteur', initiales: 'AA' },
  { nom: 'ADZOGA Kokou Edem', prenom: 'Pasteur', initiales: 'AK' },
  { nom: 'KPEKA Abra Déborah', prenom: 'Pasteur', initiales: 'KA' },
  { nom: 'HONOU Kodjo Christian', prenom: 'Pasteur', initiales: 'HK' },
  { nom: 'LAVON Afi Egnonam', prenom: 'Pasteur', initiales: 'LA' },
  { nom: 'AGBOSSOU Jacqueline', prenom: 'Pasteur', initiales: 'AJ' },
  { nom: 'KPONVI Kokou Vincent', prenom: 'Pasteur', initiales: 'KV' },
  { nom: 'HALO Kokouvi Didier', prenom: 'Pasteur', initiales: 'HD' },
  { nom: 'AHOVI Komi', prenom: 'Pasteur', initiales: 'AH' },
  { nom: 'HOUNGBEDJI Noëllie', prenom: 'Pasteur', initiales: 'HN' },
];

export default function Pasteurs() {
  const title = useInView(0.1);
  const featured = useInView(0.1);
  const grid = useInView(0.05);
  const verset = useInView(0.1);

  return (
    <section id="pasteurs" className="py-24 px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Titre */}
        <div ref={title.ref} className={`reveal text-center mb-16 ${title.inView ? 'visible' : ''}`}>
          <span className="material-symbols-outlined icon-filled text-accent-gold text-4xl mb-4 block">
            groups
          </span>
          <h2 className="text-4xl font-bold text-primary mb-4">L'Équipe Pastorale</h2>
          <p className="font-sans text-slate-600 max-w-2xl mx-auto">
            Des serviteurs de Dieu unis dans la foi, la vision et l'amour de leur troupeau.
          </p>
          <div className="h-px w-24 bg-accent-gold mx-auto mt-6" />
        </div>

        {/* Pasteur Titulaire (mis en avant) */}
        <div
          ref={featured.ref}
          className={`reveal delay-100 flex justify-center mb-12 ${featured.inView ? 'visible' : ''}`}
        >
          <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-8 flex flex-col items-center text-center max-w-xs shadow-xl shadow-primary/30 hover:-translate-y-2 transition-all duration-300">
            <div className="w-24 h-24 rounded-full bg-white/20 border-2 border-accent-gold flex items-center justify-center mb-4 text-3xl font-bold text-white">
              AC
            </div>
            <div className="inline-block px-3 py-0.5 bg-accent-gold/20 border border-accent-gold/40 rounded-full mb-3">
              <span className="text-accent-gold font-sans text-[10px] font-bold uppercase tracking-widest">
                Pasteur Titulaire
              </span>
            </div>
            <h3 className="font-bold text-lg leading-snug">Past. AHIAVE<br />Koffi Charles</h3>
          </div>
        </div>

        {/* Grille des autres pasteurs */}
        <div
          ref={grid.ref}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {pasteurs.slice(1).map((p, i) => (
            <div
              key={p.nom}
              className={`reveal bg-background-light rounded-xl p-5 flex flex-col items-center text-center
                border border-primary/5 hover:border-primary/20 hover:shadow-md hover:-translate-y-1 transition-all duration-300
                ${grid.inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/10 flex items-center justify-center mb-3 text-sm font-bold text-primary">
                {p.initiales}
              </div>
              <span className="font-sans text-[10px] font-bold text-accent-gold uppercase tracking-widest mb-1">
                Pasteur
              </span>
              <p className="font-bold text-primary text-sm leading-snug">{p.nom}</p>
            </div>
          ))}
        </div>

        {/* Verset */}
        <div ref={verset.ref} className={`reveal delay-200 mt-14 text-center ${verset.inView ? 'visible' : ''}`}>
          <p className="italic text-slate-600 text-base max-w-xl mx-auto leading-relaxed">
            « Obéissez à vos conducteurs et ayez pour eux de la déférence, car ils veillent
            sur vos âmes comme devant en rendre compte. »
          </p>
          <p className="font-sans text-xs font-bold text-primary uppercase tracking-widest mt-2">
            Hébreux 13 : 17
          </p>
        </div>
      </div>
    </section>
  );
}
