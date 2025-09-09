import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send,  } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      <div className="container px-6 mx-auto">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            Let's <span className="text-transparent bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text">Connect</span>
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-yellow-400 to-pink-400"></div>
          <p className="max-w-2xl mx-auto mt-6 text-gray-300">
            Ready to collaborate or have a project in mind? Let's discuss how we can work together
          </p>
        </div>

        <div className="grid max-w-6xl gap-12 mx-auto lg:grid-cols-2">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="mb-6 text-2xl font-bold text-white">Get in Touch</h3>
              <p className="mb-8 leading-relaxed text-gray-300">
                I'm always excited to work on new projects and collaborate with fellow developers and designers. 
                Whether you have a project in mind or just want to chat about technology, feel free to reach out!
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-blue-500/20">
                  <Mail className="text-blue-400" size={24} />
                </div>
                <div>
                  <p className="text-gray-300">Email</p>
                  <p className="font-medium text-white">sadiqeameenk@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-green-500/20">
                  <Phone className="text-green-400" size={24} />
                </div>
                <div>
                  <p className="text-gray-300">Phone</p>
                  <p className="font-medium text-white">+91 7593921957</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-purple-500/20">
                  <MapPin className="text-purple-400" size={24} />
                </div>
                <div>
                  <p className="text-gray-300">Location</p>
                  <p className="font-medium text-white">Kerala, India</p>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="mb-4 text-lg font-bold text-white">Follow Me</h4>
              <div className="flex space-x-4">
                <a href="https://github.com/ameentechie" className="p-3 text-gray-400 transition-all duration-200 transform bg-gray-800 rounded-full hover:text-white hover:bg-purple-600 hover:scale-110">
                  <Github size={24} />
                </a>
                <a href=" https://www.linkedin.com/in/sadique-ameen-779872222" className="p-3 text-gray-400 transition-all duration-200 transform bg-gray-800 rounded-full hover:text-white hover:bg-blue-600 hover:scale-110">
                  <Linkedin size={24} />
                </a>
                <a href="sadiqeameenk@gmail.com" className="p-3 text-gray-400 transition-all duration-200 transform bg-gray-800 rounded-full hover:text-white hover:bg-red-600 hover:scale-110">
                  <Mail size={24} />
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl">
            <h3 className="mb-6 text-2xl font-bold text-white">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2 font-medium text-gray-300">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-200 border rounded-lg bg-white/10 border-white/20 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 font-medium text-gray-300">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-200 border rounded-lg bg-white/10 border-white/20 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 font-medium text-gray-300">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-200 border rounded-lg resize-none bg-white/10 border-white/20 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                  placeholder="Tell me about your project or just say hi!"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="flex items-center justify-center w-full py-3 space-x-2 font-semibold text-white transition-all duration-200 transform rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:-translate-y-1"
              >
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 mt-16 text-center border-t border-white/10">
          <p className="text-gray-400">
            © 2024 Sadique Ameen. Crafted with ❤️ and React.js
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;