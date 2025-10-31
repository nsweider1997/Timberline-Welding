import { Flame, Wrench, Scissors, Phone, Mail, MapPin, Menu, X, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: Flame,
      title: 'Fabrication',
      description: 'Custom metalwork and fabrication services tailored to your specific needs. From concept to completion, we bring your vision to life.',
    },
    {
      icon: Wrench,
      title: 'Repairs',
      description: 'Expert welding repairs for equipment, structures, and machinery. We fix it right the first time, minimizing downtime.',
    },
    {
      icon: Scissors,
      title: 'Material Cutting',
      description: 'Precision cutting services for various materials. Clean, accurate cuts that meet your exact specifications.',
    },
  ];

  const galleryItems = [
    {
      title: 'Custom Steel Gate',
      category: 'Fabrication',
      description: 'Hand-crafted ornamental steel gate with intricate welded details',
    },
    {
      title: 'Industrial Repair',
      category: 'Repairs',
      description: 'Heavy machinery structural repair and reinforcement',
    },
    {
      title: 'Precision Cut Frame',
      category: 'Cutting',
      description: 'CNC plasma cut steel frame for custom trailer build',
    },
    {
      title: 'Metal Staircase',
      category: 'Fabrication',
      description: 'Custom industrial staircase with safety railings',
    },
    {
      title: 'Equipment Mount',
      category: 'Fabrication',
      description: 'Heavy-duty equipment mounting bracket and support',
    },
    {
      title: 'Structural Beam',
      category: 'Repairs',
      description: 'Load-bearing beam crack repair and reinforcement',
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-zinc-900/95 backdrop-blur-sm border-b border-zinc-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <Flame className="w-8 h-8 text-orange-500" strokeWidth={2.5} />
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Timberline Welding</h1>
                <p className="text-xs text-zinc-400 tracking-wide">MOBILE WELDING SERVICES</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('services')} className="text-zinc-300 hover:text-orange-500 transition-colors font-medium">
                Services
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-zinc-300 hover:text-orange-500 transition-colors font-medium">
                Gallery
              </button>
              <button onClick={() => scrollToSection('about')} className="text-zinc-300 hover:text-orange-500 transition-colors font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('contact')} className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-md font-semibold transition-colors">
                Contact Us
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-zinc-800">
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-zinc-300 hover:text-orange-500 transition-colors">
                Services
              </button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left px-4 py-2 text-zinc-300 hover:text-orange-500 transition-colors">
                Gallery
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 text-zinc-300 hover:text-orange-500 transition-colors">
                About
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-zinc-300 hover:text-orange-500 transition-colors">
                Contact Us
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900"></div>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
              Quality Welding,
              <br />
              <span className="text-orange-500">Wherever You Need It</span>
            </h2>
            <p className="text-xl sm:text-2xl text-zinc-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              Professional mobile welding services for fabrication, repairs, and material cutting.
              Built on craftsmanship and reliability.
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-md text-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-orange-500/20"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Services</h3>
            <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-zinc-900 p-6 sm:p-8 rounded-lg border border-zinc-700 hover:border-orange-500 transition-all duration-300 group hover:shadow-xl hover:shadow-orange-500/10"
              >
                <service.icon className="w-12 h-12 text-orange-500 mb-6 group-hover:scale-110 transition-transform" strokeWidth={2} />
                <h4 className="text-xl sm:text-2xl font-bold text-white mb-4">{service.title}</h4>
                <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Finest Work</h3>
            <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-zinc-300">Quality craftsmanship you can see</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className="group relative bg-zinc-900 rounded-lg border border-zinc-700 overflow-hidden hover:border-orange-500 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent"></div>
                  <ImageIcon className="w-20 h-20 text-zinc-700 group-hover:text-orange-500/50 transition-colors" strokeWidth={1.5} />
                  <div className="absolute top-3 right-3">
                    <span className="bg-orange-500/90 text-white text-xs px-3 py-1 rounded-full font-semibold">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl sm:text-5xl font-bold text-white mb-6">Built on Quality & Reliability</h3>
              <div className="space-y-4 text-zinc-300 text-lg leading-relaxed">
                <p>
                  At Timberline Welding, we bring professional welding services directly to your location.
                  Our mobile unit is fully equipped to handle projects of any size, from quick repairs to
                  complex custom fabrication.
                </p>
                <p>
                  With years of experience and a commitment to excellence, we've built our reputation on
                  quality workmanship, reliability, and customer satisfaction. Every weld meets the highest
                  industry standards.
                </p>
                <p>
                  Whether you're in construction, agriculture, manufacturing, or need residential services,
                  we have the expertise and equipment to get the job done right.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-10">
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">100+</div>
                  <div className="text-zinc-400 text-xs sm:text-sm">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">24/7</div>
                  <div className="text-zinc-400 text-xs sm:text-sm">Emergency Service</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">5★</div>
                  <div className="text-zinc-400 text-xs sm:text-sm">Customer Rated</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-orange-500/20 to-zinc-800 rounded-lg border-2 border-orange-500/30 p-8 flex items-center justify-center">
                <Flame className="w-64 h-64 text-orange-500/40" strokeWidth={1.5} />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-orange-500/10 rounded-lg border border-orange-500/20 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl sm:text-5xl font-bold text-white mb-4">Get In Touch</h3>
            <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-zinc-300">Ready to start your project? Contact us today for a free quote.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-700 text-center group hover:border-orange-500 transition-colors">
              <Phone className="w-10 h-10 text-orange-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-semibold text-white mb-2">Phone</h4>
              <p className="text-zinc-400 break-words">(555) 123-4567</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-700 text-center group hover:border-orange-500 transition-colors">
              <Mail className="w-10 h-10 text-orange-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-semibold text-white mb-2">Email</h4>
              <p className="text-zinc-400 break-all text-sm">info@timberlinewelding.com</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-700 text-center group hover:border-orange-500 transition-colors">
              <MapPin className="w-10 h-10 text-orange-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-semibold text-white mb-2">Service Area</h4>
              <p className="text-zinc-400">Mobile Service Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Flame className="w-6 h-6 text-orange-500" strokeWidth={2.5} />
            <span className="text-xl font-bold text-white">Timberline Welding</span>
          </div>
          <p className="text-zinc-500">© 2025 Timberline Welding. All rights reserved.</p>
          <p className="text-zinc-600 text-sm mt-2">Professional Mobile Welding Services</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
