import { useInView } from '../hooks/useInView';

const versets = [
  {
    texte: '« Apportez à la maison du trésor toutes les dîmes, afin qu\'il y ait de la nourriture dans ma maison ; mettez-moi ainsi à l\'épreuve, dit l\'Éternel des armées. »',
    ref: 'Malachie 3 : 10',
  },
  {
    texte: '« Que chacun donne selon ce qu\'il a résolu dans son cœur, sans tristesse ni contrainte ; car Dieu aime celui qui donne avec joie. »',
    ref: '2 Corinthiens 9 : 7',
  },
  {
    texte: '« Tel donne largement, et il s\'enrichit encore ; tel autre est plus avare qu\'il ne faut, et il ne fait que s\'appauvrir. »',
    ref: 'Proverbes 11 : 24',
  },
];

export default function Vision() {
  const icon = useInView();
  const quote = useInView(0.1);
  const text = useInView(0.1);
  const versetsRef = useInView(0.1);
  const divider = useInView(0.1);

  return (
    <section id="vision" className="py-24 px-6 lg:px-20 bg-background-light">
      <div className="max-w-4xl mx-auto text-center space-y-10">

        {/* Icône */}
        <div ref={icon.ref} className={`reveal ${icon.inView ? 'visible' : ''}`}>
          <span className="material-symbols-outlined text-primary text-5xl icon-filled">
            auto_awesome
          </span>
        </div>

        {/* Verset principal */}
        <h2
          ref={quote.ref}
          className={`reveal delay-100 text-3xl lg:text-4xl font-bold text-primary italic leading-tight ${quote.inView ? 'visible' : ''}`}
        >
          « Élargis l'espace de ta tente, étends les toiles de ta demeure, ne les retiens pas ;
          allonge tes cordages et affermis tes pieux. » — Ésaïe 54 : 2
        </h2>

        {/* Texte de présentation */}
        <div
          ref={text.ref}
          className={`reveal delay-200 space-y-6 text-lg leading-relaxed text-slate-700 ${text.inView ? 'visible' : ''}`}
        >
          <p>
            Depuis de nombreuses années, notre église est établie sur ce terrain qui nous a
            accueillis, nourris et fortifiés dans la foi. C'est ici que des vies ont été transformées,
            que des familles ont été restaurées, que des générations ont rencontré le Seigneur.
          </p>
          <p>
            Aujourd'hui, Dieu nous donne une opportunité unique : <strong>acquérir définitivement
            ce terrain</strong> pour en faire la propriété permanente de Son peuple. Ce projet n'est
            pas seulement une transaction immobilière — c'est un acte de foi, un témoignage que nous
            croyons en l'avenir que Dieu a préparé pour notre communauté.
          </p>
          <p>
            Chaque contribution, quelle que soit sa taille, est une pierre posée dans les fondations
            de l'œuvre de Dieu pour les décennies à venir.
          </p>
        </div>

        {/* Séparateur */}
        <div ref={divider.ref} className={`reveal-scale delay-300 pt-4 ${divider.inView ? 'visible' : ''}`}>
          <div className="h-px w-32 bg-accent-gold mx-auto" />
        </div>

        {/* Versets sur le don */}
        <div
          ref={versetsRef.ref}
          className={`reveal delay-200 pt-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-left ${versetsRef.inView ? 'visible' : ''}`}
        >
          {versets.map((v, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 border border-primary/8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <span className="material-symbols-outlined icon-filled text-accent-gold text-2xl mb-3 block">
                format_quote
              </span>
              <p className="text-sm italic text-slate-700 leading-relaxed mb-3">{v.texte}</p>
              <p className="font-sans text-xs font-bold text-primary uppercase tracking-widest">{v.ref}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
