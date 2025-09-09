import React from 'react';
import { MapPin, Calendar, CheckCircle, Building } from 'lucide-react';

const Experience = () => {
  const achievements = [
    "Built responsive UIs using React.js, Next.js, and Tailwind CSS",
    "Integrated RESTful APIs with Axios for seamless data flow",
    "Created reusable components with MUI for consistent design",
    "Worked on ERP projects in hospital and travel domains",
    "Gained valuable Agile teamwork experience"
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Professional <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Building size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Frontend Developer (On-job Trainee)</h3>
                    <p className="text-purple-100">Kiebot Solutions</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center text-purple-100 mb-1">
                    <Calendar size={16} className="mr-2" />
                    <span>July 2024 – July 2025</span>
                  </div>
                  <div className="flex items-center text-purple-100">
                    <MapPin size={16} className="mr-2" />
                    <span>Kerala, India</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8">
              <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="bg-gradient-to-r from-green-400 to-blue-500 w-3 h-3 rounded-full mr-3"></span>
                Key Achievements
              </h4>
              
              <div className="grid gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                    <div className="bg-green-100 p-1 rounded-full mt-1">
                      <CheckCircle size={16} className="text-green-600" />
                    </div>
                    <p className="text-gray-700 flex-1">{achievement}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <h5 className="font-bold text-gray-800 mb-3">Domain Experience</h5>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                    Hospital Management ERP
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
                    Travel Domain Solutions
                  </span>
                  <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                    Agile Development
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;