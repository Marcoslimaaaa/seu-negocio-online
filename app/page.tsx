"use client";

import {
  MessageCircle,
  Bot,
  Clock,
  TrendingUp,
  Users,
  Zap,
  Shield,
  CheckCircle,
  ArrowRight,
  Star,
  BarChart3,
  Headphones,
  Store,
  Stethoscope,
  Briefcase,
  UtensilsCrossed,
  Wrench,
  GraduationCap,
  ChevronDown,
  Phone,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const WHATSAPP_LINK =
  "https://wa.me/5513996781966?text=Ol%C3%A1!%20Tenho%20interesse%20na%20automa%C3%A7%C3%A3o%20de%20atendimento%20por%20WhatsApp.";

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useInView();

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// ─── Navbar ───
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#beneficios", label: "Benefícios" },
    { href: "#como-funciona", label: "Como Funciona" },
    { href: "#nichos", label: "Segmentos" },
    { href: "#precos", label: "Preços" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-9 h-9 sm:w-10 sm:h-10 gradient-bg rounded-xl flex items-center justify-center">
              <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span
              className={`font-bold text-base sm:text-lg ${
                scrolled ? "text-gray-800" : "text-white"
              }`}
            >
              Seu Negócio Online
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  scrolled ? "text-gray-600" : "text-white/80"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-bg text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Falar Conosco
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden ${scrolled ? "text-gray-800" : "text-white"}`}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white rounded-2xl shadow-xl p-6 mb-4 space-y-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-gray-700 font-medium hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center gradient-bg text-white px-6 py-3 rounded-full font-semibold"
            >
              Falar Conosco
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

// ─── Hero ───
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-dark to-dark-light" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-white/90 text-sm">
                Inteligência Artificial no seu WhatsApp
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Seu atendimento no{" "}
              <span className="gradient-text">piloto automático</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-xl leading-relaxed">
              Imagine um assistente que atende seus clientes{" "}
              <strong className="text-white">24 horas por dia</strong>, responde
              dúvidas, qualifica leads e agenda serviços — tudo pelo WhatsApp,
              sem você precisar levantar um dedo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-bg-accent text-dark font-bold px-8 py-4 rounded-full text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 animate-pulse-glow"
              >
                <MessageCircle className="w-5 h-5" />
                Quero Automatizar
              </a>
              <a
                href="#como-funciona"
                className="border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-full text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                Saiba Mais
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="flex items-center gap-6 mt-10 flex-wrap">
              <div className="flex -space-x-3">
                {[
                  "bg-blue-500",
                  "bg-green-500",
                  "bg-yellow-500",
                  "bg-red-500",
                ].map((color, i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 rounded-full ${color} border-2 border-dark flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {["M", "J", "A", "R"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-white/60 text-sm">
                  Empresas já automatizando
                </p>
              </div>
            </div>
          </div>

          {/* Right — Chat mockup */}
          <div className="animate-float hidden lg:block">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-2xl max-w-md mx-auto">
              {/* Phone header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">Assistente Virtual</p>
                  <p className="text-green-400 text-sm flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full" />
                    Online agora
                  </p>
                </div>
              </div>

              {/* Messages */}
              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="bg-green-600/80 text-white px-4 py-3 rounded-2xl rounded-tr-md max-w-[80%]">
                    <p className="text-sm">
                      Oi, queria saber o preço do serviço
                    </p>
                    <p className="text-[10px] text-white/60 text-right mt-1">
                      20:31
                    </p>
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-white/10 text-white px-4 py-3 rounded-2xl rounded-tl-md max-w-[80%]">
                    <p className="text-sm">
                      Olá! Que bom ter você aqui! Claro, vou te ajudar.
                      Qual serviço você tem interesse?
                    </p>
                    <p className="text-[10px] text-white/40 mt-1">
                      20:31 - Respondido em 3s
                    </p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-green-600/80 text-white px-4 py-3 rounded-2xl rounded-tr-md max-w-[80%]">
                    <p className="text-sm">Vocês fazem orçamento grátis?</p>
                    <p className="text-[10px] text-white/60 text-right mt-1">
                      20:32
                    </p>
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-white/10 text-white px-4 py-3 rounded-2xl rounded-tl-md max-w-[80%]">
                    <p className="text-sm">
                      Sim! O orçamento é totalmente gratuito. Me passa
                      seu nome e o que precisa que já encaminho para nossa
                      equipe!
                    </p>
                    <p className="text-[10px] text-white/40 mt-1">
                      20:32 - Respondido em 2s
                    </p>
                  </div>
                </div>
              </div>

              {/* Typing indicator */}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" />
                  <span
                    className="w-2 h-2 bg-white/40 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <span
                    className="w-2 h-2 bg-white/40 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
                <span className="text-white/40 text-sm">digitando...</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/40" />
      </div>
    </section>
  );
}

// ─── Stats ───
function Stats() {
  const stats = [
    { value: 90, suffix: "%", label: "Redução no tempo de resposta" },
    { value: 24, suffix: "/7", label: "Atendimento ininterrupto" },
    { value: 3, suffix: "x", label: "Mais leads qualificados" },
    { value: 70, suffix: "%", label: "Economia em atendimento" },
  ];

  return (
    <section className="relative -mt-16 z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <p className="text-3xl sm:text-4xl font-extrabold gradient-text">
              <CountUp end={stat.value} suffix={stat.suffix} />
            </p>
            <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Problem / Pain ───
function Problem() {
  const { ref, isVisible } = useInView();
  const pains = [
    "Clientes mandando mensagem e ficando sem resposta",
    "Perder vendas por demorar pra responder",
    "Não conseguir atender fora do horário comercial",
    "Gastar horas respondendo as mesmas perguntas",
    "Leads esfriando porque ninguém fez follow-up",
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className={`text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          Você se identifica com alguma dessas situações?
        </h2>
        <div className="space-y-4 mt-10 max-w-2xl mx-auto">
          {pains.map((pain, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-red-100 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <X className="w-4 h-4 text-red-500" />
              </div>
              <p className="text-gray-700 text-left text-sm sm:text-base">{pain}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-lg sm:text-xl text-gray-600">
          Se você disse &quot;sim&quot; pra qualquer uma dessas...{" "}
          <strong className="text-primary">nós temos a solução.</strong>
        </p>
      </div>
    </section>
  );
}

// ─── Benefits ───
function Benefits() {
  const { ref, isVisible } = useInView();
  const benefits = [
    {
      icon: Clock,
      title: "Atendimento 24/7",
      desc: "Seu bot trabalha enquanto você dorme. Clientes atendidos a qualquer hora, inclusive feriados e fins de semana.",
    },
    {
      icon: Zap,
      title: "Respostas Instantâneas",
      desc: "Respostas em segundos, não minutos. Seus clientes não esperam — e quem responde primeiro, vende mais.",
    },
    {
      icon: Users,
      title: "Qualificação de Leads",
      desc: "O bot faz as perguntas certas e identifica quem realmente quer comprar, poupando seu tempo.",
    },
    {
      icon: TrendingUp,
      title: "Mais Vendas",
      desc: "Nenhum lead esquecido. Follow-ups automáticos garantem que ninguém esfrie no seu funil.",
    },
    {
      icon: BarChart3,
      title: "Relatórios e Dados",
      desc: "Saiba quantas pessoas entraram em contato, o que perguntaram e onde estão no funil de vendas.",
    },
    {
      icon: Shield,
      title: "Personalizado Pro Seu Negócio",
      desc: "O bot fala com a cara da sua empresa. Treinado com suas informações, preços e forma de atender.",
    },
  ];

  return (
    <section className="py-16 sm:py-24" id="beneficios" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Benefícios
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            Por que automatizar seu atendimento?
          </h2>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            Enquanto seus concorrentes demoram pra responder, você atende
            instantaneamente e fecha mais negócios.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((b, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 card-hover shadow-sm ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center mb-5">
                <b.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {b.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ───
function HowItWorks() {
  const { ref, isVisible } = useInView();
  const steps = [
    {
      num: "01",
      title: "Você nos conta sobre seu negócio",
      desc: "Entendemos seu serviço, seus clientes e como você atende hoje. Quanto mais detalhes, melhor o bot fica.",
    },
    {
      num: "02",
      title: "Criamos seu assistente personalizado",
      desc: "Configuramos o bot com inteligência artificial treinada nas suas informações, preços e forma de comunicar.",
    },
    {
      num: "03",
      title: "Conectamos ao seu WhatsApp",
      desc: "Integramos tudo ao seu número de WhatsApp Business. Processo simples e sem complicação.",
    },
    {
      num: "04",
      title: "Seu negócio no piloto automático",
      desc: "Pronto! O bot começa a atender, qualificar leads e encaminhar oportunidades reais para você fechar.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-dark" id="como-funciona" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-accent/20 text-accent font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Como Funciona
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Simples de começar, poderoso nos resultados
          </h2>
          <p className="text-white/50 mt-4 text-lg max-w-2xl mx-auto">
            Em poucos dias seu atendimento já está rodando no automático.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`glass-card rounded-2xl p-6 sm:p-8 text-center relative ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <span className="text-5xl font-extrabold text-primary/30">
                {s.num}
              </span>
              <h3 className="text-lg font-bold text-white mt-4 mb-3">
                {s.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              {i < 3 && (
                <ArrowRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 text-primary/40" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Niches ───
function Niches() {
  const { ref, isVisible } = useInView();
  const niches = [
    {
      icon: Store,
      name: "Lojas e Varejo",
      desc: "Catálogo, preços, disponibilidade e pedidos",
    },
    {
      icon: Stethoscope,
      name: "Clínicas e Saúde",
      desc: "Agendamentos, confirmação e lembretes",
    },
    {
      icon: Briefcase,
      name: "Serviços Financeiros",
      desc: "Simulações, qualificação e documentos",
    },
    {
      icon: UtensilsCrossed,
      name: "Restaurantes e Delivery",
      desc: "Cardápio, pedidos e acompanhamento",
    },
    {
      icon: Wrench,
      name: "Prestadores de Serviço",
      desc: "Orçamentos, agendamento e follow-up",
    },
    {
      icon: GraduationCap,
      name: "Educação e Cursos",
      desc: "Matrículas, dúvidas e suporte ao aluno",
    },
    {
      icon: Headphones,
      name: "Suporte Técnico",
      desc: "Triagem, troubleshooting e escalação",
    },
    {
      icon: Users,
      name: "Qualquer Negócio",
      desc: "Se tem atendimento, a gente automatiza",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50" id="nichos" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Segmentos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            Funciona para qualquer tipo de negócio
          </h2>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            Não importa seu nicho — se você atende clientes, a automação vai
            transformar seus resultados.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {niches.map((n, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-5 sm:p-6 text-center card-hover border border-gray-100 shadow-sm ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="w-14 h-14 mx-auto gradient-bg rounded-2xl flex items-center justify-center mb-4">
                <n.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">{n.name}</h3>
              <p className="text-gray-400 text-xs sm:text-sm">{n.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Comparison ───
function Comparison() {
  const { ref, isVisible } = useInView();
  const rows = [
    { label: "Tempo de resposta", sem: "5-30 minutos", com: "Menos de 5 segundos" },
    { label: "Disponibilidade", sem: "Horário comercial", com: "24 horas, 7 dias" },
    { label: "Leads perdidos", sem: "Muitos sem retorno", com: "Zero — todos atendidos" },
    { label: "Follow-up", sem: "Esquece com frequência", com: "Automático e pontual" },
    { label: "Custo mensal", sem: "R$ 2.000+ (funcionário)", com: "A partir de R$ 99/mês" },
    { label: "Escala", sem: "1 atendente = 1 conversa", com: "Ilimitado simultâneo" },
  ];

  return (
    <section className="py-16 sm:py-24" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Comparativo
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            Sem automação vs. Com automação
          </h2>
        </div>

        <div
          className={`bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {/* Header */}
          <div className="grid grid-cols-3 text-center text-sm font-bold">
            <div className="p-4 bg-gray-50 text-gray-600" />
            <div className="p-4 bg-red-50 text-red-600">Sem Automação</div>
            <div className="p-4 gradient-bg text-white">Com Automação</div>
          </div>
          {rows.map((r, i) => (
            <div
              key={i}
              className="grid grid-cols-3 text-center text-xs sm:text-sm border-t border-gray-100"
            >
              <div className="p-3 sm:p-4 font-semibold text-gray-700 bg-gray-50 text-left">
                {r.label}
              </div>
              <div className="p-3 sm:p-4 text-red-500">{r.sem}</div>
              <div className="p-3 sm:p-4 text-primary font-semibold">{r.com}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ───
function Pricing() {
  const { ref, isVisible } = useInView();

  return (
    <section className="py-16 sm:py-24 bg-dark" id="precos" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-accent/20 text-accent font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Investimento
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Preço justo, resultado extraordinário
          </h2>
          <p className="text-white/50 mt-4 text-lg max-w-2xl mx-auto">
            Menos do que você gasta com um café por dia.
          </p>
        </div>

        <div
          className={`grid md:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {/* Implantação */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-white/70 font-semibold text-sm uppercase tracking-wider mb-2">
              Implantação
            </h3>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-5xl font-extrabold text-white">R$ 500</span>
              <span className="text-white/40 mb-2">único</span>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                "Configuração completa do bot",
                "Treinamento com dados do seu negócio",
                "Integração com seu WhatsApp",
                "Personalização de tom e linguagem",
                "Testes e ajustes finais",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/70">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mensal */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden border-2 border-accent/50">
            <div className="absolute top-4 right-4 bg-accent text-dark text-xs font-bold px-3 py-1 rounded-full">
              POPULAR
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-white/70 font-semibold text-sm uppercase tracking-wider mb-2">
              Mensalidade
            </h3>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-5xl font-extrabold text-white">R$ 99</span>
              <span className="text-white/40 mb-2">/mês</span>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                "Bot rodando 24/7 no seu WhatsApp",
                "Suporte técnico contínuo",
                "Atualizações e melhorias",
                "Relatórios de atendimento",
                "Ajustes ilimitados no conteúdo",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/70">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center gradient-bg-accent text-dark font-bold px-8 py-4 rounded-full text-lg hover:opacity-90 transition-all"
            >
              Começar Agora
            </a>
          </div>
        </div>

        <p className="text-center text-white/30 mt-8 text-sm">
          * Sem fidelidade. Cancele quando quiser.
        </p>
      </div>
    </section>
  );
}

// ─── Testimonials ───
function Testimonials() {
  const { ref, isVisible } = useInView();
  const testimonials = [
    {
      name: "Ricardo S.",
      role: "Dono de Oficina Mecânica",
      text: "Antes eu perdia cliente porque não conseguia responder todo mundo. Agora o bot atende na hora e eu só fecho o serviço. Melhor investimento que fiz.",
      stars: 5,
    },
    {
      name: "Camila M.",
      role: "Dentista",
      text: "Meus pacientes adoram a agilidade. O bot agenda, confirma e lembra da consulta. Reduzi 80% das faltas.",
      stars: 5,
    },
    {
      name: "Fernando L.",
      role: "Corretor de Seguros",
      text: "O bot qualifica os leads pra mim. Quando chega na minha mão, já sei exatamente o que o cliente precisa. Minhas vendas triplicaram.",
      stars: 5,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Depoimentos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            Quem usa, recomenda
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 card-hover ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{t.name}</p>
                  <p className="text-gray-400 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ───
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = [
    {
      q: "Preciso ter conhecimento técnico?",
      a: "Não! Nós cuidamos de toda a parte técnica. Você só precisa nos contar sobre seu negócio e como atende seus clientes.",
    },
    {
      q: "Funciona no meu número de WhatsApp?",
      a: "Sim. Conectamos o bot diretamente ao seu WhatsApp Business, mantendo seu número e contatos.",
    },
    {
      q: "O bot vai parecer um robô?",
      a: "De jeito nenhum. Usamos inteligência artificial avançada que conversa de forma natural e humanizada, com a cara do seu negócio.",
    },
    {
      q: "E se o cliente precisar falar com um humano?",
      a: "O bot identifica quando é necessário e transfere a conversa para você ou sua equipe automaticamente.",
    },
    {
      q: "Quanto tempo leva pra ficar pronto?",
      a: "Em média de 3 a 5 dias úteis seu bot já está rodando e atendendo seus clientes.",
    },
    {
      q: "Tem fidelidade ou multa?",
      a: "Não tem fidelidade. Se por qualquer motivo quiser cancelar, basta nos avisar. Sem burocracia.",
    },
    {
      q: "Posso alterar as respostas do bot depois?",
      a: "Com certeza! Ajustes no conteúdo, preços e informações estão inclusos na mensalidade. É só nos pedir.",
    },
  ];

  return (
    <section className="py-16 sm:py-24" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            Perguntas frequentes
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-800 pr-4 text-sm sm:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-500 leading-relaxed text-sm sm:text-base">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ───
function FinalCTA() {
  return (
    <section className="py-16 sm:py-24 gradient-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6">
          Pronto pra colocar seu negócio no piloto automático?
        </h2>
        <p className="text-white/70 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
          Enquanto você lê isso, seus concorrentes podem estar perdendo
          clientes por não responder rápido. Não seja o próximo.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-white text-primary font-bold px-8 sm:px-10 py-4 sm:py-5 rounded-full text-lg sm:text-xl hover:bg-gray-100 transition-all shadow-2xl"
        >
          <Phone className="w-6 h-6" />
          Falar com um Especialista
        </a>
        <p className="text-white/40 mt-6 text-sm">
          Atendimento rápido pelo WhatsApp — sem compromisso
        </p>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer className="bg-dark-light py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">Seu Negócio Online</span>
          </div>
          <div className="flex items-center gap-6 text-white/40 text-sm">
            <a href="#beneficios" className="hover:text-white transition-colors">
              Benefícios
            </a>
            <a href="#como-funciona" className="hover:text-white transition-colors">
              Como Funciona
            </a>
            <a href="#precos" className="hover:text-white transition-colors">
              Preços
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/30 text-sm">
          &copy; {new Date().getFullYear()} Seu Negócio Online. Todos os
          direitos reservados.
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Float Button ───
function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
      aria-label="WhatsApp"
    >
      <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" />
    </a>
  );
}

// ─── Page ───
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Problem />
      <Benefits />
      <HowItWorks />
      <Niches />
      <Comparison />
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
