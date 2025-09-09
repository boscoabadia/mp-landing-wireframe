import Hero from './sections/Hero';
import Features from './sections/Features';
import Intro from './sections/Intro';
import Products from './sections/Products';
import Reviews from './sections/Reviews';
import FAQ from './sections/FAQ';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Intro />
      <Products />
      <Reviews />
      <FAQ />
    </>
  );
}
