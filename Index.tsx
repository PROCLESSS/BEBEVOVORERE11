import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import EnergyCalculator from "@/components/EnergyCalculator";
import BenefitsSection from "@/components/BenefitsSection";
import Header from "@/components/Header";
import { useTranslation } from "@/hooks/useTranslation";

const Index = () => {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      
      // 3D parallax effect on hero
      if (heroRef.current) {
        const heroElements = heroRef.current.children;
        Array.from(heroElements).forEach((el, index) => {
          const speed = (index + 1) * 0.05;
          (el as HTMLElement).style.transform = `translateY(${scrollY * speed}px) rotateX(${scrollY * 0.01}deg)`;
        });
      }

      // Fade in effect for features
      if (featuresRef.current) {
        const rect = featuresRef.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.75;
        if (isVisible) {
          featuresRef.current.style.opacity = "1";
          featuresRef.current.style.transform = "translateY(0)";
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Header />
      
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }} />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 scroll-3d" ref={heroRef}>
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-slide-up">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">The Future of TRON Energy</span>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-bold tracking-tight animate-scale-in">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              BEAVOR ENERGY
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "200ms" }}>
            Save up to 80% on USDT transfers with Beavor
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mt-12 animate-slide-up" style={{ animationDelay: "400ms" }}>
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary font-semibold text-lg glow-primary transition-smooth hover:scale-105">
              Get Started
            </button>
            <button className="px-8 py-4 rounded-2xl glass font-semibold text-lg transition-smooth hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Benefits */}
            <div className="animate-slide-up">
              <BenefitsSection />
            </div>

            {/* Calculator */}
            <div className="animate-slide-up" style={{ animationDelay: "200ms" }}>
              <EnergyCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* About TRON Energy Section */}
      <section className="relative py-24 px-6" ref={featuresRef} style={{ opacity: 0, transform: "translateY(50px)", transition: "all 0.8s ease-out" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              What is TRON Energy?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Understanding the power behind fast, cost-efficient transactions on the TRON network
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Battery,
                title: "Energy Resource",
                description: "Energy is required to execute smart contracts and transfer TRC-20 tokens like USDT on the TRON blockchain",
              },
              {
                icon: Rocket,
                title: "Cost Efficiency",
                description: "Instead of burning TRX for each transaction, rent energy and save up to 80% on transaction fees",
              },
              {
                icon: Shield,
                title: "Network Stability",
                description: "Energy ensures smooth transaction processing without network congestion or delays",
              },
            ].map((item, index) => (
              <div key={index} className="glass rounded-2xl p-8 text-center transition-smooth hover:scale-105 hover:glow-secondary">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="glass rounded-3xl p-10 space-y-6">
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <HelpCircle className="w-8 h-8 text-primary" />
              Frequently Asked Questions
            </h3>
            
            <div className="space-y-6">
              {[
                {
                  q: "How much energy do I need?",
                  a: "For a standard USDT transfer: 65,000 energy if the receiving wallet already has USDT, or 131,000 energy if it's their first USDT transaction.",
                },
                {
                  q: "How long does energy rental last?",
                  a: "You can choose rental periods from 1 hour up to 7 days, depending on your transaction needs.",
                },
                {
                  q: "Is renting energy safe?",
                  a: "Absolutely! Beavor is a non-custodial service. We never have access to your private keys or funds. Energy is delivered directly to your wallet.",
                },
                {
                  q: "What are the payment methods?",
                  a: "Currently, we accept TRX (Tron) as payment for energy rental. More payment options coming soon!",
                },
              ].map((faq, index) => (
                <div key={index} className="border-b border-border/30 pb-6 last:border-0">
                  <h4 className="text-lg font-semibold mb-3">{faq.q}</h4>
                  <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center glass rounded-3xl p-16 glow-primary">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Save on Your USDT Transfers?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Join thousands of users who are already saving up to 80% with Beavor Energy
          </p>
          <button className="px-10 py-5 rounded-2xl bg-gradient-to-r from-primary to-secondary font-semibold text-xl glow-primary transition-smooth hover:scale-105">
            Start Renting Energy
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-border/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                BEAVOR ENERGY
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                © 2024 Beavor Energy. All rights reserved.
              </p>
            </div>
            
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-smooth">Terms</a>
              <a href="#" className="hover:text-primary transition-smooth">Privacy</a>
              <a href="#" className="hover:text-primary transition-smooth">Support</a>
              <a href="#" className="hover:text-primary transition-smooth">Docs</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
