
import { CheckCircle, Brain, Zap, Palette } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: Brain, text: "Problem-solving mindset", color: "text-blue-500" },
    { icon: Zap, text: "Quick learner", color: "text-yellow-500" },
    { icon: Palette, text: "UI/UX enthusiast with 1-year Figma experience", color: "text-pink-500" }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container px-6 mx-auto">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-800 md:text-5xl">
            About <span className="text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">Me</span>
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-purple-600 to-pink-600"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-gray-700">
                I’m a passionate frontend developer and UI/UX designer with hands-on experience in HTML, CSS, Figma, JavaScript, and frameworks like Next.js, Tailwind CSS, and MUI. I build responsive UI pages and web apps and actively learn new technologies.
              </p>
              
              <div className="space-y-4">
                {highlights.map((highlight, index) => {
                  const IconComponent = highlight.icon;
                  return (
                    <div key={index} className="flex items-center p-4 space-x-3 transition-shadow duration-200 bg-white rounded-lg shadow-sm hover:shadow-md">
                      <div className={`${highlight.color} bg-gray-100 p-2 rounded-full`}>
                        <IconComponent size={24} />
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="text-green-500" size={20} />
                        <span className="font-medium text-gray-800">{highlight.text}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <div className="mx-auto transition-transform duration-300 transform shadow-2xl w-80 h-80 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-3xl rotate-3 hover:rotate-6">
                <div className="absolute flex items-center justify-center text-6xl font-bold text-gray-300 bg-white inset-4 rounded-2xl">
                  👨‍💻
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute p-3 text-white delay-100 bg-yellow-400 rounded-full shadow-lg -top-4 -right-4 animate-bounce">
                <Zap size={24} />
              </div>
              <div className="absolute p-3 text-white delay-200 bg-blue-500 rounded-full shadow-lg -bottom-4 -left-4 animate-bounce">
                <Brain size={24} />
              </div>
              <div className="absolute p-3 text-white delay-300 bg-pink-500 rounded-full shadow-lg top-1/2 -left-6 animate-bounce">
                <Palette size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;