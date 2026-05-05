/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, Star, Info, Mail, Instagram, Twitter, Menu, X, ArrowRight, Quote } from "lucide-react";
import { getDailyWisdom } from "./services/geminiService";

// --- Components ---

const CONTACT_INFO = {
  email: "AMORREALRJCUIDADORE@GMAIL.COM",
  phone: "21 98058-6303",
  whatsappLink: "https://wa.me/5521980586303"
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-brand-dark">
        <div className="flex items-center gap-2 cursor-pointer">
          <Heart className={`w-6 h-6 ${scrolled ? "text-brand-savage" : "text-white"}`} fill={scrolled ? "#2E4A3F" : "none"} />
          <span className={`font-serif text-2xl font-bold tracking-tight ${scrolled ? "text-brand-dark" : "text-white"}`}>Amor Real RJ</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          {["Início", "Serviços", "Diferenciais", "Depoimentos"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(" ", "-")}`} 
              className={`text-sm font-medium uppercase tracking-widest hover:text-brand-savage transition-colors ${scrolled ? "text-brand-dark" : "text-white"}`}
            >
              {item}
            </a>
          ))}
          <a 
            href={CONTACT_INFO.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className={`px-6 py-2 rounded-full font-serif italic font-medium transition-all ${scrolled ? "bg-brand-savage text-white hover:bg-brand-forest" : "bg-white text-brand-dark hover:bg-brand-cream"}`}
          >
            Solicite Orçamento
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className={scrolled ? "text-brand-dark" : "text-white"} /> : <Menu className={scrolled ? "text-brand-dark" : "text-white"} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-brand-cream overflow-hidden"
          >
            <div className="flex flex-col gap-6 p-10 items-center">
              {["Início", "Serviços", "Diferenciais", "Depoimentos"].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-lg font-serif font-medium text-brand-dark" onClick={() => setIsOpen(false)}>{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="início" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1581578731522-7455051462c4?auto=format&fit=crop&q=80&w=2000" 
          alt="Elderly care" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-brand-dark/80" />
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="inline-block text-white/80 uppercase tracking-[0.3em] font-sans text-xs mb-4">Cuidado Especializado no Rio de Janeiro</span>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif text-white leading-none mb-8">
            O Cuidado que <br />
            <span className="italic font-normal">Sua Família</span> Merece
          </h1>
          <p className="text-white/80 font-sans text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            Especialistas em cuidadores de idosos e acompanhamento pós-cirúrgico. Segurança, carinho e profissionalismo no conforto do seu lar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-brand-savage text-white px-10 py-4 rounded-full font-serif text-xl hover:bg-brand-forest transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-brand-savage/20">
              Solicitar Cuidador
            </button>
            <button className="text-white border border-white/30 backdrop-blur-sm px-10 py-4 rounded-full font-serif text-xl hover:bg-white/10 transition-colors">
              Falar com Consultor
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-12 bg-gradient-to-b from-white/10 to-white" />
      </div>
    </section>
  );
};

const Mission = () => {
  const cards = [
    { title: "Idosos", icon: <Heart className="w-8 h-8" />, desc: "Acompanhamento diário para idosos, focando em bem-estar físico, mental e social." },
    { title: "Pós-Cirúrgico", icon: <Star className="w-8 h-8" />, desc: "Cuidados técnicos e suporte na recuperação pós-operatória para uma reabilitação segura." },
    { title: "Humanização", icon: <MessageCircle className="w-8 h-8" />, desc: "Mais que assistência, oferecemos companhia e empatia em cada atendimento." }
  ];

  return (
    <section id="serviços" className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-5xl md:text-6xl font-serif text-brand-dark leading-tight mb-8">
              Referência em <span className="italic font-normal">atendimento domiciliar</span> no RJ.
            </h2>
            <p className="text-brand-dark/70 font-sans text-lg leading-relaxed mb-6 font-light">
              A Amor Real RJ nasceu da necessidade de um cuidado mais humano e profissional. Selecionamos rigorosamente nossos cuidadores para garantir que seu ente querido receba a melhor assistência possível.
            </p>
            <ul className="space-y-4 mb-8">
              {["Cuidadores treinados", "Monitoramento 24h", "Apoio hospitalar e doméstico", "Relatórios de rotina"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-brand-dark/80 font-medium">
                  <div className="w-1.5 h-1.5 bg-brand-savage rounded-full" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative group">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=1000" 
                alt="Caregiver helping senior" 
                className="w-full aspect-square md:aspect-video object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-savage p-10 rounded-full text-white shadow-xl hidden md:block">
              <Star className="w-10 h-10 mb-2" />
              <div className="font-serif italic text-xl">Cuidado Real</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2rem] border border-brand-savage/10 shadow-sm"
            >
              <div className="text-brand-savage mb-6">{card.icon}</div>
              <h3 className="text-2xl font-serif text-brand-dark mb-4">{card.title}</h3>
              <p className="text-brand-dark/60 font-sans font-light leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DailyWisdom = () => {
  const [wisdom, setWisdom] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await getDailyWisdom();
      setWisdom(res);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-savage/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="text-brand-savage uppercase tracking-widest text-xs font-bold mb-6 block">Sabedoria do Dia</span>
        <div className="relative">
          <Quote className="absolute -top-10 -left-6 w-12 h-12 text-brand-savage/10" />
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-32 flex items-center justify-center"
              >
                <div className="w-6 h-6 border-2 border-brand-savage border-t-transparent rounded-full animate-spin" />
              </motion.div>
            ) : (
              <motion.h3 
                key="wisdom"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl font-serif text-brand-dark italic leading-relaxed"
              >
                "{wisdom}"
              </motion.h3>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-12 flex justify-center gap-4">
          <div className="h-px w-12 bg-brand-savage/30 mt-3" />
          <p className="text-brand-dark/40 font-serif lowercase italic text-lg">Amor Real AI</p>
          <div className="h-px w-12 bg-brand-savage/30 mt-3" />
        </div>
      </div>
    </section>
  );
};

const Stories = () => {
  return (
    <section id="depoimentos" className="py-24 bg-brand-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-serif mb-6 leading-none">Vidas Transformadas</h2>
            <p className="text-white/60 font-sans font-light text-lg">Confiança e tranquilidade para as famílias. Histórias de quem encontrou na Amor Real RJ a segurança de um cuidado dedicado.</p>
          </div>
          <button className="flex items-center gap-2 text-brand-savage font-serif text-xl group underline-offset-8 hover:underline">
            Ver todas histórias <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { img: "https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=600", name: "Família Oliveira", story: "O suporte pós-cirúrgico para minha mãe foi impecável. A cuidadora não foi apenas profissional, mas um anjo em nossa casa." },
            { img: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=600", name: "Dona Maria Helena", story: "Encontrei companhia e segurança nas minhas caminhadas diárias. Me sinto muito mais independente agora." },
            { img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600", name: "Ricardo Santos", story: "Excelente agência em termos de logística e prontidão. O acompanhamento 24h nos deu a paz que precisávamos." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden mb-6 relative">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <p className="text-sm font-sans font-light italic">Ler depoimento completo</p>
                </div>
              </div>
              <h4 className="text-2xl font-serif mb-2">{item.name}</h4>
              <p className="text-white/50 font-sans font-light text-sm line-clamp-2 leading-relaxed">{item.story}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-cream py-20 border-t border-brand-savage/10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Heart className="w-6 h-6 text-brand-savage" fill="#2E4A3F" />
            <span className="font-serif text-3xl font-bold text-brand-dark">Amor Real RJ</span>
          </div>
          <p className="text-brand-dark/50 max-w-sm font-sans font-light leading-relaxed mb-6">
            Dedicados a oferecer o melhor cuidado domiciliar no Rio de Janeiro. Segurança e carinho para quem mais importa para você.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-brand-dark/70 font-sans text-sm">
              <Mail className="w-4 h-4 text-brand-savage" />
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-savage transition-colors">{CONTACT_INFO.email}</a>
            </div>
            <div className="flex items-center gap-3 text-brand-dark/70 font-sans text-sm">
              <MessageCircle className="w-4 h-4 text-brand-savage" />
              <a href={CONTACT_INFO.whatsappLink} className="hover:text-brand-savage transition-colors">{CONTACT_INFO.phone}</a>
            </div>
          </div>
        </div>
        <div>
          <h5 className="font-serif text-xl text-brand-dark mb-6">Serviços</h5>
          <ul className="flex flex-col gap-3 text-brand-dark/60 font-sans font-light text-sm">
            <li>Cuidado de Idosos</li>
            <li>Pós-Cirúrgico</li>
            <li>Acompanhamento Hospitalar</li>
            <li>Monitoramento 24h</li>
          </ul>
        </div>
        <div>
          <h5 className="font-serif text-xl text-brand-dark mb-6">Área de Atuação</h5>
          <p className="text-brand-dark/50 text-sm font-sans font-light leading-relaxed">
            Atendemos em todo o Rio de Janeiro, levando qualidade de vida e cuidado profissional até o seu lar.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-brand-savage/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-brand-dark/30 text-xs uppercase tracking-widest font-sans font-bold">© 2026 Amor Real RJ. Todos direitos reservados.</p>
        <div className="flex gap-6 text-brand-dark/40">
          <Instagram className="w-5 h-5 cursor-pointer hover:text-brand-savage transition-colors" />
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-white selection:bg-brand-savage selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <DailyWisdom />
        <Stories />
        
        {/* Call to action section */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto bg-brand-savage rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-serif mb-8">Tranquilidade para sua família hoje.</h2>
              <p className="text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto text-white/90">
                Entre em contato para uma avaliação gratuita das necessidades do seu ente querido e descubra como podemos ajudar.
              </p>
              <a 
                href={CONTACT_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-white text-brand-savage px-12 py-5 rounded-full font-serif text-2xl hover:bg-brand-cream transition-all shadow-xl shadow-black/10"
              >
                Falar pelo WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      
      {/* Dynamic Cursor / floating elements could go here */}
    </div>
  );
}
