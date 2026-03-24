import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const steps = [
  { step: '01', title: 'Regístrate arriba', text: 'Accede al formulario con tu email principal.' },
  { step: '02', title: 'Mira el video', text: 'Descubre el método exacto VSL sin compromiso.' },
  { step: '03', title: 'Aplica el sistema', text: 'Copia, pega y recupera la tranquilidad financiera.' },
];

export default function SimpleProcess() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line drawing animation
      gsap.fromTo('.process-line', 
        { scaleY: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 1,
          },
          scaleY: 1,
          transformOrigin: "top top",
          ease: 'none',
        }
      );

      gsap.from('.process-step', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        x: -50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.3,
        ease: 'power2.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 max-w-3xl mx-auto w-full">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold font-heading text-white">
          Empieza en <span className="text-vaporPrimary block neon-text-primary">3 pasos simples</span>
        </h2>
      </div>

      <div className="relative pl-6 md:pl-10">
        <div className="process-line absolute left-6 md:left-10 top-0 w-1 h-full bg-gradient-to-b from-vaporPrimary via-vaporAccent to-transparent rounded-full shadow-[0_0_15px_rgba(138,43,226,0.5)]"></div>
        
        <div className="space-y-16">
          {steps.map((s, i) => (
            <div key={i} className="process-step relative flex items-start group">
              {/* Glow Node */}
              <div className="absolute left-[-26px] md:left-[-36px] w-14 h-14 md:w-20 md:h-20 bg-vaporBase rounded-full flex items-center justify-center border-4 border-vaporPrimary/50 group-hover:border-vaporPrimary group-hover:shadow-[0_0_20px_rgba(138,43,226,0.8)] transition-all duration-300 z-10">
                <span className="text-xl md:text-2xl font-black text-vaporPrimary font-heading drop-shadow-md">{s.step}</span>
              </div>
              
              <div className="ml-10 md:ml-16 pt-2">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{s.title}</h3>
                <p className="text-vaporText/70 text-lg">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
