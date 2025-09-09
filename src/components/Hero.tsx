
import { Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative flex items-center justify-center min-h-screen overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-500/20 to-pink-500/20"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute rounded-full top-20 left-20 w-72 h-72 bg-purple-500/20 mix-blend-multiply filter blur-xl animate-pulse"></div>
      <div className="absolute delay-75 rounded-full top-40 right-20 w-80 h-80 bg-pink-500/20 mix-blend-multiply filter blur-xl animate-pulse"></div>
      <div className="absolute delay-150 rounded-full -bottom-8 left-40 w-96 h-96 bg-blue-500/20 mix-blend-multiply filter blur-xl animate-pulse"></div>

      <div className="relative z-10 max-w-4xl px-6 mx-auto text-center text-white">
        {/* Profile Image Placeholder */}
        <div className="flex items-center justify-center w-40 h-40 mx-auto mb-8 text-6xl font-bold rounded-full shadow-2xl bg-gradient-to-br from-purple-400 to-pink-400 animate-bounce">
          SA
        </div>

        <div className="space-y-6 animate-fade-in">
          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            <span className="block">Hello, I'm</span>
            <span className="text-transparent bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 bg-clip-text animate-gradient">
              Sadique Ameen
            </span>
          </h1>
          
          <div className="space-y-2 text-2xl text-gray-200 md:text-3xl">
            <div className="animate-type-writer">
              <span>Frontend Developer</span> <span className="text-pink-400">|</span> <span>UI/UX Enthusiast</span>
            </div>
            </div>

          <p className="max-w-2xl mx-auto text-xl leading-relaxed text-gray-300">
            Passionate about creating beautiful, functional web experiences with modern technologies
          </p>

          <div className="flex flex-col items-center justify-center gap-4 mt-8 sm:flex-row">
               
            <button 
              onClick={scrollToAbout}
              className="px-8 py-4 text-lg font-semibold text-white duration-300 border-2 border-white rounded-full bg-gray-100transition-all hover:bg-white hover:text-purple-900 hover:-translate-y-1 animate-bounce">
              Contact Me
            </button>
          </div>

          <div className="flex justify-center mt-8 space-x-6">
            <a href="https://github.com/ameentechie" target="_blank" rel="noopener noreferrer" className="text-gray-300 transition-all duration-200 transform hover:text-white hover:scale-110">
              <Github size={32} />
            </a>
            <a href="https://www.linkedin.com/in/sadique-ameen-779872222" target="_blank" rel="noopener noreferrer" className="text-gray-300 transition-all duration-200 transform hover:text-white hover:scale-110">
              <Linkedin size={32} />
            </a>
            <a href="mailto:sadiqeameenk@gmail.com" className="text-gray-300 transition-all duration-200 transform hover:text-white hover:scale-110">
              <Mail size={32} />
            </a>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default Hero;