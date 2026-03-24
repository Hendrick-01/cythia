import { useEffect, useRef } from 'react';
import { HelpCircle } from 'lucide-react';
import gsap from 'gsap';

const objections = [
  {
    q: "¿Esto funciona para presupuestos bajos?",
    a: "Totalmente. El sistema está diseñado para que cualquier persona, sin importar su ingreso actual, pueda tomar el control absoluto y empezar a ver ahorros desde el primer mes."
  },
  {
    q: "¿Necesito conocimientos técnicos de finanzas?",
    a: "No. Olvídate de términos complejos. Explicamos todo en lenguaje sencillo para que puedas aplicar las estrategias de inmediato, sin estrés."
  },
  {
    q: "¿Cuánto tiempo me tomará ver resultados?",
    a: "Los resultados en términos de claridad y organización son inmediatos. La mayoría de nuestros usuarios detectan fugas de dinero en su primera semana de aplicación."
  }
];

export default function Objections() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.objection-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 lg:px-12 relative z-10 w-full">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white">
            Supera tus <span className="text-vaporAccent neon-text-primary">obstáculos</span>
          </h2>
          <p className="text-vaporText/60 text-lg">Resolvemos las dudas que te impiden dar el siguiente paso</p>
        </div>

        <div className="space-y-6">
          {objections.map((obj, i) => (
            <div 
              key={i} 
              className="objection-card glassmorphism p-8 rounded-2xl border border-white/5 hover:border-vaporAccent/40 transition-all duration-300 group cursor-default"
            >
              <div className="flex items-start space-x-4">
                <div className="mt-1">
                  <HelpCircle className="w-6 h-6 text-vaporAccent group-hover:scale-110 transition-transform" />
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-bold text-white group-hover:text-vaporAccent transition-colors">
                    {obj.q}
                  </h4>
                  <p className="text-vaporText/70 leading-relaxed">
                    {obj.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
