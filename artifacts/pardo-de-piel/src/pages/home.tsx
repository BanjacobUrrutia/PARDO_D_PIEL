import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, Category, Service } from "@/data/services";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import { Link } from "wouter";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground font-sans selection:bg-secondary selection:text-white">
      {/* HEADER */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent ${
          isScrolled ? "bg-background/95 backdrop-blur-md border-border/50 shadow-sm py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="w-1/3">
            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {categories.map((cat) => (
                <button 
                  key={cat.id} 
                  onClick={() => scrollToSection(cat.id)}
                  className="text-sm font-medium tracking-wide text-foreground/70 hover:text-secondary transition-colors"
                >
                  {cat.name}
                </button>
              ))}
            </nav>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden text-foreground hover:text-secondary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <div className="w-1/3 flex justify-center">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <img 
                src="/pardo-logo.png" 
                alt="Pardo de Piel" 
                className={`transition-all duration-500 object-contain ${isScrolled ? "h-12" : "h-16 md:h-20"}`} 
              />
            </button>
          </div>

          <div className="w-1/3 flex justify-end">
            <Button 
              variant="outline" 
              className="hidden md:inline-flex border-secondary/30 text-secondary hover:bg-secondary hover:text-white rounded-none tracking-widest text-xs uppercase px-6"
            >
              Agenda tu cita
            </Button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-6 pb-6 flex flex-col"
          >
            <div className="flex-1 flex flex-col justify-center items-center gap-8">
              {categories.map((cat) => (
                <button 
                  key={cat.id} 
                  onClick={() => scrollToSection(cat.id)}
                  className="text-2xl font-serif text-foreground hover:text-secondary transition-colors"
                >
                  {cat.name}
                </button>
              ))}
              <Button 
                className="mt-8 bg-secondary text-white hover:bg-primary rounded-none tracking-widest text-sm uppercase px-8 py-6 w-full max-w-xs"
              >
                Agenda tu cita
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 pt-24 md:pt-32">
        {/* HERO */}
        <section className="relative py-20 md:py-32 px-6 lg:min-h-[80vh] flex items-center justify-center">
          <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background pointer-events-none"></div>
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="container max-w-4xl mx-auto text-center relative z-10"
          >
            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary leading-tight tracking-tight mb-6"
            >
              Ciencia estética <br/>
              <span className="italic text-secondary font-light">al servicio de tu bienestar.</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed mb-12 font-light"
            >
              Cuidado especializado para una piel sana, luminosa y equilibrada. 
              Nuestros protocolos fusionan precisión científica con una profunda experiencia sensorial.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button 
                onClick={() => scrollToSection(categories[0].id)}
                className="bg-primary text-white hover:bg-secondary rounded-none tracking-widest text-xs uppercase px-8 py-6 h-auto w-full sm:w-auto"
              >
                Descubrir Menú
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* MENU / CATEGORIES */}
        <div className="container max-w-5xl mx-auto px-6 pb-32">
          {categories.map((category, idx) => (
            <motion.section 
              key={category.id} 
              id={category.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className={`pt-24 ${idx !== 0 ? 'mt-12 border-t border-border/60' : ''}`}
            >
              <motion.div variants={fadeInUp} className="mb-16 text-center md:text-left">
                <span className="text-secondary text-sm tracking-[0.2em] uppercase font-medium mb-3 block">
                  Colección {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">
                  {category.name}
                </h2>
                <p className="text-foreground/70 text-lg max-w-2xl font-light">
                  {category.subtitle}
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-card border border-card-border shadow-sm p-4 md:p-8">
                <Accordion type="single" collapsible className="w-full">
                  {category.services.map((service, sIdx) => (
                    <AccordionItem 
                      key={service.id} 
                      value={service.id}
                      className="border-b border-border/40 last:border-0"
                    >
                      <AccordionTrigger className="hover:no-underline py-6 px-2 hover:bg-muted/30 transition-colors group">
                        <div className="flex flex-col text-left items-start gap-1 w-full pr-4">
                          <h3 className="text-xl md:text-2xl font-serif text-primary group-hover:text-secondary transition-colors">
                            {service.name}
                          </h3>
                          <span className="text-sm text-foreground/60 font-light italic">
                            {service.tagline}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-2 pb-8 pt-2">
                        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
                          <div className="md:col-span-7 space-y-6">
                            <div className="space-y-4 text-foreground/80 font-light leading-relaxed">
                              <p className="text-base">{service.description}</p>
                            </div>
                            
                            {service.benefits && service.benefits.length > 0 && (
                              <div className="pt-4">
                                <h4 className="text-xs uppercase tracking-widest text-primary font-semibold mb-4 border-b border-border/40 pb-2">Beneficios</h4>
                                <ul className="space-y-3">
                                  {service.benefits.map((benefit, bIdx) => (
                                    <li key={bIdx} className="flex items-start gap-3 text-sm text-foreground/80">
                                      <span className="text-secondary mt-1 text-xs">✦</span>
                                      <span className="font-light">{benefit}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {service.protocol && service.protocol.length > 0 && (
                              <div className="pt-4">
                                <h4 className="text-xs uppercase tracking-widest text-primary font-semibold mb-4 border-b border-border/40 pb-2">Protocolo</h4>
                                <ol className="space-y-4">
                                  {service.protocol.map((step, pIdx) => (
                                    <li key={pIdx} className="flex items-start gap-4 text-sm text-foreground/80">
                                      <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full border border-secondary/40 text-secondary text-[10px] mt-0.5">
                                        {pIdx + 1}
                                      </span>
                                      <span className="font-light leading-relaxed">{step}</span>
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}
                          </div>
                          
                          <div className="md:col-span-5">
                            <div className="bg-background/50 border border-border/40 p-6 space-y-6">
                              {service.ideal && (
                                <div>
                                  <h5 className="text-[10px] uppercase tracking-widest text-foreground/50 font-semibold mb-1">Perfil Ideal</h5>
                                  <p className="text-sm font-light text-primary">{service.ideal}</p>
                                </div>
                              )}
                              
                              {service.duration && (
                                <div>
                                  <h5 className="text-[10px] uppercase tracking-widest text-foreground/50 font-semibold mb-1">Duración</h5>
                                  <p className="text-sm font-light text-primary">{service.duration}</p>
                                </div>
                              )}

                              {service.sessions && (
                                <div>
                                  <h5 className="text-[10px] uppercase tracking-widest text-foreground/50 font-semibold mb-1">Sesiones Recomendadas</h5>
                                  <p className="text-sm font-light text-primary">{service.sessions}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            </motion.section>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-primary text-primary-foreground py-20 px-6 border-t border-secondary/20">
        <div className="container max-w-4xl mx-auto text-center space-y-12">
          <div className="flex justify-center mb-8">
            <img 
              src="/pardo-logo.png" 
              alt="Pardo de Piel" 
              className="h-20 opacity-80 mix-blend-screen grayscale" 
            />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground/90 max-w-2xl mx-auto leading-tight">
            "Cuidado especializado para una piel sana, luminosa y equilibrada."
          </h2>
          
          <div className="pt-8">
            <Button 
              variant="outline"
              className="border-secondary/50 text-secondary hover:bg-secondary hover:text-white rounded-none tracking-widest text-xs uppercase px-8 py-6 h-auto"
            >
              Agenda tu cita · Citas personalizadas
            </Button>
          </div>
          
          <div className="pt-16 border-t border-primary-foreground/10 text-xs tracking-widest text-primary-foreground/40 uppercase">
            <p>© {new Date().getFullYear()} Pardo de Piel. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
