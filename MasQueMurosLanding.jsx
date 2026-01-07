import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Home, Building, Key, Star, Quote } from 'lucide-react';

const MasQueMurosLanding = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Ana García",
      role: "Propietaria Airbnb",
      text: "Transformaron mi departamento en una joya. La ocupación subió al 90% desde la remodelación.",
      image: "/api/placeholder/100/100"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      role: "Director Creativo",
      text: "Entendieron perfectamente la identidad de nuestra marca para las nuevas oficinas. Funcional y estético.",
      image: "/api/placeholder/100/100"
    },
    {
      id: 3,
      name: "Familia Martínez",
      role: "Residencial",
      text: "Nuestra casa ahora fluye. Cada espacio tiene un propósito y se siente increíblemente acogedor.",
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
    <div className="min-h-screen bg-stone-50 text-gray-800 font-sans">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-sm shadow-sm z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#63262C] text-white flex items-center justify-center font-bold text-xl rounded-sm">
              M
            </div>
            <span className="text-xl font-bold tracking-tight text-[#63262C]">MÁS QUE MUROS</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#proyectos" className="hover:text-[#63262C] transition-colors">PROYECTOS</a>
            <a href="#servicios" className="hover:text-[#63262C] transition-colors">SERVICIOS</a>
            <a href="#testimonios" className="hover:text-[#63262C] transition-colors">CLIENTES</a>
            <a href="#contacto" className="text-[#63262C] font-bold">CONTACTO</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gray-900/40 z-10"></div>
          {/* Placeholder for Hero Image - Users should replace src */}
          <img 
            src="/api/placeholder/1920/1080" 
            alt="Arquitectura Moderna" 
            className="w-full h-full object-cover grayscale opacity-90"
          />
        </div>
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <p className="text-sm md:text-base tracking-[0.3em] mb-4 uppercase text-gray-200">Arquitectura & Diseño</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Diseños que funcionan en la <span className="text-[#bf8f94]">vida real</span>.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Creamos espacios que no solo se ven bien, sino que elevan tu calidad de vida y rentabilidad.
          </p>
          <button className="bg-[#63262C] text-white px-8 py-4 rounded-none font-medium hover:bg-[#4a1c21] transition-all transform hover:scale-105 duration-300 shadow-lg">
            INICIAR PROYECTO
          </button>
        </div>
      </header>

      {/* Specialized Sections */}
      <section id="servicios" className="py-24 px-6 container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#63262C]">Nuestra Especialidad</h2>
          <div className="w-20 h-1 bg-[#63262C] mx-auto opacity-50"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1: Residencial */}
          <div className="group bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-transparent hover:border-[#63262C]">
            <div className="mb-6 p-4 bg-stone-100 w-16 h-16 flex items-center justify-center rounded-full group-hover:bg-[#63262C] transition-colors duration-300">
              <Home className="w-8 h-8 text-[#63262C] group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Diseño Residencial</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Casas y departamentos pensados para ser vividos. Fusionamos estética con funcionalidad diaria.
            </p>
            <a href="#" className="flex items-center text-[#63262C] font-semibold group-hover:translate-x-2 transition-transform">
              Ver proyectos <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Card 2: Industrial */}
          <div className="group bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-transparent hover:border-[#63262C]">
            <div className="mb-6 p-4 bg-stone-100 w-16 h-16 flex items-center justify-center rounded-full group-hover:bg-[#63262C] transition-colors duration-300">
              <Building className="w-8 h-8 text-[#63262C] group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Diseño Industrial</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Oficinas y locales comerciales que comunican identidad. Espacios eficientes que impulsan tu marca.
            </p>
            <a href="#" className="flex items-center text-[#63262C] font-semibold group-hover:translate-x-2 transition-transform">
              Ver proyectos <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Card 3: Airbnb */}
          <div className="group bg-[#63262C] text-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform md:-translate-y-4">
            <div className="mb-6 p-4 bg-white/10 w-16 h-16 flex items-center justify-center rounded-full">
              <Key className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Especial Airbnb</h3>
            <p className="text-gray-200 mb-6 leading-relaxed">
              Diseño estratégico para maximizar rentabilidad. Creamos experiencias "instagrammables" que atraen huéspedes.
            </p>
            <a href="#" className="flex items-center text-white font-semibold group-hover:translate-x-2 transition-transform">
              Ver portafolio <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Social Proof Slider */}
      <section id="testimonios" className="py-24 bg-stone-100 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            
            <div className="md:w-1/3">
              <span className="text-[#63262C] font-bold tracking-widest uppercase text-sm mb-2 block">Testimonios</span>
              <h2 className="text-4xl font-bold mb-6">Confianza construida</h2>
              <p className="text-gray-600 mb-8">
                Nuestros clientes no solo obtienen un plano, obtienen una solución integral para sus vidas y negocios.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={prevTestimonial}
                  className="p-3 border border-[#63262C] text-[#63262C] hover:bg-[#63262C] hover:text-white transition-colors rounded-full"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextTestimonial}
                  className="p-3 bg-[#63262C] text-white hover:bg-[#4a1c21] transition-colors rounded-full shadow-lg"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="md:w-2/3 relative">
              <div className="bg-white p-10 md:p-14 shadow-xl rounded-sm border-l-8 border-[#63262C] relative z-10 transition-all duration-500 ease-in-out transform">
                <Quote className="absolute top-8 right-8 text-gray-100 w-24 h-24 -z-10" />
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-gray-700 italic mb-8 font-light">
                  "{testimonials[activeTestimonial].text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                     {/* User Avatar Placeholder */}
                    <div className="w-full h-full bg-gray-300"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#63262C]">{testimonials[activeTestimonial].name}</h4>
                    <span className="text-sm text-gray-500 uppercase tracking-wider">{testimonials[activeTestimonial].role}</span>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 -right-4 w-full h-full border-2 border-[#63262C] opacity-20 z-0"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1f1f1f] text-white py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-6 tracking-tight">MÁS QUE MUROS</h3>
            <p className="text-gray-400 max-w-sm mb-6">
              Estudio de arquitectura enfocado en soluciones reales. Diseñamos espacios donde la vida sucede.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#bf8f94]">Contacto</h4>
            <ul className="space-y-4 text-gray-400">
              <li>info@masquemuros.arquitectura</li>
              <li>+54 9 11 5555-0000</li>
              <li>Av. Libertador 2000, Buenos Aires</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#bf8f94]">Social</h4>
            <div className="space-y-2 text-gray-400">
              <a href="#" className="block hover:text-white transition">Instagram</a>
              <a href="#" className="block hover:text-white transition">LinkedIn</a>
              <a href="#" className="block hover:text-white transition">Pinterest</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-600 text-sm container mx-auto">
          &copy; 2024 Más que Muros Arquitectura. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
};

export default MasQueMurosLanding;
