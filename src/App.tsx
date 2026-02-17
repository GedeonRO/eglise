import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Vision from './components/Vision';
import CampaignProgress from './components/CampaignProgress';
import WaysToGive from './components/WaysToGive';
import Testimonial from './components/Testimonial';
import Pasteurs from './components/Pasteurs';
import Footer from './components/Footer';
import DonModal from './components/DonModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openDon = () => setModalOpen(true);
  const closeDon = () => setModalOpen(false);

  return (
    <div className="bg-background-light text-slate-900 selection:bg-primary/20">
      <Navbar onDonClick={openDon} />
      <main>
        <Hero onDonClick={openDon} />
        <Vision />
        <CampaignProgress />
        <WaysToGive onDonClick={openDon} />
        <Testimonial />
        <Pasteurs />
      </main>
      <Footer />
      <DonModal open={modalOpen} onClose={closeDon} />
    </div>
  );
}
