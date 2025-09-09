import React from 'react';
import { BookOpen, Award, TrendingUp, Target } from 'lucide-react';

const Learning = () => {
  const learningPath = [
    {
      period: "2024 - Present",
      title: "Advanced Frontend Development",
      description: "Mastering React.js, Next.js, and modern development practices",
      status: "In Progress",
      color: "bg-blue-500"
    },
    {
      period: "2023 - 2024",
      title: "UI/UX Design with Figma",
      description: "1 year of hands-on experience creating user-centered designs",
      status: "Completed",
      color: "bg-green-500"
    },
    {
      period: "2023",
      title: "JavaScript & Web Technologies",
      description: "Building strong foundation in modern web development",
      status: "Completed",
      color: "bg-purple-500"
    }
  ];

  const certifications = [
    "Frontend Development with React",
    "UI/UX Design Principles",
    "JavaScript ES6+ Fundamentals",
    "Responsive Web Design"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Learning & <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Growth</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Continuous learning and adapting to new technologies with passion and dedication
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Learning Timeline */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <TrendingUp className="mr-3 text-purple-600" size={28} />
              Learning Journey
            </h3>
            
            <div className="space-y-8">
              {learningPath.map((item, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start space-x-4">
                    <div className="relative">
                      <div className={`w-4 h-4 ${item.color} rounded-full`}></div>
                      {index !== learningPath.length - 1 && (
                        <div className="absolute top-4 left-1/2 w-0.5 h-16 bg-gray-200 transform -translate-x-1/2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-sm text-purple-600 font-medium">{item.period}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            item.status === 'Completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        <h4 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Certifications */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Award className="mr-3 text-yellow-500" size={28} />
                Certifications & Courses
              </h3>
              
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-full text-white mr-4">
                      <Award size={20} />
                    </div>
                    <span className="text-gray-800 font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8">
              <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Target className="mr-3 text-purple-600" size={24} />
                Learning Philosophy
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-purple-100 p-1 rounded-full mt-1">
                    <BookOpen size={16} className="text-purple-600" />
                  </div>
                  <p className="text-gray-700">
                    <strong>Continuous Learning:</strong> Always staying updated with the latest technologies and best practices
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-1 rounded-full mt-1">
                    <TrendingUp size={16} className="text-blue-600" />
                  </div>
                  <p className="text-gray-700">
                    <strong>Practical Application:</strong> Applying new knowledge immediately in real-world projects
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-pink-100 p-1 rounded-full mt-1">
                    <Target size={16} className="text-pink-600" />
                  </div>
                  <p className="text-gray-700">
                    <strong>Goal-Oriented:</strong> Setting clear learning objectives and tracking progress consistently
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Learning;