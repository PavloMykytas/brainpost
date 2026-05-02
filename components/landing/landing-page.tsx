import { AnimatedDemo } from "./animated-demo";
import { FAQ } from "./faq";
import { Footer } from "./footer";
import { FooterCTA } from "./footer-cta";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { LogoWall } from "./logo-wall";
import { Nav } from "./nav";

export function LandingPage() {
  return (
    <div data-screen="landing">
      <Nav />
      <Hero />
      <AnimatedDemo />
      <LogoWall />
      <HowItWorks />
      <FAQ />
      <FooterCTA />
      <Footer />
    </div>
  );
}
