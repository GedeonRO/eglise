import { useInView } from '../hooks/useInView';

export default function Testimonial() {
  const quote = useInView(0.2);
  const author = useInView(0.2);

  return (
    <section className="py-24 px-6 lg:px-20 relative overflow-hidden bg-background-light">
      <div className="absolute inset-0 z-0 bg-primary opacity-[0.03]" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">

        <div ref={quote.ref} className={`reveal ${quote.inView ? 'visible' : ''}`}>
          <span className="material-symbols-outlined icon-filled text-accent-gold text-6xl mb-6 block">
            format_quote
          </span>
          <blockquote className="text-2xl lg:text-3xl font-bold text-primary leading-snug mb-8">
            « Ce terrain est le sol sur lequel Dieu a semé Son œuvre parmi nous. Acquérir
            ce lieu, c'est dire à toute la ville que nous sommes là pour rester, pour servir,
            pour être une lumière pour les générations qui viennent. Engageons-nous ensemble,
            car c'est l'Éternel qui bâtit la maison. »
          </blockquote>
        </div>

        <div ref={author.ref} className={`reveal delay-200 flex flex-col items-center ${author.inView ? 'visible' : ''}`}>
          <div className="w-20 h-20 rounded-full border-2 border-accent-gold bg-primary/10 flex items-center justify-center mb-4 shadow-lg">
            <span className="material-symbols-outlined icon-filled text-primary text-4xl">person</span>
          </div>
          <p className="font-sans font-bold text-primary text-lg">Past. AHIAVE Koffi Charles</p>
          <p className="font-sans text-xs font-bold text-accent-gold uppercase tracking-widest mt-1">
            Pasteur Titulaire
          </p>
        </div>
      </div>
    </section>
  );
}
