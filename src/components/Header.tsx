import React , { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container px-6 py-4 mx-auto">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
              Sadique Ameen
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden space-x-8 md:flex">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="font-medium text-gray-100 transition-colors duration-200 hover:text-purple-600"
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="items-center hidden space-x-4 md:flex">
            <a href="/new profile.pdf" target="_blank" download="Sadique_Ameen_CV.pdf" className="flex items-center px-6 py-2 space-x-2 text-white transition-all duration-200 transform rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:-translate-y-1">
              <Download size={16} />
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="text-gray-700 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="pb-4 mt-4 md:hidden">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="py-2 text-left text-gray-700 transition-colors duration-200 hover:text-purple-600"
                >
                  {item.name}
                </button>
              ))}
              <a href="/new profile.pdf" target="_blank" download="Sadique_Ameen_CV.pdf" className="flex items-center justify-center px-6 py-2 mt-4 space-x-2 text-white rounded-full bg-gradient-to-r from-purple-600 to-pink-600">
                <Download size={16} />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;