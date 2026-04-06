/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Bolt, 
  ShieldCheck, 
  Layers, 
  ArrowRight, 
  PlayCircle, 
  CheckCircle2, 
  ChevronDown, 
  Globe, 
  Languages, 
  Share2,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900">LaunchKit AI</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Pricing', 'Blog', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-zinc-600 hover:text-indigo-600 transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-semibold text-zinc-600 hover:text-indigo-600 transition-colors px-4 py-2">
            Login
          </button>
          <button className="bg-indigo-600 text-white text-sm font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-zinc-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-zinc-100 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {['Features', 'Pricing', 'Blog', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-lg font-medium text-zinc-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <hr className="border-zinc-100" />
              <button className="text-left text-lg font-medium text-zinc-600 py-2">Login</button>
              <button className="bg-indigo-600 text-white font-bold py-4 rounded-xl">Get Started</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-white p-10 rounded-3xl border border-zinc-100 hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all group"
  >
    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
      <Icon className="w-7 h-7" />
    </div>
    <h3 className="text-xl font-bold text-zinc-900 mb-4">{title}</h3>
    <p className="text-zinc-500 leading-relaxed">{description}</p>
  </motion.div>
);

const PricingCard = ({ tier, price, features, highlighted = false }: { tier: string, price: string, features: string[], highlighted?: boolean }) => (
  <div className={`relative p-10 rounded-3xl transition-all duration-500 ${highlighted ? 'bg-white border-2 border-indigo-600 shadow-2xl scale-105 z-10' : 'bg-white border border-zinc-100 hover:shadow-xl'}`}>
    {highlighted && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
        Most Popular
      </div>
    )}
    <div className="mb-8">
      <h3 className={`text-lg font-bold mb-2 ${highlighted ? 'text-indigo-600' : 'text-zinc-500'}`}>{tier}</h3>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-black text-zinc-900">{price}</span>
        {price !== 'Custom' && <span className="text-zinc-400 font-medium">/mo</span>}
      </div>
    </div>
    <ul className="space-y-4 mb-10">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-3 text-sm text-zinc-600">
          <CheckCircle2 className={`w-4 h-4 ${highlighted ? 'text-indigo-600' : 'text-zinc-300'}`} />
          {f}
        </li>
      ))}
    </ul>
    <button className={`w-full py-4 rounded-xl font-bold transition-all ${highlighted ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700' : 'bg-zinc-50 text-zinc-900 hover:bg-zinc-100'}`}>
      {tier === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
    </button>
  </div>
);

