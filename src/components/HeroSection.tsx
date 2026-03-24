import { useEffect, useRef } from 'react';
import { CheckCircle2, Play } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import heroImage from '../assets/Finanzasfinflitros.jpeg';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  
  const { register, handleSubmit, control } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: ''
    }
  });
  
  const onSubmit = (data: any) => {
    console.log('Lead captured:', data);
    // Reducción de fricción: Redirigir a VSL
    navigate('/vsl');
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade up in texts
      gsap.from('.hero-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
      });

      // Image Reveal and Floating
      gsap.fromTo(
        imageRef.current,
        { y: -20, autoAlpha: 0, scale: 0.98 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 1.5,
          ease: 'power2.out',
        }
      );
      
      gsap.to(imageRef.current, {
        y: 20,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut'
      });

      // Slow pulse on CTA
      gsap.to('.cta-main-btn', {
        scale: 1.02,
        duration: 1.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut'
      });

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-20 pb-16 px-6 lg:px-12 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Left Col: Text & Form */}
        <div className="flex flex-col space-y-8 max-w-xl z-20">
          <div className="space-y-4">
            <h1 className="hero-text text-5xl md:text-6xl font-bold font-heading text-white leading-[1.1]">
              Deja de improvisar con tu dinero. <span className="text-vaporPrimary neon-text-primary block mt-2">Empieza a controlarlo HOY.</span>
            </h1>
            <p className="hero-text text-lg md:text-xl text-vaporText/80 max-w-lg leading-relaxed">
              Aprende a mejorar tus finanzas, proteger a tu familia y crear inversiones simples sin complicarte.
            </p>
          </div>

          <ul className="hero-text space-y-4">
            {[
              'Mejora tus finanzas personales sin estrés',
              'Protege a tu familia con estrategias inteligentes',
              'Invierte de forma simple y rentable'
            ].map((text, i) => (
              <li key={i} className="flex items-start space-x-3 group cursor-default">
                <CheckCircle2 className="w-6 h-6 text-vaporSecondary flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-vaporText/90 font-medium group-hover:text-white transition-colors duration-300">{text}</span>
              </li>
            ))}
          </ul>

          {/* Form */}
          <div className="hero-text p-1 rounded-2xl bg-gradient-to-br from-vaporPrimary/50 via-vaporAccent/30 to-vaporSecondary/20 shadow-[0_0_40px_rgba(138,43,226,0.1)]">
            <div className="glassmorphism p-8 rounded-[15px] bg-vaporCard/90 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-vaporAccent/5 to-transparent pointer-events-none" />
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Tu Nombre" 
                    required
                    {...register('name')}
                    className="w-full bg-vaporBase/60 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-vaporText/50 focus:outline-none focus:border-vaporSecondary focus:ring-1 focus:ring-vaporSecondary shadow-inner transition-all hover:bg-vaporBase/80"
                  />
                  <input 
                    type="email" 
                    placeholder="Tu Correo Electrónico" 
                    required
                    {...register('email')}
                    className="w-full bg-vaporBase/60 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-vaporText/50 focus:outline-none focus:border-vaporSecondary focus:ring-1 focus:ring-vaporSecondary shadow-inner transition-all hover:bg-vaporBase/80"
                  />
                  
                  {/* Phone Input with Country Selection */}
                  <Controller
                    name="phone"
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                      <div className="phone-wrapper group">
                        <PhoneInput
                          placeholder="Tu Teléfono (WhatsApp)"
                          autoFocus={false}
                          defaultCountry="CO"
                          className="hero-phone-input w-full bg-vaporBase/60 border border-white/10 rounded-xl px-5 py-4 text-white focus-within:border-vaporSecondary focus-within:ring-1 focus-within:ring-vaporSecondary transition-all hover:bg-vaporBase/80 font-body"
                          {...field}
                        />
                      </div>
                    )}
                  />
                </div>
                
                <button 
                  type="submit"
                  className="cta-main-btn w-full bg-gradient-to-r from-vaporPrimary to-vaporAccent hover:from-vaporAccent hover:to-vaporPrimary text-white font-heading font-black uppercase tracking-wider py-5 rounded-xl shadow-[0_0_25px_rgba(138,43,226,0.4)] hover:shadow-[0_0_40px_rgba(255,45,149,0.6)] transition-all duration-300 flex items-center justify-center space-x-3 group"
                >
                  <span>QUIERO VER LA CLASE AHORA</span>
                  <Play className="w-5 h-5 fill-current group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center justify-center space-x-2 text-xs text-vaporText/40 mt-2 font-medium tracking-wide">
                  <div className="w-1.5 h-1.5 rounded-full bg-vaporSecondary animate-pulse"></div>
                  <span>ACCESO INMEDIATO. 100% GRATIS.</span>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Right Col: Image */}
        <div className="relative w-full h-[500px] lg:h-[750px] flex items-center justify-center lg:justify-end z-10 px-4 md:px-0">
          <div ref={imageRef} className="relative w-full max-w-lg h-auto aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_0_60px_rgba(138,43,226,0.3)] border-2 border-white/10 group">
            <div className="absolute inset-0 bg-gradient-to-t from-vaporBase via-transparent to-transparent z-10" />
            <img 
              src={heroImage}
              alt="Mujer fintech empoderada" 
              className="w-full h-full object-cover object-top filter group-hover:scale-105 transition-transform duration-700 relative z-0"
            />
            
            {/* Visual Overlays */}
            <div className="absolute top-10 right-10 z-20 glassmorphism px-4 py-2 rounded-xl flex items-center space-x-2 border border-vaporSecondary/30 animate-float-slow">
              <div className="w-2 h-2 rounded-full bg-vaporSecondary animate-pulse"></div>
              <span className="text-xs font-black text-white tracking-widest uppercase">PORTFOLIO +32%</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background visual element */}
      <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-vaporSecondary/10 blur-[150px] -z-10 rounded-full animate-pulse-slow"></div>
    </section>
  );
}
