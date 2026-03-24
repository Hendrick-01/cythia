import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const testimonials = [
  { text: "Ahora entiendo cómo manejar mi dinero sin miedo.", author: "María G.", avatar: "https://i.pravatar.cc/150?u=maria" },
  { text: "Protegí a mi familia y empecé a invertir fácil.", author: "Carlos R.", avatar: "https://i.pravatar.cc/150?u=carlos" },
  { text: "Todo explicado claro, sin humo.", author: "Laura M.", avatar: "https://i.pravatar.cc/150?u=laura" },
];

export default function SocialProof() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entry animation
      gsap.from('.proof-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });

      // Seamless Infinite Loop Marquee
      // We animate to -25% because we have 4 copies of the list [...t, ...t, ...t, ...t]
      // Or we can just calculate the width.
      gsap.to(scrollRef.current, {
        x: '-25%',
        duration: 20,
        repeat: -1,
        ease: 'none',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 relative z-10 overflow-hidden w-full bg-vaporBase/60 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-white">
            Lo que dicen los que ya <span className="text-vaporAccent neon-text-primary">tomaron el control</span>
          </h2>
        </div>

        <div className="overflow-hidden">
          <div 
            ref={scrollRef}
            className="flex gap-8 w-max pb-12"
          >
            {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="proof-card min-w-[320px] md:min-w-[420px] glassmorphism p-10 rounded-[40px] border border-white/10 bg-vaporCard/70 hover:bg-vaporCard/90 hover:border-vaporSecondary/30 hover:shadow-[0_0_50px_rgba(0,212,255,0.1)] transition-all duration-500 transform hover:-translate-y-2 group cursor-default h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1 mb-8">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-5 h-5 text-vaporSecondary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-white font-medium text-xl leading-relaxed italic group-hover:text-vaporSecondary/90 transition-colors duration-300">"{t.text}"</p>
                </div>
                
                <div className="flex items-center space-x-5 mt-10 pt-8 border-t border-white/5">
                  <div className="w-14 h-14 rounded-full border-2 border-vaporSecondary/30 overflow-hidden group-hover:border-vaporSecondary transition-colors duration-300 shadow-lg">
                    <img src={t.avatar} alt={t.author} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg tracking-wide">{t.author}</p>
                    <p className="text-vaporText/50 text-sm uppercase tracking-widest font-heading font-semibold">Usuario Verificado</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
