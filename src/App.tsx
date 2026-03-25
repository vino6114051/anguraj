import { useState } from 'react';
import { Mail, Phone, MapPin, Menu, X, Download, Send, Briefcase, GraduationCap, Code, Globe, User, Calendar, Heart, Award, CheckCircle2, TrendingUp, FileText } from 'lucide-react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen">
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-md shadow-2xl z-50 border-b border-purple-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex justify-between items-center">
          <div className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
            Anguraj V
          </div>

          <div className="hidden lg:flex gap-4 xl:gap-6">
            {['Home', 'About', 'Experience', 'Education', 'Skills', 'Contact'].map((item, idx) => (
              <button
                key={item}
                onClick={() => scrollToSection(['hero', 'about', 'experience', 'education', 'skills', 'contact'][idx])}
                className="text-gray-300 hover:text-pink-400 capitalize transition-all duration-300 font-medium text-sm relative group px-1"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>

          <button
            className="lg:hidden text-gray-300 hover:text-pink-400 transition-colors p-2 rounded-lg hover:bg-purple-800/50"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-slate-800/95 border-t border-purple-500/30 shadow-lg">
            {['Home', 'About', 'Experience', 'Education', 'Skills', 'Contact'].map((item, idx) => (
              <button
                key={item}
                onClick={() => scrollToSection(['hero', 'about', 'experience', 'education', 'skills', 'contact'][idx])}
                className="block w-full text-left px-6 py-4 text-gray-300 hover:bg-gradient-to-r hover:from-purple-900 hover:to-pink-900 hover:text-pink-400 capitalize font-medium transition-all border-b border-purple-500/20 last:border-b-0"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="pt-16">
        <section id="hero" className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black flex items-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
          </div>
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/50 rounded-full">
                  <span className="text-pink-300 font-semibold text-sm">Healthcare Professional</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 leading-tight">
                  Anguraj <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">V</span>
                </h1>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-6">
                  Senior Medical Coder
                </p>
                <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Driven professional with extensive expertise in healthcare coding, compliance, and data analytics. Specialized in ICD-10, CPT coding, and healthcare regulatory frameworks.
                </p>

                <div className="space-y-3 mb-8 max-w-xl mx-auto lg:mx-0">
                  <a href="mailto:anguraj418@gmail.com" className="flex items-center justify-center lg:justify-start gap-3 text-gray-300 hover:text-pink-400 transition-colors group">
                    <div className="p-2 bg-pink-500/20 border border-pink-500/50 rounded-lg group-hover:bg-pink-500/30 transition-colors">
                      <Mail size={18} className="text-pink-400" />
                    </div>
                    <span className="text-sm sm:text-base">anguraj418@gmail.com</span>
                  </a>
                  <a href="tel:+919790540749" className="flex items-center justify-center lg:justify-start gap-3 text-gray-300 hover:text-purple-400 transition-colors group">
                    <div className="p-2 bg-purple-500/20 border border-purple-500/50 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                      <Phone size={18} className="text-purple-400" />
                    </div>
                    <span className="text-sm sm:text-base">+91 97905 40749</span>
                  </a>
                  <div className="flex items-center justify-center lg:justify-start gap-3 text-gray-300">
                    <div className="p-2 bg-cyan-500/20 border border-cyan-500/50 rounded-lg">
                      <MapPin size={18} className="text-cyan-400" />
                    </div>
                    <span className="text-sm sm:text-base">Salem, Tamil Nadu 636141</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  {/* <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                    <Download size={18} />
                    Download Resume
                  </button> */}
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="border-2 border-pink-500 text-pink-400 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:bg-pink-500/10 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Contact Me
                  </button>
                </div>
              </div>

              <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-purple-800/40 via-slate-800/40 to-black/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-purple-500/50">
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-4xl sm:text-5xl font-bold shadow-2xl shadow-purple-500/50">
                          AV
                        </div>
                      </div>
                      <div className="text-center space-y-3">
                        <p className="text-white font-bold text-lg sm:text-xl">Senior Medical Coder</p>
                        <p className="text-gray-300 text-sm">ICD-10 & CPT Specialist</p>
                        <div className="flex flex-wrap justify-center gap-2 pt-4">
                          <span className="px-3 py-1 bg-pink-500/20 border border-pink-500/50 text-pink-300 rounded-full text-xs font-semibold">HEDIS</span>
                          <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/50 text-purple-300 rounded-full text-xs font-semibold">BCBS</span>
                          <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 rounded-full text-xs font-semibold">Medicaid</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-12 sm:py-20 bg-slate-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">About Me</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <div className="bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-purple-500/30">
                <Award size={40} className="text-pink-400 mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Professional Excellence</h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                  Motivated Senior Medical Coder with extensive experience in healthcare analytics, data integration, and comprehensive understanding of medical coding standards and compliance requirements.
                </p>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Specialized in ICD-10 and CPT coding with proven expertise in compliance standards, billing procedures, and healthcare regulatory frameworks. Consistently focused on delivering accurate, efficient work and maintaining the highest standards of data integrity.
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg border border-purple-500/30 hover:shadow-2xl hover:shadow-pink-500/30 hover:border-pink-500/50 transition-all duration-300 group">
                  <div className="flex gap-4">
                    <div className="p-3 bg-pink-500/20 border border-pink-500/50 rounded-xl group-hover:scale-110 transition-transform">
                      <Code size={24} className="text-pink-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-white mb-2 text-base sm:text-lg">Medical Coding</h3>
                      <p className="text-gray-400 text-xs sm:text-sm">ICD-10, CPT, and HCPCS coding expertise with high accuracy standards</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg border border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/30 hover:border-purple-500/50 transition-all duration-300 group">
                  <div className="flex gap-4">
                    <div className="p-3 bg-purple-500/20 border border-purple-500/50 rounded-xl group-hover:scale-110 transition-transform">
                      <TrendingUp size={24} className="text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-white mb-2 text-base sm:text-lg">Healthcare Analytics</h3>
                      <p className="text-gray-400 text-xs sm:text-sm">Data integration and quality measures analysis expertise</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg border border-purple-500/30 hover:shadow-2xl hover:shadow-cyan-500/30 hover:border-cyan-500/50 transition-all duration-300 group">
                  <div className="flex gap-4">
                    <div className="p-3 bg-cyan-500/20 border border-cyan-500/50 rounded-xl group-hover:scale-110 transition-transform">
                      <CheckCircle2 size={24} className="text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-white mb-2 text-base sm:text-lg">Compliance & Quality</h3>
                      <p className="text-gray-400 text-xs sm:text-sm">BCBS, Medicaid, Medicare, and regulatory standards compliance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="py-12 sm:py-20 bg-gradient-to-br from-slate-900 to-purple-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Experience</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-4 sm:left-1/2 transform sm:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-500 via-purple-500 to-cyan-500 rounded-full hidden sm:block"></div>

              <div className="space-y-8 sm:space-y-12">
                <div className="sm:grid sm:grid-cols-2 sm:gap-8">
                  <div className="sm:text-right sm:pr-8">
                    <div className="relative bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-purple-500/30 hover:shadow-2xl hover:shadow-pink-500/30 hover:border-pink-500/50 transition-all duration-300">
                      <div className="absolute -left-3 sm:-right-4 sm:left-auto top-8 w-6 h-6 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full border-4 border-slate-900 shadow-lg"></div>
                      <div className="inline-block px-3 py-1 bg-pink-500/20 border border-pink-500/50 rounded-full mb-4">
                        <span className="text-pink-300 font-semibold text-xs">Current Position</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Senior Medical Coder</h3>
                      <p className="text-pink-400 font-bold mb-1 text-sm sm:text-base">S2M Healthcare Private Limited</p>
                      <p className="text-gray-400 mb-4 text-xs sm:text-sm flex items-center gap-2 justify-start sm:justify-end">
                        <MapPin size={14} />
                        Chennai | Dec 2022 - Present
                      </p>
                      <ul className="text-gray-300 space-y-2 text-xs sm:text-sm text-left">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-pink-400 mt-1 flex-shrink-0" />
                          <span>Managed HEDIS, Apixio, Innovalan, and Centauri projects</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-pink-400 mt-1 flex-shrink-0" />
                          <span>Handled BCBS and Medicaid coding requirements</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-pink-400 mt-1 flex-shrink-0" />
                          <span>Processed complex medical data with high accuracy standards</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-pink-400 mt-1 flex-shrink-0" />
                          <span>Analyzed quality measures and risk adjustment metrics</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-pink-400 mt-1 flex-shrink-0" />
                          <span>Ensured compliance with healthcare regulations</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-pink-400 mt-1 flex-shrink-0" />
                          <span>Also served as Internal Quality Analyst</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="py-12 sm:py-20 bg-slate-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Education</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              <div className="bg-gradient-to-br from-pink-900/30 to-purple-900/30 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-pink-500/30 hover:shadow-2xl hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300 text-center">
                <div className="p-4 bg-pink-500/20 border border-pink-500/50 rounded-2xl w-fit mx-auto mb-4">
                  <GraduationCap size={40} className="text-pink-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Bachelor of Science</h3>
                <p className="text-pink-400 font-bold mb-2 text-sm sm:text-base">Chemistry</p>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 leading-relaxed">Arignar Anna Govt Arts and Science College</p>
                <p className="text-gray-500 text-xs mb-3">2019 - 2022</p>
                <div className="mt-4 pt-4 border-t border-pink-500/30">
                  <p className="text-pink-400 font-bold text-lg sm:text-xl">71%</p>
                  <p className="text-gray-500 text-xs">GPA</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 text-center">
                <div className="p-4 bg-purple-500/20 border border-purple-500/50 rounded-2xl w-fit mx-auto mb-4">
                  <GraduationCap size={40} className="text-purple-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Higher Secondary</h3>
                <p className="text-purple-400 font-bold mb-2 text-sm sm:text-base">HSC</p>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 leading-relaxed">Govt Boys Hr Sec School, Gangavalli</p>
                <p className="text-gray-500 text-xs mb-3">2017 - 2019</p>
                <div className="mt-4 pt-4 border-t border-purple-500/30">
                  <p className="text-purple-400 font-bold text-lg sm:text-xl">53%</p>
                  <p className="text-gray-500 text-xs">GPA</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-900/30 to-slate-900/30 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 text-center md:col-span-2 lg:col-span-1">
                <div className="p-4 bg-cyan-500/20 border border-cyan-500/50 rounded-2xl w-fit mx-auto mb-4">
                  <GraduationCap size={40} className="text-cyan-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Secondary School</h3>
                <p className="text-cyan-400 font-bold mb-2 text-sm sm:text-base">SSLC</p>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 leading-relaxed">Govt Boys Hr Sec School, Gangavalli</p>
                <p className="text-gray-500 text-xs mb-3">2017</p>
                <div className="mt-4 pt-4 border-t border-cyan-500/30">
                  <p className="text-cyan-400 font-bold text-lg sm:text-xl">75%</p>
                  <p className="text-gray-500 text-xs">GPA</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-12 sm:py-20 bg-gradient-to-br from-slate-900 to-purple-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Skills & Certifications</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { skill: 'Certified Professional Coder', icon: Award, color: 'pink' },
                { skill: 'Auditing', icon: FileText, color: 'purple' },
                { skill: 'Quality Assurance', icon: CheckCircle2, color: 'cyan' },
                { skill: 'ICD-10 Coding', icon: Code, color: 'pink' },
                { skill: 'Medical Coding', icon: Briefcase, color: 'purple' },
                { skill: 'Anatomy & Physiology', icon: Heart, color: 'cyan' }
              ].map(({ skill, icon: Icon, color }) => {
                const colorMap = {
                  pink: { bg: 'bg-pink-500/20', border: 'border-pink-500/50', text: 'text-pink-400', icon: 'text-pink-400' },
                  purple: { bg: 'bg-purple-500/20', border: 'border-purple-500/50', text: 'text-purple-400', icon: 'text-purple-400' },
                  cyan: { bg: 'bg-cyan-500/20', border: 'border-cyan-500/50', text: 'text-cyan-400', icon: 'text-cyan-400' }
                };
                const c = colorMap[color as keyof typeof colorMap];
                return (
                  <div
                    key={skill}
                    className={`bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-2xl border-2 border-transparent ${c.border} hover:${c.border} transition-all duration-300 group cursor-pointer`}
                  >
                    <div className={`p-3 ${c.bg} border ${c.border} rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon size={24} className={c.icon} />
                    </div>
                    <p className="text-white font-bold text-sm sm:text-base">{skill}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="languages" className="py-12 sm:py-20 bg-slate-800/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Languages</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {[
                { name: 'Tamil', level: 'Native', color: 'pink' },
                { name: 'English', level: 'Professional', color: 'cyan' }
              ].map((lang) => {
                const colorMap = {
                  pink: { bg: 'from-pink-900/30 to-purple-900/30', border: 'border-pink-500/30', icon: 'text-pink-400', text: 'text-pink-400' },
                  cyan: { bg: 'from-cyan-900/30 to-purple-900/30', border: 'border-cyan-500/30', icon: 'text-cyan-400', text: 'text-cyan-400' }
                };
                const c = colorMap[lang.color as keyof typeof colorMap];
                return (
                  <div
                    key={lang.name}
                    className={`bg-gradient-to-br ${c.bg} backdrop-blur-sm p-8 rounded-2xl shadow-lg border ${c.border} hover:shadow-2xl transition-all duration-300`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-4 bg-${lang.color}-500/20 border border-${lang.color}-500/50 rounded-2xl`}>
                        <Globe size={32} className={c.icon} />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white">{lang.name}</h3>
                        <p className={c.text + ' font-semibold'}>{lang.level}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="personal" className="py-12 sm:py-20 bg-gradient-to-br from-slate-900 to-purple-900/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Personal Information</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl border border-purple-500/30">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                <div className="flex items-start gap-4 p-4 bg-pink-500/10 border border-pink-500/30 rounded-xl">
                  <div className="p-2 bg-pink-500/20 border border-pink-500/50 rounded-lg">
                    <User size={20} className="text-pink-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold text-xs mb-1">Father's Name</p>
                    <p className="text-white font-bold text-sm sm:text-base">Venkatesan</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl">
                  <div className="p-2 bg-purple-500/20 border border-purple-500/50 rounded-lg">
                    <Calendar size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold text-xs mb-1">Date of Birth</p>
                    <p className="text-white font-bold text-sm sm:text-base">11-02-2001</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
                  <div className="p-2 bg-cyan-500/20 border border-cyan-500/50 rounded-lg">
                    <User size={20} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold text-xs mb-1">Gender</p>
                    <p className="text-white font-bold text-sm sm:text-base">Male</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-pink-500/10 border border-pink-500/30 rounded-xl">
                  <div className="p-2 bg-pink-500/20 border border-pink-500/50 rounded-lg">
                    <Globe size={20} className="text-pink-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold text-xs mb-1">Nationality</p>
                    <p className="text-white font-bold text-sm sm:text-base">Indian</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl">
                  <div className="p-2 bg-purple-500/20 border border-purple-500/50 rounded-lg">
                    <Heart size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold text-xs mb-1">Marital Status</p>
                    <p className="text-white font-bold text-sm sm:text-base">Unmarried</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
                  <div className="p-2 bg-cyan-500/20 border border-cyan-500/50 rounded-lg">
                    <Heart size={20} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold text-xs mb-1">Religion</p>
                    <p className="text-white font-bold text-sm sm:text-base">Hindu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="declaration" className="py-12 sm:py-20 bg-slate-800/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Declaration</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl border-2 border-pink-500/30">
              <p className="text-gray-200 text-sm sm:text-base lg:text-lg leading-relaxed mb-8">
                I hereby declare that all the information and details provided above are true and correct to the best of my knowledge and belief. I have not withheld any information which might be asked for or which might be relevant to the purpose of this portfolio.
              </p>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pt-8 border-t-2 border-pink-500/30">
                <div>
                  <p className="text-gray-400 text-sm mb-4">Signature</p>
                  <div className="w-32 border-b-2 border-white mb-2"></div>
                  <p className="text-white font-bold">Anguraj V</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-gray-400 text-sm mb-4">Date</p>
                  <p className="text-white font-bold">{new Date().toLocaleDateString('en-IN')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-12 sm:py-20 bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          </div>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Get In Touch</h2>
              <div className="w-20 h-1 bg-white mx-auto rounded-full"></div>
              <p className="text-white/90 mt-4 text-sm sm:text-base">Feel free to reach out for opportunities or collaborations</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <a
                href="mailto:anguraj418@gmail.com"
                className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 text-center group border border-white/20"
              >
                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl w-fit mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Mail size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Email</h3>
                <p className="text-white/90 hover:text-white text-sm break-all">anguraj418@gmail.com</p>
              </a>

              <a
                href="tel:+919790540749"
                className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 text-center group border border-white/20"
              >
                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl w-fit mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Phone size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Phone</h3>
                <p className="text-white/90 hover:text-white text-sm">+91 97905 40749</p>
              </a>

              <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl text-center border border-white/20">
                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl w-fit mx-auto mb-4">
                  <MapPin size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Location</h3>
                <p className="text-white/90 text-sm">Salem, Tamil Nadu 636141</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="bg-slate-950 text-white py-8 sm:py-12 border-t border-purple-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">Anguraj V</h3>
            <p className="text-gray-400 text-sm sm:text-base">Senior Medical Coder | Healthcare Professional</p>
          </div>
          <div className="border-t border-purple-500/30 pt-6 mt-6">
            <p className="text-gray-500 text-xs sm:text-sm">© 2024 Anguraj V. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