const TestimonialCard = ({ quote, author, role, image }: { quote: string, author: string, role: string, image: string }) => (
  <div className="bg-zinc-50 p-8 rounded-3xl space-y-6 border border-transparent hover:border-zinc-200 transition-all">
    <p className="text-zinc-700 italic text-lg leading-relaxed">"{quote}"</p>
    <div className="flex items-center gap-4">
      <img src={image} alt={author} className="w-12 h-12 rounded-full object-cover ring-2 ring-white" referrerPolicy="no-referrer" />
      <div>
        <div className="font-bold text-zinc-900">{author}</div>
        <div className="text-xs text-zinc-500 font-medium">{role}</div>
      </div>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-zinc-100 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left font-bold text-zinc-900 py-4 group"
      >
        <span className="group-hover:text-indigo-600 transition-colors">{question}</span>
        <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-600' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-zinc-500 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          {/* Background Blobs */}
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-[120px] -z-10 opacity-50" />
          <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[100px] -z-10 opacity-50" />

          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-bold tracking-wider uppercase">
                <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-600 animate-pulse" />
                Now in Private Beta
              </div>
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-zinc-900 leading-[1.05]">
                Build AI Products <br />
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Faster Than Ever</span>
              </h1>
              <p className="text-xl text-zinc-500 max-w-xl leading-relaxed">
                Deploy production-ready LLM applications in minutes. Scalable infrastructure, neural guardrails, and vector-native performance out of the box.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2">
                  Start Building for Free
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-4 bg-zinc-50 text-zinc-900 rounded-2xl font-bold text-lg hover:bg-zinc-100 transition-all flex items-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  Watch Demo
                </button>
              </div>
              <div className="pt-12 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Trusted by Industry Leaders</span>
                <div className="flex flex-wrap gap-8 items-center opacity-40 grayscale">
                  <span className="font-black text-2xl italic tracking-tighter">TECHFLOW</span>
                  <span className="font-black text-2xl italic tracking-tighter">NEXUS</span>
                  <span className="font-black text-2xl italic tracking-tighter">QUANTUM</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-zinc-900 rounded-3xl p-2 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)] overflow-hidden">
                <div className="absolute top-4 left-6 flex gap-1.5 z-10">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                </div>
                <img 
                  src="https://picsum.photos/seed/dashboard/1200/800" 
                  alt="Dashboard Preview" 
                  className="rounded-2xl w-full aspect-[4/3] object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent pointer-events-none" />
              </div>
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl border border-zinc-100 flex items-center gap-4 hidden lg:flex"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                  <Bolt className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Latency</div>
                  <div className="text-xl font-black text-zinc-900">42ms avg.</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 space-y-4">
              <h2 className="text-4xl font-black text-zinc-900 tracking-tight">The Infrastructure for the AI Era</h2>
              <p className="text-lg text-zinc-500 max-w-2xl mx-auto">Focus on your model logic while we handle the heavy lifting of scale, security, and latency.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={Bolt}
                title="Ultra-Low Latency"
                description="Edge-optimized deployments that bring your AI inference closer to your users with sub-50ms response times."
                delay={0.1}
              />
              <FeatureCard 
                icon={ShieldCheck}
                title="Neural Guardrails"
                description="Built-in safety layers to prevent hallucinations and ensure enterprise-grade compliance across all prompts."
                delay={0.2}
              />
              <FeatureCard 
                icon={Layers}
                title="Vector Native"
                description="Seamless integration with major vector databases for RAG workflows that scale to billions of embeddings."
                delay={0.3}
              />
            </div>
          </div>
        </section>

        {/* Showcase 1 */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="bg-zinc-100 rounded-3xl p-3 shadow-xl aspect-[4/3] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/collab/1000/750" 
                  alt="Collaboration" 
                  className="w-full h-full object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/20 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] text-white font-bold ring-4 ring-white">JD</div>
                    <div className="w-10 h-10 rounded-full bg-violet-500 flex items-center justify-center text-[10px] text-white font-bold ring-4 ring-white">AK</div>
                    <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center text-[10px] text-zinc-500 font-bold ring-4 ring-white">+5</div>
                  </div>
                  <span className="text-sm font-bold text-zinc-900">Live in 3 regions</span>
                </div>
              </div>
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-zinc-900">Real-time Collaboration</h2>
              <p className="text-lg text-zinc-500 leading-relaxed">
                Build and refine your prompts with your entire team. Our shared playground allows for simultaneous editing, testing, and versioning of AI workflows.
              </p>
              <ul className="space-y-4">
                {[
                  "Multi-user prompt engineering",
                  "Automated version control",
                  "A/B testing environments"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-zinc-900">
                    <div className="bg-indigo-50 p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Showcase 2 */}
        <section className="py-24 lg:py-32 bg-zinc-900 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight">Global Scale</h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Deploy your models across 35+ global edge regions with a single click. Our intelligent routing ensures users always get the fastest response possible.
              </p>
              <button className="flex items-center gap-2 font-bold text-indigo-400 hover:text-indigo-300 transition-colors group">
                Learn about our architecture
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500/20 blur-[100px] rounded-full" />
              <div className="relative bg-zinc-800/50 rounded-3xl p-4 border border-white/10 shadow-2xl aspect-[4/3] flex items-center justify-center overflow-hidden">
                <Globe className="w-48 h-48 text-indigo-500/30 absolute" />
                <img 
                  src="https://picsum.photos/seed/network/1000/750?grayscale" 
                  alt="Global Network" 
                  className="w-full h-full object-cover opacity-40 rounded-xl mix-blend-overlay"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 lg:py-32 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 space-y-6">
              <h2 className="text-4xl lg:text-5xl font-black text-zinc-900 tracking-tight">Simple, Transparent Pricing</h2>
              <div className="flex items-center justify-center gap-6">
                <span className={`text-sm font-bold transition-colors ${!isYearly ? 'text-zinc-900' : 'text-zinc-400'}`}>Monthly</span>
                <button 
                  onClick={() => setIsYearly(!isYearly)}
                  className="w-14 h-8 bg-indigo-600 rounded-full relative p-1 transition-colors"
                >
                  <motion.div 
                    animate={{ x: isYearly ? 24 : 0 }}
                    className="w-6 h-6 bg-white rounded-full shadow-sm"
                  />
                </button>
                <span className={`text-sm font-bold transition-colors ${isYearly ? 'text-zinc-900' : 'text-zinc-400'}`}>
                  Yearly <span className="text-indigo-600 ml-1 text-xs bg-indigo-50 px-2 py-0.5 rounded-full">Save 20%</span>
                </span>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <PricingCard 
                tier="Starter"
                price="$0"
                features={["5k tokens / month", "Standard latency", "Community support", "Basic guardrails"]}
              />
              <PricingCard 
                tier="Pro"
                price={isYearly ? "$63" : "$79"}
                highlighted={true}
                features={["1M tokens / month", "Priority Edge routing", "Prompt Guardrails Pro", "24/7 Priority support", "Custom models"]}
              />
              <PricingCard 
                tier="Enterprise"
                price="Custom"
                features={["Unlimited scale", "Custom deployment zones", "Dedicated account manager", "SLA guarantees", "SSO & Security"]}
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-center text-3xl lg:text-4xl font-black mb-20 text-zinc-900">Trusted by AI Pioneers</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <TestimonialCard 
                quote="LaunchKit reduced our time-to-production from weeks to hours. The neural guardrails are a game changer for our enterprise clients."
                author="Sarah Chen"
                role="CTO @ NeuralNode"
                image="https://picsum.photos/seed/sarah/100/100"
              />
              <TestimonialCard 
                quote="The most developer-friendly AI infrastructure we've ever used. The vector-native integration saved us months of custom development."
                author="Marcus Thorne"
                role="Founder @ VectorFlow"
                image="https://picsum.photos/seed/marcus/100/100"
              />
              <TestimonialCard 
                quote="Scalability was our biggest hurdle until we found LaunchKit. It handles our spike traffic flawlessly with zero latency degradation."
                author="Elena Rodriguez"
                role="Lead Engineer @ Synthia AI"
                image="https://picsum.photos/seed/elena/100/100"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-3xl lg:text-4xl font-black text-center mb-16 text-zinc-900">Frequently Asked Questions</h2>
            <div className="space-y-2">
              <FAQItem 
                question="How secure is my training data?"
                answer="LaunchKit AI uses SOC2 Type II compliant infrastructure. Your data is encrypted at rest and in transit, and we never use your proprietary data to train base models."
              />
              <FAQItem 
                question="Can I migrate from another platform?"
                answer="Yes, we provide easy-to-use migration tools and support for all major LLM providers and vector databases. Most migrations take less than an hour."
              />
              <FAQItem 
                question="Do you support open-source models?"
                answer="Absolutely. We support Llama, Mistral, and many other open-source models through our optimized inference engine, alongside major providers like OpenAI and Anthropic."
              />
              <FAQItem 
                question="What is the neural guardrail system?"
                answer="Our proprietary guardrail system uses a secondary, low-latency model to check inputs and outputs for safety, hallucinations, and compliance in real-time."
              />
            </div>
          </div>
        </section>

        {/* Contact/CTA Section */}
        <section id="contact" className="py-24 lg:py-32 px-6">
          <div className="max-w-7xl mx-auto bg-indigo-600 rounded-[3rem] p-12 lg:p-24 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-[100px]" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-5xl lg:text-6xl font-black tracking-tight leading-tight">Ready to ship?</h2>
                <p className="text-xl text-indigo-100 leading-relaxed max-w-md">
                  Join thousands of developers building the next generation of AI with LaunchKit AI. Get a personalized demo of our infrastructure.
                </p>
                <div className="flex flex-wrap gap-6 pt-4">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 className="w-5 h-5 text-indigo-300" />
                    SOC2 Compliant
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 className="w-5 h-5 text-indigo-300" />
                    GDPR Ready
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-10 rounded-3xl shadow-2xl">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-900">Business Email</label>
                    <input 
                      type="email" 
                      placeholder="name@company.com"
                      className="w-full px-5 py-4 bg-zinc-50 border-none rounded-2xl text-zinc-900 focus:ring-2 focus:ring-indigo-600 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-900">Company Size</label>
                    <select className="w-full px-5 py-4 bg-zinc-50 border-none rounded-2xl text-zinc-900 focus:ring-2 focus:ring-indigo-600 transition-all appearance-none">
                      <option>1-50 employees</option>
                      <option>51-200 employees</option>
                      <option>201-1000 employees</option>
                      <option>1000+ employees</option>
                    </select>
                  </div>
                  <button className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all">
                    Book My Demo
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-50 pt-24 pb-12 border-t border-zinc-200/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2 space-y-8">
              <div className="flex items-center gap-2">
                <div className="bg-indigo-600 p-1 rounded-lg">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-black tracking-tight text-zinc-900">LaunchKit AI</span>
              </div>
              <p className="text-zinc-500 max-w-xs leading-relaxed">
                The world's fastest infrastructure for deploying production-grade AI applications. Built for speed, scale, and security.
              </p>
              <div className="flex gap-4">
                <button className="p-2 text-zinc-400 hover:text-indigo-600 transition-colors"><Languages className="w-5 h-5" /></button>
                <button className="p-2 text-zinc-400 hover:text-indigo-600 transition-colors"><Share2 className="w-5 h-5" /></button>
              </div>
            </div>
            
            <div className="space-y-6">
              <h4 className="font-black text-zinc-900 text-sm uppercase tracking-widest">Product</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Neural Guardrails</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Roadmap</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-black text-zinc-900 text-sm uppercase tracking-widest">Company</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-black text-zinc-900 text-sm uppercase tracking-widest">Legal</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Security Policy</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">GDPR</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-zinc-200/50 text-center">
            <p className="text-zinc-400 text-xs font-medium">
              © {new Date().getFullYear()} LaunchKit AI. Engineered for velocity. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
