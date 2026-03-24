import { useEffect, useRef } from 'react';
import { AlertOctagon, Frown, ShieldAlert } from 'lucide-react';
import gsap from 'gsap';

const pains = [
  {
    icon: <Frown className="w-10 h-10 text-vaporAccent" />,
    title: "No sabes en qué se va tu dinero",
    desc: "Llegas a fin de mes preguntándote de dónde salió tanto gasto invisible.",
  },
  {
    icon: <ShieldAlert className="w-10 h-10 text-vaporAccent" />,
    title: "Te preocupa el futuro de tu familia",
    desc: "Sientes que no tienes un respaldo sólido o un plan si las cosas salen mal.",
  },
  {
    icon: <AlertOctagon className="w-10 h-10 text-vaporAccent" />,
    title: "Invertir te parece complicado o riesgoso",
    desc: "Ves a otros multiplicar su capital, pero tienes miedo a perder el tuyo probando cosas raras.",
  },
];

export default function PainBlock() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 90%',
        },
        y: 20,
        duration: 0.8,
      });

      gsap.from('.pain-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        y: 30,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 w-full px-4" id="pain">
      <div className="text-center mb-16 relative">
        <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold font-heading text-white">
          Lo que te está frenando <span className="text-current block border-b-4 border-vaporAccent inline-block pb-2 mt-2">ahora mismo</span>
        </h2>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-32 bg-vaporAccent/5 blur-[80px] -z-10 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pains.map((p, i) => (
          <div key={i} className="pain-card bg-vaporCard/40 backdrop-blur-md border border-vaporAccent/30 rounded-[2rem] p-8 hover:border-vaporAccent shadow-[inset_0_0_20px_rgba(255,45,149,0.05)] hover:shadow-[0_0_30px_rgba(255,45,149,0.2),inset_0_0_20px_rgba(255,45,149,0.1)] transition-all duration-500 transform hover:-translate-y-2 group cursor-default">
            <div className="absolute inset-0 bg-gradient-to-br from-vaporAccent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]"></div>
            <div className="relative z-10">
              <div className="bg-vaporBase/60 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-vaporAccent/20 group-hover:scale-110 group-hover:border-vaporAccent transition-all duration-500 shadow-xl">
                {p.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-vaporAccent transition-colors duration-300">{p.title}</h3>
              <p className="text-vaporText/70 text-lg leading-relaxed font-body group-hover:text-vaporText transition-colors duration-300">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
