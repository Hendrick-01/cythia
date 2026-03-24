import { useEffect, useRef } from 'react';
import { Search, ShieldCheck, TrendingUp } from 'lucide-react';
import gsap from 'gsap';

const benefits = [
  {
    icon: <Search className="w-8 h-8 text-vaporSecondary" />,
    title: "Dominar tu dinero sin estrés",
    desc: "Aprende un sistema claro para saber exactamente en qué se va tu dinero y cómo controlarlo.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-vaporSecondary" />,
    title: "Proteger a tu familia inteligentemente",
    desc: "Descubre cómo blindar tu futuro con estrategias reales, no teorías.",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-vaporSecondary" />,
    title: "Invertir sin complicaciones",
    desc: "Entiende cómo hacer crecer tu dinero con métodos simples y rentables.",
  },
];

export default function BenefitsVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.benefit-block', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        y: 30,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.15,
        ease: 'back.out(1.7)',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 w-full px-4 py-24">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-vaporSecondary/10 blur-[100px] -z-10 rounded-full"></div>
      
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">
          La nueva <span className="text-vaporSecondary neon-text-secondary">realidad</span> que construirás
        </h2>
        <p className="text-vaporAccent font-bold uppercase tracking-[0.2em] text-sm italic">
          Esto es lo que pasa cuando tomas el control
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-stretch max-w-6xl mx-auto">
        {benefits.map((b, i) => (
          <div key={i} className="benefit-block flex-1 glassmorphism p-10 rounded-[2.5rem] flex flex-col items-center text-center group bg-vaporCard/90 hover:bg-vaporCard border border-vaporSecondary/20 hover:border-vaporSecondary/60 shadow-[0_0_15px_rgba(0,212,255,0.05)] hover:shadow-[0_0_40px_rgba(0,212,255,0.15)] transition-all duration-500 transform hover:-translate-y-2 cursor-default">
            <div className="w-20 h-20 rounded-full bg-vaporSecondary/10 flex items-center justify-center mb-8 border border-vaporSecondary/30 group-hover:bg-vaporSecondary/30 group-hover:scale-110 transition-all duration-500 shadow-lg">
              {b.icon}
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-vaporSecondary transition-colors duration-300">{b.title}</h3>
            <p className="text-vaporText/80 text-lg leading-relaxed font-body">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
