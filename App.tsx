import React from 'react';
import { 
  Phone, 
  CheckCircle2, 
  ShieldCheck, 
  TrendingDown, 
  Users, 
  Award,
  Clock,
  Menu,
  X,
  ExternalLink,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  MessageSquare,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const Logo: React.FC<{ className?: string, light?: boolean }> = ({ className = "", light = false }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <div className="relative w-16 h-16 mb-1">
      {/* Shield */}
      <svg viewBox="0 0 100 120" className={`w-full h-full ${light ? 'text-gold' : 'text-gold'}`}>
        <path 
          d="M50 5 L90 20 C90 20 95 60 50 110 C5 60 10 20 10 20 L50 5 Z" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        />
        {/* Globe */}
        <circle cx="50" cy="55" r="25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="50" cy="55" rx="10" ry="25" fill="none" stroke="currentColor" strokeWidth="1" />
        <line x1="25" y1="55" x2="75" y2="55" stroke="currentColor" strokeWidth="1" />
        <path d="M28 42 Q50 35 72 42" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M28 68 Q50 75 72 68" fill="none" stroke="currentColor" strokeWidth="1" />
        {/* Scales */}
        <path d="M35 30 L65 30" stroke="currentColor" strokeWidth="2" />
        <path d="M50 20 L50 30" stroke="currentColor" strokeWidth="2" />
        <path d="M35 30 L30 45 L40 45 Z" fill="currentColor" />
        <path d="M65 30 L60 45 L70 45 Z" fill="currentColor" />
      </svg>
    </div>
    <div className="text-center leading-none">
      <div className={`font-display text-2xl font-bold tracking-[0.2em] ${light ? 'text-gold' : 'text-navy'}`}>GLOBALL</div>
      <div className="flex items-center justify-center gap-2 mt-1">
        <div className={`h-[1px] w-4 ${light ? 'bg-gold/50' : 'bg-navy/30'}`}></div>
        <div className={`font-display text-[0.65rem] tracking-[0.4em] font-medium ${light ? 'text-white' : 'text-navy/70'}`}>REVISIONAL</div>
        <div className={`h-[1px] w-4 ${light ? 'bg-gold/50' : 'bg-navy/30'}`}></div>
      </div>
    </div>
  </div>
);

const WhatsAppButton: React.FC = () => (
  <a 
    href="https://w.app/w4ctep" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-[100] flex items-center gap-4 group animate-float"
  >
    {/* Speech Bubble */}
    <div className="hidden sm:block bg-white px-6 py-4 rounded-2xl shadow-2xl border border-slate-100 relative group-hover:scale-105 transition-transform duration-300">
      <div className="text-slate-700 font-black text-sm uppercase tracking-tight leading-none mb-1">
        QUERO SER ATENDIDO
      </div>
      <div className="text-slate-500 text-xs font-medium">
        Agora pelo WhatsApp!
      </div>
      {/* Arrow */}
      <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-r border-t border-slate-100 rotate-45"></div>
    </div>

    {/* WhatsApp Icon Circle */}
    <div className="relative">
      <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 group-hover:scale-110 transition-transform duration-300">
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </div>
      {/* Notification Badge */}
      <div className="absolute -top-1 -left-1 w-6 h-6 bg-white rounded-full flex items-center justify-center text-slate-700 text-xs font-black shadow-lg border border-slate-100">
        3
      </div>
    </div>
  </a>
);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isSimulationOpen, setIsSimulationOpen] = React.useState(false);
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      question: "O que é uma ação revisional de veículo?",
      answer: "É um processo jurídico ou administrativo que visa analisar as cláusulas do seu contrato de financiamento para identificar e remover cobranças abusivas, como juros acima da média do mercado e taxas indevidas."
    },
    {
      question: "Corro risco de perder meu veículo?",
      answer: "Nossa metodologia foca na blindagem patrimonial. Através de estratégias específicas, trabalhamos para evitar a busca e apreensão enquanto negociamos a redução da sua dívida."
    },
    {
      question: "Quanto tempo demora o processo?",
      answer: "O tempo varia conforme cada caso e a instituição bancária, mas muitos de nossos clientes conseguem acordos significativos em poucos meses de negociação."
    },
    {
      question: "Posso fazer a revisional mesmo com parcelas em atraso?",
      answer: "Sim! Inclusive, a revisional é uma das ferramentas mais eficazes para quem está com dificuldade de manter as parcelas em dia, pois visa reduzir o valor total da dívida para algo que você possa pagar."
    }
  ];

  const testimonials = [
    {
      name: "Cosmo Inácio",
      text: "Há 1 ano atrás procurei a Globall Revisional. Devido à pandemia, estava com dificuldade para pagar as parcelas. Consegui um desconto de 40% na hora do total da minha dívida. Hoje estou com meu veículo quitado!",
      role: "Cliente"
    },
    {
      name: "Luciene",
      text: "Meu carro teve uma economia de R$9.000,00 no meu financiamento, atualmente já foi vendido. E, por isso, indico a Globall Revisional.",
      role: "Cliente"
    },
    {
      name: "Matheus",
      text: "Já estou com o gravame baixado e estou muito feliz! Empresa responsável, sincera e, é isso aí!",
      role: "Cliente"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-navy font-sans">
      {/* Navigation */}
      <nav className="fixed w-full bg-navy/95 backdrop-blur-md z-50 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center">
              <Logo light className="scale-75 origin-left" />
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#como-funciona" className="text-xs font-bold uppercase tracking-widest text-white/80 hover:text-gold transition-colors">Como Funciona</a>
              <a href="#depoimentos" className="text-xs font-bold uppercase tracking-widest text-white/80 hover:text-gold transition-colors">Depoimentos</a>
              <a 
                href="https://w.app/w4ctep" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gold text-navy px-6 py-2.5 rounded-sm text-xs font-black uppercase tracking-widest hover:bg-gold-light transition-all shadow-lg shadow-gold/10"
              >
                Fale conosco
              </a>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gold">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-navy border-b border-gold/20 px-4 py-6 space-y-4">
            <a href="#como-funciona" className="block text-xs font-bold uppercase tracking-widest text-white/80" onClick={() => setIsMenuOpen(false)}>Como Funciona</a>
            <a href="#depoimentos" className="block text-xs font-bold uppercase tracking-widest text-white/80" onClick={() => setIsMenuOpen(false)}>Depoimentos</a>
            <a href="https://w.app/w4ctep" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gold font-black text-xs uppercase tracking-widest">
              Fale conosco
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-32 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 border border-gold/30 text-gold px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8">
              <ShieldCheck size={12} />
              Excelência em Revisional
            </div>
            <h1 className="text-5xl md:text-7xl font-serif italic text-white leading-[1.1] mb-8 tracking-tight">
              Proteja seu patrimônio com <br />
              <span className="gold-text-gradient not-italic font-display font-black">Autoridade Jurídica</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-12 leading-relaxed font-light max-w-2xl mx-auto">
              Reduzimos juros abusivos e garantimos a quitação do seu veículo com segurança e transparência. A maior referência nacional em revisional.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => setIsSimulationOpen(true)}
                className="w-full sm:w-auto gold-gradient text-navy px-12 py-5 rounded-sm text-sm font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-2xl shadow-gold/20 transform hover:-translate-y-1 text-center"
              >
                Fazer Simulação
              </button>
              <div className="flex items-center gap-2 text-gold/50 text-[10px] font-bold uppercase tracking-widest">
                <Clock size={14} />
                Atendimento em 5 minutos
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="text-center group">
              <div className="text-4xl font-serif italic text-navy mb-2 group-hover:text-gold transition-colors">+80.000</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Veículos Quitados</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-serif italic text-navy mb-2 group-hover:text-gold transition-colors">15 Anos</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">De Tradição</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-serif italic text-navy mb-2 group-hover:text-gold transition-colors">Nacional</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Presença em Todo Brasil</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-serif italic text-navy mb-2 group-hover:text-gold transition-colors">50% Off</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Redução Média Real</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section id="como-funciona" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="text-gold font-black text-[10px] uppercase tracking-[0.3em] mb-4">Nossa Metodologia</div>
            <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6">Excelência em cada etapa</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            <div className="relative group">
              <div className="mb-8 relative">
                <div className="w-16 h-16 bg-navy text-gold rounded-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500">
                  <TrendingDown size={32} />
                </div>
                <div className="absolute -bottom-4 -right-4 text-6xl font-serif italic text-navy/5 select-none">01</div>
              </div>
              <h3 className="text-xl font-serif text-navy mb-4">Auditoria de Juros</h3>
              <p className="text-navy/60 leading-relaxed font-light">
                Análise técnica profunda para identificar cada centavo cobrado indevidamente pelo banco.
              </p>
            </div>

            <div className="relative group">
              <div className="mb-8 relative">
                <div className="w-16 h-16 bg-navy text-gold rounded-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500">
                  <ShieldCheck size={32} />
                </div>
                <div className="absolute -bottom-4 -right-4 text-6xl font-serif italic text-navy/5 select-none">02</div>
              </div>
              <h3 className="text-xl font-serif text-navy mb-4">Blindagem Patrimonial</h3>
              <p className="text-navy/60 leading-relaxed font-light">
                Estratégias administrativas para proteger seu veículo contra busca e apreensão.
              </p>
            </div>

            <div className="relative group">
              <div className="mb-8 relative">
                <div className="w-16 h-16 bg-navy text-gold rounded-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500">
                  <Award size={32} />
                </div>
                <div className="absolute -bottom-4 -right-4 text-6xl font-serif italic text-navy/5 select-none">03</div>
              </div>
              <h3 className="text-xl font-serif text-navy mb-4">Quitação Facilitada</h3>
              <p className="text-navy/60 leading-relaxed font-light">
                Negociação direta para liquidar sua dívida por uma fração do valor original.
              </p>
            </div>
          </div>

          <div className="mt-32 bg-navy rounded-sm p-12 md:p-24 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 transform translate-x-1/4"></div>
            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight italic">
                  Compromisso com a sua <br />
                  <span className="gold-text-gradient not-italic font-display font-black">Tranquilidade</span>
                </h2>
                <p className="text-white/60 text-lg mb-12 leading-relaxed font-light">
                  Na Globall Revisional, unimos tradição jurídica e tecnologia para enfrentar as abusividades do sistema bancário. Sua vitória é nossa meta.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    "Acordos Extrajudiciais",
                    "Garantia Contratual",
                    "Suporte 24/7",
                    "Limpeza de Nome"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-gold flex items-center justify-center">
                        <CheckCircle2 className="text-gold" size={12} />
                      </div>
                      <span className="text-sm font-medium text-white/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-10 rounded-sm border border-white/10">
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-navy shadow-lg shadow-gold/20">
                    <Users size={32} />
                  </div>
                  <div>
                    <div className="text-xl font-serif italic">Consultoria VIP</div>
                    <div className="text-gold text-xs font-black uppercase tracking-widest mt-1">Fale com um Diretor</div>
                  </div>
                </div>
                <button 
                  onClick={() => setIsSimulationOpen(true)}
                  className="w-full gold-gradient text-navy py-5 rounded-sm font-black uppercase tracking-widest hover:brightness-110 transition-all mb-6 block text-center"
                >
                  FAZER SIMULAÇÃO
                </button>
                <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Especialistas Online Agora
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="text-gold font-black text-[10px] uppercase tracking-[0.3em] mb-4">Voz do Cliente</div>
            <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6">Resultados que inspiram</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {testimonials.map((t, i) => (
              <div key={i} className="group p-10 rounded-sm border border-slate-100 hover:border-gold/30 hover:shadow-2xl transition-all duration-500 flex flex-col bg-slate-50/50">
                <div className="flex gap-1 text-gold mb-8">
                  {[...Array(5)].map((_, i) => <Award key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-navy/70 italic font-serif text-lg mb-10 flex-grow leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-5 pt-8 border-t border-slate-200">
                  <div className="w-12 h-12 bg-navy text-gold rounded-full flex items-center justify-center font-serif italic text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-serif text-navy text-lg">{t.name}</div>
                    <div className="text-[10px] font-black text-gold uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-gold font-black text-[10px] uppercase tracking-[0.3em] mb-4">Dúvidas Frequentes</div>
            <h2 className="text-4xl font-serif text-navy mb-6">Perguntas Comuns</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-sm overflow-hidden">
                <button 
                  onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-serif text-lg text-navy">{faq.question}</span>
                  {openFaqIndex === i ? <ChevronUp className="text-gold" size={20} /> : <ChevronDown className="text-gold" size={20} />}
                </button>
                {openFaqIndex === i && (
                  <div className="px-6 pb-6 text-navy/60 leading-relaxed font-light animate-in fade-in slide-in-from-top-2 duration-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <div className="text-gold font-black text-[10px] uppercase tracking-[0.3em] mb-4">Contato</div>
              <h2 className="text-4xl md:text-5xl font-serif text-navy mb-8 leading-tight">
                Estamos prontos para <br />
                <span className="gold-text-gradient not-italic font-display font-black">Te Ajudar</span>
              </h2>
              
              <div className="space-y-8 mt-12">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center text-gold shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Telefone / WhatsApp</div>
                    <div className="text-xl font-serif text-navy">(11) 99999-9999</div>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center text-gold shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">E-mail</div>
                    <div className="text-xl font-serif text-navy">contato@globallrevisional.com.br</div>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center text-gold shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Localização</div>
                    <div className="text-xl font-serif text-navy">Atendimento Digital em Todo o Brasil</div>
                    <div className="text-sm text-slate-500 mt-1">Sede Administrativa: São Paulo - SP</div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <a href="https://www.facebook.com/globallrevisional/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-navy text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 shadow-lg">
                  <Facebook size={20} />
                </a>
                <a href="https://www.instagram.com/globallrevisional/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-navy text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 shadow-lg">
                  <Instagram size={20} />
                </a>
                <a href="https://w.app/w4ctep" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-navy text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 shadow-lg">
                  <MessageSquare size={20} />
                </a>
              </div>
            </div>

            <div className="bg-slate-50 p-8 md:p-12 rounded-sm border border-slate-100 shadow-xl">
              <h3 className="text-2xl font-serif text-navy mb-8">Envie uma mensagem</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Nome Completo</label>
                    <input type="text" className="w-full bg-white border border-slate-200 px-4 py-3 rounded-sm focus:outline-none focus:border-gold transition-colors" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">WhatsApp</label>
                    <input type="tel" className="w-full bg-white border border-slate-200 px-4 py-3 rounded-sm focus:outline-none focus:border-gold transition-colors" placeholder="(00) 00000-0000" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Assunto</label>
                  <select className="w-full bg-white border border-slate-200 px-4 py-3 rounded-sm focus:outline-none focus:border-gold transition-colors appearance-none">
                    <option>Revisional de Veículo</option>
                    <option>Busca e Apreensão</option>
                    <option>Quitação de Dívida</option>
                    <option>Outros</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Mensagem</label>
                  <textarea rows={4} className="w-full bg-white border border-slate-200 px-4 py-3 rounded-sm focus:outline-none focus:border-gold transition-colors" placeholder="Como podemos te ajudar?"></textarea>
                </div>
                <button className="w-full gold-gradient text-navy py-4 rounded-sm font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-gold/20">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-light text-white pt-32 pb-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-2">
              <Logo light className="items-start mb-10" />
              <p className="text-white/40 max-w-sm mb-10 font-light leading-relaxed">
                Líder absoluta em negociações bancárias. Nossa missão é restaurar o equilíbrio financeiro de milhares de brasileiros através da justiça e transparência.
              </p>
              <div className="flex gap-6">
                <a href="https://www.facebook.com/globallrevisional/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy hover:border-gold transition-all duration-300">
                  <Facebook size={20} />
                </a>
                <a href="https://www.instagram.com/globallrevisional/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy hover:border-gold transition-all duration-300">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold mb-10">Institucional</h4>
              <ul className="space-y-6 text-xs font-bold uppercase tracking-widest text-white/40">
                <li><a href="#" className="hover:text-gold transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Termos</a></li>
                <li><a href="#como-funciona" className="hover:text-gold transition-colors">Metodologia</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold mb-10">Central de Atendimento</h4>
              <ul className="space-y-6 text-xs font-bold uppercase tracking-widest text-white/40">
                <li className="flex items-center gap-4">
                  <Clock size={16} className="text-gold" />
                  08:00 às 18:00
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">
              © 2026 GLOBALL REVISIONAL • EXCELÊNCIA JURÍDICA
            </p>
          </div>
        </div>
      </footer>
      <WhatsAppButton />

      {/* Simulation Modal */}
      {isSimulationOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8">
          <div 
            className="absolute inset-0 bg-navy/90 backdrop-blur-sm"
            onClick={() => setIsSimulationOpen(false)}
          ></div>
          <div className="relative w-full max-w-5xl h-[80vh] bg-white rounded-sm shadow-2xl overflow-hidden flex flex-col">
            <div className="flex justify-between items-center px-6 py-4 bg-navy border-b border-gold/20">
              <div className="text-gold font-black text-[10px] uppercase tracking-[0.2em]">Simulador Globall Revisional</div>
              <div className="flex items-center gap-4">
                <a 
                  href="https://sendbot.chat/globall-revisional" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-gold transition-colors flex items-center gap-2"
                >
                  <ExternalLink size={14} />
                  Abrir em nova aba
                </a>
                <button 
                  onClick={() => setIsSimulationOpen(false)}
                  className="text-white/60 hover:text-gold transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>
            <div className="flex-grow relative bg-white">
              <iframe 
                src="https://sendbot.chat/globall-revisional" 
                className="absolute inset-0 w-full h-full border-none"
                title="Simulação Globall Revisional"
                referrerPolicy="no-referrer"
                allow="geolocation; microphone; camera; clipboard-read; clipboard-write"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
