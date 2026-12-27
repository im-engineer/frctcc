import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Services } from '../components/Services';
import { Features } from '../components/Features';
import { Testimonials } from '../components/Testimonials';
import { CTA } from '../components/CTA';

type HomePageProps = {
  navigate: (page: string, slug?: string) => void;
};

export function HomePage({ navigate }: HomePageProps) {
  return (
    <div>
      <Hero navigate={navigate} />
      <Stats />
      <Services navigate={navigate} />
      <Features />
      <Testimonials />
      <CTA />
    </div>
  );
}
