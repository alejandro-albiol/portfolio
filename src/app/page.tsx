import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects'; 
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navigation />
      <Hero />
      <Projects />
      <Footer />
    </main>
  );
}