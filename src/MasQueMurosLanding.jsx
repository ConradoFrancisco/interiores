import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Home, Building, Key, Star, Quote, ArrowRight, Instagram, Linkedin, Facebook } from 'lucide-react';

const MasQueMurosLanding = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Ana García",
      role: "Propietaria Airbnb",
      text: "Transformaron mi departamento en una joya rentable. La ocupación subió al 90% desde la remodelación. Entendieron perfectamente el balance entre estética instagrammable y durabilidad.",
      image: "/api/placeholder/100/100"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      role: "Director Creativo",
      text: "Nuestras nuevas oficinas comunican exactamente quienes somos. Es un espacio funcional pero con un carácter estético impresionante. El equipo captó nuestra identidad al instante.",
      image: "/api/placeholder/100/100"
    },
    {
      id: 3,
      name: "Familia Martínez",
      role: "Residencial",
      text: "Nuestra casa ahora tiene un flujo natural que antes no existía. Cada rincón está pensado. Vivimos mejor, así de simple. Gracias por escuchar cada detalle.",
      image: "/api/placeholder/100/100"
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-gray-800 font-sans selection:bg-[#63262C] selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50 transition-all duration-300">
        <div className="container mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-[#63262C] text-white flex items-center justify-center font-bold text-lg rounded-sm shadow-md group-hover:bg-[#4a1c21] transition-colors">
              M
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900 group-hover:text-[#63262C] transition-colors">MÁS QUE MUROS</span>
          </div>
          <div className="hidden md:flex space-x-10 text-xs font-semibold tracking-widest uppercase text-gray-500">
            <a href="#proyectos" className="hover:text-[#63262C] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#63262C] hover:after:w-full after:transition-all">Proyectos</a>
            <a href="#servicios" className="hover:text-[#63262C] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#63262C] hover:after:w-full after:transition-all">Servicios</a>
            <a href="#testimonios" className="hover:text-[#63262C] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#63262C] hover:after:w-full after:transition-all">Clientes</a>
            <a href="#contacto" className="text-[#63262C] font-bold border-b-2 border-[#63262C] pb-0.5 hover:border-[#4a1c21] hover:text-[#4a1c21] transition-all">Contacto</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Parallax Effect */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-gray-900/40 to-[#F9F8F6] z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" 
            alt="Arquitectura Interior Moderna" 
            className="w-full h-full object-cover scale-105 animate-[kenburns_20s_ease-out_infinite_alternate]"
          />
        </div>
        
        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto mt-20">
          <div className="inline-block mb-6 px-4 py-1.5 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white font-medium">Arquitectura & Diseño Integral</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight text-white tracking-tight drop-shadow-xl">
            Diseños que <br className="hidden md:block" /> funcionan en la <span className="text-white italic font-serif relative z-10 after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-full after:h-4 after:bg-[#63262C] after:-z-10 after:opacity-80 after:transform after:-rotate-1">vida real</span>.
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-100 mb-12 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md">
            Dejamos de lado los renders imposibles. Creamos espacios que no solo se ven bien, sino que elevan tu calidad de vida y rentabilidad todos los días.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button className="group bg-[#63262C] text-white px-10 py-5 text-sm uppercase tracking-widest font-bold hover:bg-[#4a1c21] transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-[#63262C]/30 flex items-center gap-3">
              Iniciar Proyecto
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group bg-white/10 backdrop-blur-sm border border-white/30 text-white px-10 py-5 text-sm uppercase tracking-widest font-bold hover:bg-white hover:text-gray-900 transition-all transform hover:-translate-y-1 shadow-lg">
              Ver Portafolio
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-70">
          <span className="text-[10px] text-white uppercase tracking-widest">Descubre más</span>
          <div className="w-px h-12 bg-white/50"></div>
        </div>
      </header>

      {/* Introduction */}
      <section className="py-32 px-6 bg-[#F9F8F6]">
        <div className="container mx-auto max-w-4xl text-center">
          <Quote className="w-12 h-12 text-[#63262C]/20 mx-auto mb-8" />
          <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-10 leading-snug">
            "La verdadera arquitectura no se trata solo de construir muros, sino de <span className="font-serif italic text-[#63262C]">crear experiencias</span> que perduren."
          </h2>
          <div className="w-24 h-1 bg-[#63262C] mx-auto"></div>
        </div>
      </section>

      {/* Specialized Sections */}
      <section id="servicios" className="py-24 px-6 container mx-auto">
        <div className="flex justify-between items-end mb-16 px-2">
          <div>
            <span className="text-[#63262C] text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Nuestros Servicios</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Especialidades</h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-bold text-[#63262C] hover:translate-x-1 transition-transform border-b border-transparent hover:border-[#63262C] pb-1">
            VER TODOS LOS SERVICIOS <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1: Residencial */}
          <div className="group relative bg-white p-10 h-[500px] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-end items-start border border-gray-100">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#63262C]/5 rounded-bl-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700"></div>
            
            <div className="mb-auto mt-4 p-4 bg-[#F9F8F6] rounded-full group-hover:bg-[#63262C] transition-colors duration-500">
              <Home className="w-8 h-8 text-[#63262C] group-hover:text-white transition-colors duration-500" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 text-gray-900 group-hover:text-[#63262C] transition-colors">Residencial</h3>
              <p className="text-gray-500 mb-8 leading-relaxed font-light">
                Casas y departamentos pensados para ser vividos. Fusionamos estética con funcionalidad diaria para tu confort real.
              </p>
              <a href="#" className="inline-flex items-center text-xs font-bold tracking-widest text-gray-900 uppercase border-b-2 border-gray-200 pb-2 group-hover:border-[#63262C] transition-all">
                Explorar <ArrowRight className="w-4 h-4 ml-2 group-hover:ml-3 transition-all" />
              </a>
            </div>
          </div>

          {/* Card 2: Industrial */}
          <div className="group relative bg-white p-10 h-[500px] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-end items-start border border-gray-100">
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#63262C]/5 rounded-bl-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700"></div>
            
            <div className="mb-auto mt-4 p-4 bg-[#F9F8F6] rounded-full group-hover:bg-[#63262C] transition-colors duration-500">
              <Building className="w-8 h-8 text-[#63262C] group-hover:text-white transition-colors duration-500" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 text-gray-900 group-hover:text-[#63262C] transition-colors">Comercial</h3>
              <p className="text-gray-500 mb-8 leading-relaxed font-light">
                Oficinas y locales que comunican identidad. Espacios eficientes que impulsan la productividad de tu equipo.
              </p>
              <a href="#" className="inline-flex items-center text-xs font-bold tracking-widest text-gray-900 uppercase border-b-2 border-gray-200 pb-2 group-hover:border-[#63262C] transition-all">
                Explorar <ArrowRight className="w-4 h-4 ml-2 group-hover:ml-3 transition-all" />
              </a>
            </div>
          </div>

          {/* Card 3: Airbnb */}
          <div className="group relative bg-[#63262C] p-10 h-[500px] shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden flex flex-col justify-end items-start text-white transform md:-translate-y-6">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-bl-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700"></div>
            
            <div className="mb-auto mt-4 p-4 bg-white/10 backdrop-blur-sm rounded-full">
              <Key className="w-8 h-8 text-white" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 text-white">Especial Airbnb</h3>
              <p className="text-white/80 mb-8 leading-relaxed font-light">
                Diseño estratégico para maximizar rentabilidad combinando durabilidad con el "factor wow" de Instagram.
              </p>
              <a href="#" className="inline-flex items-center text-xs font-bold tracking-widest text-white uppercase border-b-2 border-white/30 pb-2 group-hover:border-white transition-all">
                Ver Portafolio <ArrowRight className="w-4 h-4 ml-2 group-hover:ml-3 transition-all" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Slider */}
      <section id="testimonios" className="py-24 bg-white relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-[#F9F8F6] rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F9F8F6] rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="lg:w-5/12 ml-auto">
               <div className="relative">
                 <div className="absolute -top-10 -left-10 text-9xl text-gray-100 font-serif opacity-50 select-none">"</div>
                 <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Lo que dicen <br />nuestros clientes</h2>
                 <p className="text-gray-500 mb-10 font-light text-lg">
                   La arquitectura es un servicio personal. Nuestro mayor orgullo es la relación que construimos con quienes habitan nuestros espacios.
                 </p>
                 
                 <div className="flex gap-4">
                  <button 
                    onClick={prevTestimonial}
                    className="w-14 h-14 border border-gray-200 text-gray-400 hover:border-[#63262C] hover:text-[#63262C] transition-all rounded-full flex items-center justify-center bg-white"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={nextTestimonial}
                    className="w-14 h-14 bg-[#63262C] text-white hover:bg-[#4a1c21] transition-colors rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transform hover:scale-105"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
               </div>
            </div>

            <div className="lg:w-7/12 w-full">
              <div className="bg-[#F9F8F6] p-10 md:p-16 rounded-2xl relative shadow-sm">
                <Quote className="text-[#63262C] w-12 h-12 mb-8" />
                
                <div className="min-h-[200px] flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 text-[#63262C]" fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-xl md:text-3xl text-gray-800 italic mb-10 font-serif leading-relaxed">
                      "{testimonials[activeTestimonial].text}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-5 border-t border-gray-200 pt-8">
                    <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden shrink-0">
                       <img src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonials[activeTestimonial].name}</h4>
                      <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{testimonials[activeTestimonial].role}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                 <div className="w-8 h-8 bg-white text-[#1a1a1a] flex items-center justify-center font-bold text-sm rounded-sm">
                  M
                </div>
                <h3 className="text-2xl font-bold tracking-tight">MÁS QUE MUROS</h3>
              </div>
              <p className="text-gray-400 max-w-sm mb-8 font-light text-lg">
                Estudio de arquitectura enfocado en soluciones reales. Diseñamos espacios donde la vida sucede, combinando técnica, emoción y rentabilidad.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 border border-gray-700 hover:border-[#63262C] hover:bg-[#63262C] flex items-center justify-center rounded-full transition-all text-gray-400 hover:text-white"><Instagram className="w-5 h-5"/></a>
                <a href="#" className="w-10 h-10 border border-gray-700 hover:border-[#63262C] hover:bg-[#63262C] flex items-center justify-center rounded-full transition-all text-gray-400 hover:text-white"><Linkedin className="w-5 h-5"/></a>
                <a href="#" className="w-10 h-10 border border-gray-700 hover:border-[#63262C] hover:bg-[#63262C] flex items-center justify-center rounded-full transition-all text-gray-400 hover:text-white"><Facebook className="w-5 h-5"/></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8 text-white">Estudio</h4>
              <ul className="space-y-4 text-gray-400 font-light">
                <li><a href="#" className="hover:text-[#63262C] transition-colors">Proyectos</a></li>
                <li><a href="#" className="hover:text-[#63262C] transition-colors">Servicios</a></li>
                <li><a href="#" className="hover:text-[#63262C] transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-[#63262C] transition-colors">Contacto</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8 text-white">Contacto</h4>
              <ul className="space-y-4 text-gray-400 font-light">
                <li className="flex flex-col">
                  <span className="text-xs text-gray-500 uppercase tracking-wider mb-1">Email</span>
                  <a href="mailto:info@masquemuros.com" className="hover:text-white transition-colors">info@masquemuros.com</a>
                </li>
                <li className="flex flex-col">
                  <span className="text-xs text-gray-500 uppercase tracking-wider mb-1">Teléfono</span>
                  <a href="tel:+5491155550000" className="hover:text-white transition-colors">+54 9 11 5555-0000</a>
                </li>
                 <li className="flex flex-col">
                  <span className="text-xs text-gray-500 uppercase tracking-wider mb-1">Oficina</span>
                  <span>Av. Libertador 2000, Buenos Aires</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
            <p>&copy; 2024 Más que Muros Arquitectura. Todos los derechos reservados.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-gray-400">Privacidad</a>
               <a href="#" className="hover:text-gray-400">Términos</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MasQueMurosLanding;
