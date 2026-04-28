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

// Service id → image extension map. PNGs are AI-generated, JPGs are stock photography.
const PNG_SERVICES = new Set([
  "facial-anti-age", "facial-control-acne", "facial-despigmentante", "facial-glow",
  "facial-oxigenante", "facial-sensitive", "higiene-facial-esencial", "hollywood-peel",
  "limpieza-facial-plus", "microdermoabrasion",
]);
const getServiceImage = (id: string) =>
  `/images/services/${id}.${PNG_SERVICES.has(id) ? "png" : "jpg"}`;

// WhatsApp contact details
const WHATSAPP_NUMBER = "528180883683";
const WHATSAPP_DEFAULT_MSG = "Hola, me interesa agendar una cita en Pardo de Piel";
const buildWhatsAppLink = (msg: string = WHATSAPP_DEFAULT_MSG) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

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
              asChild
              variant="outline" 
              className="hidden md:inline-flex border-secondary/30 text-secondary hover:bg-secondary hover:text-white rounded-none tracking-widest text-xs uppercase px-6"
            >
              <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                Agenda tu cita
              </a>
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
                asChild
                className="mt-8 bg-secondary text-white hover:bg-primary rounded-none tracking-widest text-sm uppercase px-8 py-6 w-full max-w-xs"
              >
                <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  Agenda tu cita
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 pt-24 md:pt-32">
        {/* HERO */}
        <section className="relative py-16 md:py-24 px-6 lg:min-h-[85vh] flex items-center">
          <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background pointer-events-none"></div>

          <div className="container max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1"
              >
                <motion.span
                  variants={fadeInUp}
                  className="text-secondary text-xs tracking-[0.3em] uppercase font-medium mb-6 block"
                >
                  Menú de Servicios · Edición 2026
                </motion.span>

                <motion.h1
                  variants={fadeInUp}
                  className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.05] tracking-tight mb-8"
                >
                  Ciencia estética{" "}
                  <span className="italic text-secondary font-light">al servicio de tu bienestar.</span>
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="text-lg md:text-xl text-foreground/80 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-12 font-light"
                >
                  Cuidado especializado para una piel sana, luminosa y equilibrada.
                  Nuestros protocolos fusionan precisión científica con una profunda experiencia sensorial.
                </motion.p>

                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-6">
                  <Button
                    onClick={() => scrollToSection(categories[0].id)}
                    className="bg-primary text-white hover:bg-secondary rounded-none tracking-widest text-xs uppercase px-8 py-6 h-auto w-full sm:w-auto"
                  >
                    Descubrir Menú
                  </Button>
                  <button
                    onClick={() => scrollToSection(categories[0].id)}
                    className="text-sm tracking-widest uppercase text-primary/70 hover:text-secondary transition-colors flex items-center gap-2"
                  >
                    33 Rituales <ArrowRight size={14} />
                  </button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 order-1 lg:order-2 relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <div className="absolute -top-3 -left-3 right-6 bottom-6 border border-secondary/40 z-0"></div>
                  <img
                    src="/images/hero.png"
                    alt="Ritual de cuidado facial Pardo de Piel"
                    className="relative z-10 w-full h-full object-cover shadow-2xl"
                  />
                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-primary/30 via-transparent to-transparent pointer-events-none"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* INTRO STRIP */}
        <section className="border-y border-border/50 py-12 px-6 bg-card/30">
          <div className="container max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "33", label: "Rituales únicos" },
              { num: "04", label: "Colecciones" },
              { num: "01", label: "Visión holística" },
              { num: "∞", label: "Bienestar" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-serif text-secondary mb-2">{stat.num}</div>
                <div className="text-[11px] tracking-widest uppercase text-foreground/60 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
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
              <motion.div variants={fadeInUp} className="mb-12">
                <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-end">
                  <div className={`md:col-span-7 text-center md:text-left ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                    <span className="text-secondary text-sm tracking-[0.2em] uppercase font-medium mb-3 block">
                      Colección {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary mb-4 leading-tight">
                      {category.name}
                    </h2>
                    <p className="text-foreground/70 text-lg max-w-2xl mx-auto md:mx-0 font-light">
                      {category.subtitle}
                    </p>
                    <div className="mt-6 flex items-center gap-3 justify-center md:justify-start">
                      <span className="h-px w-12 bg-secondary/60"></span>
                      <span className="text-xs uppercase tracking-widest text-foreground/50 font-medium">
                        {category.services.length} {category.services.length === 1 ? 'Ritual' : 'Rituales'}
                      </span>
                    </div>
                  </div>
                  {category.image && (
                    <div className={`md:col-span-5 ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent pointer-events-none"></div>
                      </div>
                    </div>
                  )}
                </div>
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
                        <div className="mb-8 -mx-2 md:-mx-6 overflow-hidden">
                          <div className="relative aspect-[16/7] overflow-hidden">
                            <img
                              src={getServiceImage(service.id)}
                              alt={service.name}
                              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-[1.04]"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-primary/5 to-transparent pointer-events-none"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                              <span className="text-[10px] tracking-[0.3em] uppercase text-white/80 font-medium block mb-2">
                                Ritual {String(sIdx + 1).padStart(2, '0')}
                              </span>
                              <h4 className="text-xl md:text-2xl font-serif italic text-white/95 leading-tight max-w-xl">
                                {service.tagline}
                              </h4>
                            </div>
                          </div>
                        </div>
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
              asChild
              variant="outline"
              className="border-secondary/50 text-secondary hover:bg-secondary hover:text-white rounded-none tracking-widest text-xs uppercase px-8 py-6 h-auto"
            >
              <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                Agenda tu cita · Citas personalizadas
              </a>
            </Button>
          </div>
          
          <div className="pt-16 border-t border-primary-foreground/10 text-xs tracking-widest text-primary-foreground/40 uppercase">
            <p>© {new Date().getFullYear()} Pardo de Piel. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <motion.a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 group flex items-center gap-3"
      >
        <span className="hidden md:inline-block bg-primary text-primary-foreground text-[11px] tracking-widest uppercase font-medium px-4 py-2 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          Agenda tu cita
        </span>
        <span className="relative flex items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping"></span>
          <span className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] shadow-2xl ring-4 ring-white/40 hover:bg-[#1ebe5a] transition-colors">
            <svg viewBox="0 0 32 32" className="w-7 h-7 md:w-8 md:h-8 fill-white" aria-hidden="true">
              <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.42-1.39.114-.345.114-.73.07-1.087-.114-.244-.286-.358-.53-.474-.456-.172-.844-.43-1.346-.6Zm-2.4 8.578c-2.835 0-5.628-1.245-7.578-3.31a8.05 8.05 0 0 1-.71-.83c-1.17-1.612-1.794-3.595-1.79-5.61 0-5.555 4.526-10.07 10.082-10.07 5.556 0 10.082 4.515 10.082 10.07 0 5.555-4.526 10.07-10.082 10.07h-.004v-.32Zm0-21.785c-6.49 0-11.78 5.244-11.78 11.728-.005 2.34.677 4.628 1.965 6.59L4.74 28l5.81-1.61a11.7 11.7 0 0 0 6.16 1.762h.004c6.49 0 11.794-5.243 11.794-11.728 0-3.124-1.218-6.06-3.43-8.27a11.7 11.7 0 0 0-8.36-3.456h-.01Z"></path>
            </svg>
          </span>
        </span>
      </motion.a>
    </div>
  );
}
