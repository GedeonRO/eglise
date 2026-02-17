import { useInView } from '../hooks/useInView';

const liens = ['Notre Vision', 'Le Projet du Terrain', 'Transparence Financière', 'FAQ'];
const connexion = ['Site Principal de l\'Église', 'Prochains Cultes', 'Opportunités de Service', 'Demandes de Prière'];

export default function Footer() {
  const footer = useInView(0.05);

  return (
    <footer id="contact" className="bg-primary text-white pt-20 pb-10 px-6 lg:px-20">
      <div ref={footer.ref} className={`max-w-7xl mx-auto reveal ${footer.inView ? 'visible' : ''}`}>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Logo & description */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined icon-filled text-accent-gold text-3xl">church</span>
              <div className="leading-none">
                <h5 className="text-lg font-bold">CIIE Gethsémané</h5>
                <p className="text-[8px] tracking-widest uppercase font-sans font-bold text-accent-gold">
                  Communauté de Foi
                </p>
              </div>
            </div>
            <p className="font-sans text-sm text-white/70 leading-relaxed mb-4">
              Bâtir une fondation durable pour la foi, la famille et les générations futures.
            </p>
            <p className="font-sans text-xs italic text-white/50 leading-relaxed">
              « Si l'Éternel ne bâtit la maison, ceux qui la bâtissent travaillent en vain. »<br />
              <span className="text-accent-gold/70 not-italic font-bold">Psaumes 127 : 1</span>
            </p>
            <div className="flex gap-4 mt-6">
              {['phone', 'alternate_email'].map((icon) => (
                <a
                  key={icon}
                  href={icon === 'phone' ? 'tel:+22896317006' : '#'}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Liens */}
          <div>
            <h6 className="font-sans font-bold text-xs uppercase tracking-widest text-accent-gold mb-6">
              Informations
            </h6>
            <ul className="font-sans text-sm space-y-4 text-white/80">
              {liens.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connexion */}
          <div>
            <h6 className="font-sans font-bold text-xs uppercase tracking-widest text-accent-gold mb-6">
              Connexion
            </h6>
            <ul className="font-sans text-sm space-y-4 text-white/80">
              {connexion.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h6 className="font-sans font-bold text-xs uppercase tracking-widest text-accent-gold mb-6">
              Nous Contacter
            </h6>
            <div className="font-sans text-sm text-white/80 space-y-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-accent-gold text-lg mt-0.5">phone</span>
                <div>
                  <a href="tel:+22896317006" className="hover:text-white transition-colors block">
                    +228 96 31 70 06
                  </a>
                  <a href="tel:+22890262850" className="hover:text-white transition-colors block">
                    +228 90 26 28 50
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-accent-gold text-lg mt-0.5">schedule</span>
                <div>
                  <p>Culte principal :</p>
                  <p className="text-white/60">Dimanche à 9h00</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-accent-gold text-lg mt-0.5">location_on</span>
                <p>Retrouvez-nous sur notre terrain d'église</p>
              </div>
            </div>
          </div>
        </div>

        {/* Barre du bas */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-[10px] uppercase tracking-widest text-white/40">
          <p>© {new Date().getFullYear()} CIIE Gethsémané. Tous droits réservés.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Informations fiscales</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
