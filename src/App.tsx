/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Scale, 
  Gavel, 
  Users, 
  Clock, 
  ShieldCheck, 
  Globe, 
  CheckCircle2, 
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { GREEK_CONTENT, ENGLISH_CONTENT } from './constants';
import { Language, Content } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('el');
  const [content, setContent] = useState<Content>(GREEK_CONTENT);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setContent(lang === 'el' ? GREEK_CONTENT : ENGLISH_CONTENT);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => setLang(prev => prev === 'el' ? 'en' : 'el');

  return (
    <div className="min-h-screen flex flex-col selection:bg-forest-light selection:text-soft-beige overflow-x-hidden">
      {/* Background Texture Overlay */}
      <div className="fixed inset-0 bg-texture pointer-events-none z-0" />

      {/* Navigation */}
      <nav id="navbar" className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-soft-beige/90 backdrop-blur-md border-b border-forest-green/10 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-forest-green">ΑΘΑΝΑΣΙΑ ΤΣΑΜΗ</span>
            <span className="text-[10px] md:text-xs tracking-[0.2em] font-medium opacity-70 uppercase pl-1">{content.nav.home}</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {[
              { id: 'expertise', label: content.nav.expertise },
              { id: 'about', label: content.nav.about },
              { id: 'approach', label: content.approach.title },
              { id: 'contact', label: content.nav.contact }
            ].map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`} 
                className="text-sm font-medium hover:text-forest-light transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-forest-green transition-all group-hover:w-full" />
              </a>
            ))}
            
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 px-3 py-1.5 border border-forest-green/20 rounded-full hover:bg-forest-green hover:text-soft-beige transition-all text-xs font-bold"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang.toUpperCase()}
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-4">
            <button onClick={toggleLang} className="text-xs font-bold border border-forest-green/20 px-2 py-1 rounded">
              {lang.toUpperCase()}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-1">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-soft-beige flex flex-col items-center justify-center gap-8 pt-20"
          >
            <a href="#expertise" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">{content.nav.expertise}</a>
            <a href="#approach" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">{content.approach.title}</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">{content.nav.contact}</a>
            <a href="tel:6980904591" className="bg-forest-green text-soft-beige px-8 py-3 rounded-full flex items-center gap-2">
              <Phone className="w-5 h-5" /> 6980904591
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="relative min-h-[90vh] flex flex-col justify-center pt-24 px-6">
          <div className="max-w-4xl mx-auto text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block py-1.5 px-4 bg-forest-green/10 text-forest-green rounded-full text-xs font-bold tracking-widest uppercase mb-6">
                Ioannina Legal Services
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-8 text-forest-green">
                {content.hero.title}
              </h1>
              <p className="text-xl md:text-2xl text-forest-green/70 font-light mb-12 max-w-2xl leading-relaxed">
                {content.hero.subtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="tel:6980904591"
                  className="w-full sm:w-auto bg-forest-green text-soft-beige px-10 py-5 rounded-sm text-lg font-bold flex items-center justify-center gap-3 shadow-xl hover:shadow-forest-green/20 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  {content.hero.cta}
                </motion.a>
                
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="w-2.5 h-2.5 rounded-full bg-legal-gold" />
                    ))}
                  </div>
                  <span className="text-sm font-medium opacity-60 italic">"5/5 Exceptional Service"</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stoa Orfea Landmark Ref */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            className="absolute bottom-10 right-10 hidden lg:block"
          >
            <div className="flex items-center gap-3 transform rotate-90 origin-right">
              <div className="w-12 h-[1px] bg-forest-green" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Stoa Orfea • Ioannina</span>
            </div>
          </motion.div>
        </section>

        {/* Availability Banner */}
        <section className="bg-forest-green text-soft-beige py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-white/10 rounded-full border border-white/20">
                <Clock className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold mb-1">{content.availability.title}</h3>
                <p className="opacity-80 max-w-md">{content.availability.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold opacity-70 group cursor-default">
              <span className="flex h-2 w-2 rounded-full bg-green-400 group-hover:animate-ping" />
              {content.availability.label}
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section id="expertise" className="py-24 px-6 bg-white/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">{content.expertise.title}</h2>
              <div className="w-24 h-1.5 bg-forest-green mx-auto mb-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="relative">
                <div className="absolute -top-3 left-6 z-10 bg-legal-gold text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  {lang === 'el' ? 'Κορυφαία Εξειδίκευση' : 'Top Specialization'}
                </div>
                <ExpertiseCard 
                  icon={<Scale className="w-10 h-10" />}
                  title={content.expertise.immigration.title}
                  desc={content.expertise.immigration.desc}
                  delay={0.1}
                />
              </div>
              <ExpertiseCard 
                icon={<Gavel className="w-10 h-10" />}
                title={content.expertise.criminal.title}
                desc={content.expertise.criminal.desc}
                delay={0.2}
              />
              <ExpertiseCard 
                icon={<Users className="w-10 h-10" />}
                title={content.expertise.family.title}
                desc={content.expertise.family.desc}
                delay={0.3}
              />
            </div>
          </div>
        </section>

        {/* Profile / About Section */}
        <section id="about" className="py-24 px-6 bg-texture">
          <div className="max-w-7xl mx-auto">
             <div className="bg-white/50 backdrop-blur-sm p-12 md:p-20 rounded-sm border border-forest-green/10 legal-card-shadow">
                <div className="max-w-3xl">
                  <span className="text-xs font-bold tracking-[0.3em] uppercase opacity-50 mb-4 block">Attorney at Law</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">{lang === 'el' ? 'Αθανασία Τσάμη' : 'Athanasia Tsami'}</h2>
                  <p className="text-xl leading-relaxed text-forest-green/80 italic mb-8">
                    {lang === 'el' 
                      ? 'Μέλος του Δικηγορικού Συλλόγου Ιωαννίνων, με πολυετή εμπειρία στην υπεράσπιση των δικαιωμάτων των πολιτών και των αλλοδαπών.' 
                      : 'Member of the Ioannina Bar Association, with years of experience in defending the rights of citizens and foreign nationals.'}
                  </p>
                  <div className="h-[1px] w-full bg-forest-green/10 mb-8" />
                  <p className="leading-relaxed opacity-70 mb-8">
                    {lang === 'el' 
                      ? 'Το γραφείο μας στην ιστορική Στοά Ορφέα των Ιωαννίνων δημιουργήθηκε με μια βασική αρχή: τη δημιουργία ενός ασφαλούς περιβάλλοντος για κάθε άνθρωπο που αναζητά νομική καθοδήγηση. Ειδικευόμαστε σε υποθέσεις που απαιτούν λεπτούς χειρισμούς, ταχύτητα και απόλυτη νομική κατάρτιση, προσφέροντας μια ανθρωποκεντρική προσέγγιση που λείπει από το παραδοσιακό δικηγορικό μοντέλο.' 
                      : 'Our office in the historic Stoa Orfea of Ioannina was created with one core principle: creating a safe environment for every person seeking legal guidance. We specialize in cases that require delicate handling, speed, and absolute legal training, offering a human-centric approach absent from the traditional legal model.'}
                  </p>
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">14+</span>
                      <span className="text-[10px] uppercase tracking-tighter opacity-50">Verified Reviews</span>
                    </div>
                    <div className="w-[1px] h-8 bg-forest-green/10" />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">5.0</span>
                      <span className="text-[10px] uppercase tracking-tighter opacity-50">Client Rating</span>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </section>

        {/* Approach Section */}
        <section id="approach" className="py-24 px-6 flex flex-col items-center">
          <div className="max-w-5xl w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                  {content.approach.title}
                </h2>
                <div className="space-y-8">
                  {content.approach.steps.map((step, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-6 items-start"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-full border border-forest-green/20 flex items-center justify-center text-forest-green font-bold bg-white">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-xl mb-2">{step.title}</h4>
                        <p className="text-forest-green/70 leading-relaxed">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square bg-forest-green rounded-2xl flex flex-col items-center justify-center p-12 text-soft-beige text-center shadow-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-texture opacity-20" />
                  <ShieldCheck className="w-24 h-24 mb-8 text-white/50 group-hover:scale-110 transition-transform duration-500" />
                  <h3 className="text-3xl font-serif mb-4 italic">"{content.availability.label}"</h3>
                  <div className="flex flex-col gap-2 opacity-80 text-sm">
                    <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Professional Integrity</span>
                    <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Immediate Communication</span>
                    <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Decisive Defense</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ - Simple Contextual Section */}
        <section id="faq" className="py-24 px-6 bg-forest-green text-soft-beige rounded-t-[3rem]">
          <div className="max-w-3xl mx-auto text-center">
             <h2 className="text-3xl font-serif mb-16 underline decoration-white/20 underline-offset-8 italic">
              {lang === 'el' ? 'Συχνές Ερωτήσεις' : 'Frequently Asked Questions'}
             </h2>
             <div className="space-y-12 text-left">
               <FAQItem 
                q={lang === 'el' ? 'Πώς μπορώ να κλείσω ραντεβού;' : 'How can I schedule a meeting?'}
                a={lang === 'el' ? 'Επικοινωνήστε απευθείας στο κινητό 6980904591 για άμεση οργάνωση ραντεβού.' : 'Call 6980904591 directly to instantly organize a meeting.'}
               />
               <FAQItem 
                q={lang === 'el' ? 'Το γραφείο αναλαμβάνει υποθέσεις εκτός Ιωαννίνων;' : 'Does the office handle cases outside Ioannina?'}
                a={lang === 'el' ? 'Ναι, εκπροσωπούμε πελάτες σε όλη την Ήπειρο και την Ελλάδα, ειδικά σε θέματα Μεταναστευτικού Δικαίου.' : 'Yes, we represent clients throughout Epirus and Greece, especially in Immigration Law cases.'}
               />
               <FAQItem 
                q={lang === 'el' ? 'Σε ποιες γλώσσες παρέχετε υποστήριξη;' : 'In what languages do you provide support?'}
                a={lang === 'el' ? 'Παρέχουμε πλήρη νομική υποστήριξη σε Ελληνικά και Αγγλικά.' : 'We provide full legal support in Greek and English.'}
               />
             </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-soft-beige pt-24 pb-12 px-6 border-t border-forest-green/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <span className="font-serif text-2xl font-bold text-forest-green">ΑΘΑΝΑΣΙΑ ΤΣΑΜΗ</span>
              <p className="mt-4 text-sm opacity-60 leading-relaxed uppercase tracking-widest">
                Legal Excellence & Commitment
              </p>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 flex items-center gap-2"><MapPin className="w-4 h-4" /> {lang === 'el' ? 'Διεύθυνση' : 'Address'}</h5>
              <p className="opacity-70 text-sm leading-loose">
                {content.footer.location}<br />
                Ιωάννινα, 45221
              </p>
            </div>

            <div>
              <h5 className="font-bold mb-6 flex items-center gap-2"><Phone className="w-4 h-4" /> {lang === 'el' ? 'Επικοινωνία' : 'Contact'}</h5>
              <a href="tel:6980904591" className="text-xl font-bold hover:text-forest-light transition-colors">
                {content.footer.phone}
              </a>
              <p className="mt-2 opacity-60 text-xs">Direct Line | Viber | WhatsApp</p>
            </div>

            <div className="flex flex-col gap-4">
              <a href="tel:6980904591" className="bg-forest-green text-soft-beige text-center py-4 rounded-sm font-bold shadow-lg">
                CALL NOW
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-forest-green/10 opacity-50 text-[10px] uppercase tracking-widest font-bold">
            <p>© {new Date().getFullYear()} {content.footer.rights}</p>
            <div className="flex gap-8">
              <span>Member of IDI (Ioannina Bar)</span>
              <span>Ioannina, Greece</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent CTA Social Proof (Not a booking system, just a floating trust button) */}
      <motion.a
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        href="tel:6980904591"
        className="fixed bottom-8 right-8 z-50 bg-forest-green text-soft-beige p-5 rounded-full shadow-2xl md:hidden flex items-center justify-center"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
    </div>
  );
}

function ExpertiseCard({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-soft-beige p-10 rounded-sm border border-forest-green/5 legal-card-shadow flex flex-col h-full hover:border-forest-green/20 transition-all group"
    >
      <div className="mb-8 text-forest-green group-hover:scale-110 transition-transform duration-300 transform-gpu">
        {icon}
      </div>
      <h3 className="text-2xl font-serif font-bold mb-4">{title}</h3>
      <p className="text-forest-green/70 leading-relaxed mb-6">{desc}</p>
      <div className="mt-auto pt-4 flex items-center gap-2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
         <span>READ MORE</span>
         <ChevronDown className="w-3 h-3 -rotate-90" />
      </div>
    </motion.div>
  );
}

function FAQItem({ q, a }: { q: string, a: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 pb-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-xl font-serif hover:opacity-80 transition-opacity gap-4"
      >
        <span className="text-left">{q}</span>
        <ChevronDown className={`flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 opacity-70 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
