import React from 'react';
import { ExternalLink, Github, ShoppingCart, Users, Figma } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "E-commerce Web App",
      description: "Fully responsive online store with shopping cart functionality and seamless API integration for product management.",
      tech: ["React.js", "Next.js", "Tailwind CSS", "Axios", "JavaScript"],
      image: "https://images.pexels.com/photos/3584994/pexels-photo-3584994.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: ShoppingCart,
      gradient: "from-blue-500 to-purple-600",
      features: ["Shopping Cart", "API Integration", "Responsive Design", "User Authentication"]
    },
    {
      title: "CRM Dashboard",
      description: "User-friendly interface for comprehensive contact management with intuitive design and smooth user experience.",
      tech: ["React.js", "Tailwind CSS", "JavaScript", "Axios"],
      image: "https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: Users,
      gradient: "from-green-500 to-blue-500",
      features: ["Contact Management", "Dashboard Analytics", "Data Visualization", "Export Features"]
    }
  ];

  const uiuxProjects = [
    {
      title: "Mobile Banking App UI",
      description: "Complete UI design for a modern banking application with user-centered design principles.",
      type: "Mobile Design",
      tools: ["Figma", "UI/UX Design", "Prototyping"]
    },
    {
      title: "E-learning Platform",
      description: "Comprehensive design system for an educational platform with interactive elements.",
      type: "Web Design",
      tools: ["Figma", "Design System", "User Research"]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Featured <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Showcase of my development work and UI/UX design projects
          </p>
        </div>

        {/* Development Projects */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Development Projects</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-80 flex items-center justify-center`}>
                      <IconComponent size={48} className="text-white" />
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                    
                    <div className="mb-4">
                      <h5 className="font-semibold text-gray-700 mb-2">Key Features:</h5>
                      <div className="flex flex-wrap gap-2">
                        {project.features.map((feature, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h5 className="font-semibold text-gray-700 mb-2">Tech Stack:</h5>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, idx) => (
                          <span key={idx} className={`bg-gradient-to-r ${project.gradient} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex space-x-4">
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors duration-200">
                        <Github size={18} />
                        <span>Code</span>
                      </button>
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors duration-200">
                        <ExternalLink size={18} />
                        <span>Live Demo</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* UI/UX Design Showcase */}
        <div>
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">UI/UX Design Showcase</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {uiuxProjects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-3 rounded-full text-white mr-4">
                    <Figma size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800">{project.title}</h4>
                    <span className="text-sm text-purple-600 font-medium">{project.type}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="mb-4">
                  <h5 className="font-semibold text-gray-700 mb-2">Design Tools:</h5>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, idx) => (
                      <span key={idx} className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button className="flex items-center space-x-2 text-pink-600 hover:text-pink-700 transition-colors duration-200 font-medium">
                  <ExternalLink size={18} />
                  <span>View Design</span>
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 max-w-2xl mx-auto">
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Design Process</h4>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-pink-600 font-bold text-lg">1</div>
                  <div className="text-sm text-gray-700">User Research</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-purple-600 font-bold text-lg">2</div>
                  <div className="text-sm text-gray-700">Wireframing</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-blue-600 font-bold text-lg">3</div>
                  <div className="text-sm text-gray-700">Prototyping</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-green-600 font-bold text-lg">4</div>
                  <div className="text-sm text-gray-700">Testing</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;