import { useTranslations } from '@/hooks/use-translations';
import { FadeIn } from '@/components/animations/FadeIn';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { ArrowDown, CheckCircle2, ChevronRight, TrendingUp, Zap, Clock, ShieldCheck, Cog, Code2, BrainCircuit, Play, Search, Linkedin, Send, MapPin, Phone, Mail, Users, Globe, Heart } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const t = useTranslations();
  const { toast } = useToast();

  const contactSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    company: z.string().optional(),
    message: z.string().min(10, 'Message must be at least 10 characters')
  });

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: z.infer<typeof contactSchema>) => {
    console.log(data);
    toast({
      title: "Success",
      description: t.contact.success,
      variant: "default",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A3D91]/90 via-[#0A3D91]/70 to-background"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeIn delay={0.2} direction="up">
            <span className="inline-block py-1 px-3 rounded-full bg-cyan-400/20 text-cyan-300 text-sm font-semibold mb-6 border border-cyan-400/30">
              NEIDENT DIGITAL NP
            </span>
          </FadeIn>
          
          <FadeIn delay={0.3} direction="up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-tight max-w-4xl mx-auto mb-6">
              {t.hero.headline}
            </h1>
          </FadeIn>

          <FadeIn delay={0.4} direction="up">
            <p className="text-lg md:text-xl text-blue-100/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t.hero.subtext}
            </p>
          </FadeIn>

          <FadeIn delay={0.5} direction="up" className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold text-lg shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto"
            >
              {t.hero.ctaPrimary}
            </a>
            <a 
              href="#services" 
              className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-lg backdrop-blur-md transition-all duration-300 w-full sm:w-auto"
            >
              {t.hero.ctaSecondary}
            </a>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-[bounce-subtle_2s_infinite]">
          <a href="#companies" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors">
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* TRUSTED COMPANIES */}
      <section id="companies" className="py-16 bg-background border-b border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-10">
            {t.companies.title}
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
            {/* Placeholder Logos */}
            {[Zap, CheckCircle2, ShieldCheck, Cog, BrainCircuit, Code2].map((Icon, idx) => (
              <div key={idx} className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer group">
                <Icon className="w-8 h-8 group-hover:scale-110 transition-transform" />
                <span className="font-display font-bold text-xl">Brand {idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section id="methodology" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-foreground">
              {t.methodology.title}
            </h2>
          </FadeIn>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Central Line */}
            <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 md:-translate-x-1/2"></div>
            
            <div className="space-y-12">
              {t.methodology.steps.map((step, idx) => (
                <FadeIn key={idx} delay={idx * 0.1} direction={idx % 2 === 0 ? 'right' : 'left'}>
                  <div className={`relative flex items-center md:justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Node */}
                    <div className="absolute left-0 md:left-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary/30 z-10 md:-translate-x-1/2">
                      {idx + 1}
                    </div>
                    
                    {/* Content Box */}
                    <div className="ml-12 md:ml-0 md:w-[calc(50%-3rem)] glass-card p-6 rounded-2xl group hover:-translate-y-1 transition-all duration-300">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-foreground">
              {t.benefits.title}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.benefits.items.map((benefit, idx) => {
              const Icons = [TrendingUp, TrendingUp, Zap, Clock, CheckCircle2];
              const Icon = Icons[idx] || CheckCircle2;
              
              return (
                <FadeIn key={idx} delay={idx * 0.1} direction="up" className={`${idx > 2 ? 'lg:col-span-1.5' : ''}`}>
                  <div className="bg-card border border-border p-8 rounded-3xl shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 h-full">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-[#0A3D91] relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-white">
              {t.services.title}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.services.items.map((service, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="group h-full bg-white/5 border border-white/10 hover:bg-white/10 p-8 rounded-3xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-2">
                  <div className="w-12 h-12 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-300 mb-6 group-hover:scale-110 transition-transform">
                    {[Cog, ShieldCheck, Code2, BrainCircuit][idx] && (
                      //@ts-ignore - dynamic component assignment is tricky with types here but works at runtime
                      <div as={[Cog, ShieldCheck, Code2, BrainCircuit][idx]} className="w-6 h-6" />
                    )}
                    {idx === 0 && <Cog className="w-6 h-6" />}
                    {idx === 1 && <ShieldCheck className="w-6 h-6" />}
                    {idx === 2 && <Code2 className="w-6 h-6" />}
                    {idx === 3 && <BrainCircuit className="w-6 h-6" />}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-blue-100/70 leading-relaxed text-sm">{service.desc}</p>
                  
                  <div className="mt-8 flex items-center text-cyan-400 text-sm font-semibold opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">
                    Descubrir más <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CURIOUS FACT QUOTE */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <p className="text-2xl md:text-4xl font-display font-medium leading-tight md:leading-snug italic">
              {t.quote.text}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* VIDEO & ABOUT */}
      <section id="about" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: About Text & Search */}
            <FadeIn direction="right">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-foreground">
                {t.about.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {t.about.desc}
              </p>
              
              <div className="relative max-w-md">
                <input 
                  type="text" 
                  placeholder={t.video.searchPlaceholder}
                  className="w-full pl-12 pr-4 py-4 rounded-full bg-muted border-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </FadeIn>

            {/* Right: Video / Image embed */}
            <FadeIn direction="left" className="relative">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative group bg-muted border border-border flex items-center justify-center">
                {/* Fallback image if iframe doesn't load/for looks */}
                <img 
                  src={`${import.meta.env.BASE_URL}images/about-us.png`}
                  alt="About Us"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                
                {/* Video Play Button Overlay */}
                <div className="relative z-10 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer border border-white/30 hover:bg-white hover:text-primary text-white transition-all duration-300 hover:scale-110">
                  <Play className="w-8 h-8 ml-1" />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* COLLABORATORS */}
      <section id="team" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-foreground">
              {t.team.title}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Card 1 - José Luis CEO */}
            <FadeIn direction="up" delay={0.1}>
              <div className="bg-card rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border text-center group">
                <div className="w-36 h-36 mx-auto rounded-full bg-primary/10 mb-6 overflow-hidden border-4 border-primary/30 shadow-lg relative">
                  <img src="/images/jose-luis.png" alt="José Luis Giadans Castellanos" className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                </div>
                <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">CEO</span>
                <h3 className="text-2xl font-bold text-foreground mb-1">José Luis Giadans Castellanos</h3>
                <p className="text-muted-foreground text-sm font-medium mb-6">Ingeniero de transformación digital de negocios</p>
                
                <div className="space-y-2 mb-8 text-sm text-muted-foreground">
                  <p className="flex items-center justify-center gap-2">
                    <Mail className="w-4 h-4 shrink-0 text-primary" />
                    giadan.joseluis.colon@gmail.com
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4 shrink-0 text-primary" />
                    +52 2295204455
                  </p>
                </div>

                <div className="flex justify-center gap-3">
                  <a href="https://wa.me/522295204455" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-full transition-colors text-sm font-medium">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                  <a href="https://www.linkedin.com/in/jose-luis-giadans-castellanos-53a579359?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white rounded-full transition-colors text-sm font-medium">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Card 2 - Alexa CTO */}
            <FadeIn direction="up" delay={0.2}>
              <div className="bg-card rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border text-center group">
                <div className="w-36 h-36 mx-auto rounded-full bg-primary/10 mb-6 overflow-hidden border-4 border-primary/30 shadow-lg relative">
                  <img src="/images/alexa.png" alt="Alexa Natalie Bonilla Soto" className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                </div>
                <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">CTO</span>
                <h3 className="text-2xl font-bold text-foreground mb-1">Alexa Natalie Bonilla Soto</h3>
                <p className="text-muted-foreground text-sm font-medium mb-6">Ingeniera en transformación digital de negocio</p>
                
                <div className="space-y-2 mb-8 text-sm text-muted-foreground">
                  <p className="flex items-center justify-center gap-2">
                    <Mail className="w-4 h-4 shrink-0 text-primary" />
                    Alexa.bonilla.ab06@gmail.com
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4 shrink-0 text-primary" />
                    +52 8181380521
                  </p>
                </div>

                <div className="flex justify-center gap-3">
                  <a href="https://wa.me/528181380521" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-full transition-colors text-sm font-medium">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                  <a href="https://www.linkedin.com/in/alexa-natalie-bonilla-soto-94b682338?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white rounded-full transition-colors text-sm font-medium">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#0A3D91] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
              {t.testimonials.title}
            </h2>
          </FadeIn>
          
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar">
            {t.testimonials.items.map((item, idx) => (
              <div key={idx} className="min-w-[300px] md:min-w-[400px] flex-1 bg-white/5 border border-white/10 rounded-3xl p-8 snap-center backdrop-blur-sm">
                <div className="flex gap-1 text-cyan-400 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-blue-100/90 text-lg mb-8 leading-relaxed italic">"{item.text}"</p>
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <p className="text-sm text-cyan-400">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL IMPACT & HISTORY */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Impact */}
            <FadeIn direction="right">
              <div className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10 h-full">
                <h2 className="text-3xl font-display font-bold mb-6 text-foreground">{t.impact.title}</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {t.impact.desc}
                </p>
                <div className="space-y-6">
                  {t.impact.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-10 h-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{step.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* History */}
            <FadeIn direction="left">
              <div className="h-full flex flex-col justify-center">
                <h2 className="text-3xl font-display font-bold mb-10 text-foreground">{t.history.title}</h2>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                  {t.history.items.map((item, idx) => (
                    <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      {/* Timeline dot */}
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-background bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                        <Clock className="w-4 h-4" />
                      </div>
                      {/* Content */}
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card p-6 rounded-2xl border border-border shadow-sm group-hover:shadow-md transition-shadow">
                        <span className="font-display font-bold text-primary text-xl mb-2 block">{item.year}</span>
                        <p className="text-sm text-muted-foreground">{item.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-3xl shadow-xl border border-border overflow-hidden flex flex-col lg:flex-row">
            
            {/* Form Side */}
            <div className="p-8 md:p-12 lg:w-1/2">
              <FadeIn>
                <h2 className="text-3xl font-display font-bold mb-2 text-foreground">{t.contact.title}</h2>
                <p className="text-muted-foreground mb-8">Déjanos tus datos y nos pondremos en contacto contigo.</p>
                
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-1">{t.contact.name}</label>
                    <input 
                      {...form.register('name')}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                    {form.formState.errors.name && <p className="text-red-500 text-sm mt-1">{form.formState.errors.name.message}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">{t.contact.email}</label>
                    <input 
                      {...form.register('email')}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                    {form.formState.errors.email && <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">{t.contact.company}</label>
                    <input 
                      {...form.register('company')}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="Acme Corp"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">{t.contact.message}</label>
                    <textarea 
                      {...form.register('message')}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                      placeholder="..."
                    ></textarea>
                    {form.formState.errors.message && <p className="text-red-500 text-sm mt-1">{form.formState.errors.message.message}</p>}
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-primary/20"
                  >
                    {t.contact.submit} <Send className="w-5 h-5" />
                  </button>
                </form>
              </FadeIn>
            </div>

            {/* Info Side */}
            <div className="lg:w-1/2 bg-[#0A3D91] text-white p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-[80px]"></div>
              <div className="relative z-10 h-full flex flex-col">
                <h3 className="text-2xl font-bold mb-8">Información de Contacto</h3>
                
                <div className="space-y-6 flex-grow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Ubicación</h4>
                      <p className="text-blue-100/80 mt-1">{t.footer.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Teléfono</h4>
                      <p className="text-blue-100/80 mt-1">+52 2295204455</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Email</h4>
                      <p className="text-blue-100/80 mt-1">neidentdigital@gmail.com</p>
                    </div>
                  </div>
                </div>

                {/* Map snippet inset */}
                <div className="mt-8 rounded-xl overflow-hidden h-48 w-full border border-white/20">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115065.17646675031!2d-100.40798606132717!3d25.648728108422774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86629531b437f8f5%3A0xa3d3d3ca6ac89894!2sMonterrey%2C%20N.L.!5e0!3m2!1sen!2smx!4v1700000000000!5m2!1sen!2smx" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function Star(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  )
}

function MessageCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  )
}
