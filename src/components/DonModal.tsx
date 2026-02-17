import { useEffect } from 'react';

interface DonModalProps {
  open: boolean;
  onClose: () => void;
}

const methodes = [
  {
    icon: 'volunteer_activism',
    titre: 'Don en Espèces',
    desc: 'Remettez votre don directement à l\'église lors des cultes ou à l\'équipe pastorale.',
    details: null,
  },
  {
    icon: 'phone_in_talk',
    titre: 'Mobile Money',
    desc: 'Envoyez votre contribution via Flooz ou T-Money sur les numéros ci-dessous.',
    details: [
      { label: 'Numéro 1', value: '+228 96 31 70 06' },
      { label: 'Numéro 2', value: '+228 90 26 28 50' },
    ],
  },
  {
    icon: 'account_balance',
    titre: 'Virement Bancaire',
    desc: 'Pour un virement direct, contactez-nous afin d\'obtenir les coordonnées bancaires.',
    details: [
      { label: 'Contact', value: '+228 96 31 70 06' },
    ],
  },
];

export default function DonModal({ open, onClose }: DonModalProps) {
  // Fermer avec Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    /* Overlay */
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Fond sombre */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Fenêtre modale */}
      <div
        className="relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards' }}
      >
        {/* En-tête */}
        <div className="bg-primary text-white px-8 py-6 rounded-t-2xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
            aria-label="Fermer"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>

          <div className="flex items-center gap-3 mb-3">
            <span className="material-symbols-outlined icon-filled text-accent-gold text-3xl">church</span>
            <div>
              <p className="font-bold text-base leading-none">CIIE GETHSÉMANÉ</p>
              <p className="text-[10px] text-accent-gold font-sans font-bold uppercase tracking-widest">
                Projet d'Acquisition du Terrain
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold">Faire un Don</h2>
          <p className="font-sans text-sm text-white/80 mt-1">
            Choisissez la méthode qui vous convient
          </p>
        </div>

        {/* Corps */}
        <div className="px-8 py-6 space-y-4">
          {/* Verset */}
          <div className="bg-accent-gold/8 border border-accent-gold/20 rounded-xl px-5 py-4 text-center">
            <p className="italic text-slate-700 text-sm leading-relaxed">
              « Que chacun donne selon ce qu'il a résolu dans son cœur,
              sans tristesse ni contrainte ; car Dieu aime celui qui donne avec joie. »
            </p>
            <p className="font-sans text-xs font-bold text-primary uppercase tracking-widest mt-2">
              2 Corinthiens 9 : 7
            </p>
          </div>

          {/* Méthodes */}
          {methodes.map((m) => (
            <div
              key={m.titre}
              className="border border-primary/10 rounded-xl p-5 hover:border-primary/30 hover:bg-primary/2 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl">{m.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-primary mb-1">{m.titre}</h4>
                  <p className="font-sans text-slate-600 text-sm leading-relaxed">{m.desc}</p>

                  {m.details && (
                    <div className="mt-3 space-y-1">
                      {m.details.map((d) => (
                        <div key={d.label} className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-accent-gold text-sm">arrow_forward_ios</span>
                          <a
                            href={`tel:${d.value.replace(/\s/g, '')}`}
                            className="font-sans font-bold text-sm text-primary hover:text-accent-gold transition-colors"
                          >
                            {d.value}
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Contact rapide */}
          <div className="bg-slate-50 rounded-xl px-5 py-4 text-center">
            <p className="font-sans text-xs text-slate-500 mb-2">
              Des questions sur votre don ?
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <a
                href="tel:+22896317006"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-sans font-bold text-sm hover:bg-primary/90 transition-all hover:-translate-y-0.5"
              >
                <span className="material-symbols-outlined text-sm">phone</span>
                +228 96 31 70 06
              </a>
              <a
                href="tel:+22890262850"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-5 py-2.5 rounded-lg font-sans font-bold text-sm hover:bg-primary/5 transition-all hover:-translate-y-0.5"
              >
                <span className="material-symbols-outlined text-sm">phone</span>
                +228 90 26 28 50
              </a>
            </div>
          </div>
        </div>

        {/* Pied de modale */}
        <div className="px-8 pb-6 text-center">
          <p className="font-sans text-xs text-slate-400 italic">
            Que l'Éternel récompense abondamment votre générosité. 🙏
          </p>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.92) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
