export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden bg-slate-900">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-in">
          {/* Greeting */}
          <div className="mb-6">
            <span className="inline-block bg-slate-800/50 backdrop-blur-sm text-slate-200 px-4 py-2 rounded-full text-sm font-medium border border-slate-600/50">
              👋 ¡Hola! Bienvenido a mi portafolio
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="shimmer-text drop-shadow-lg">Soy</span> <span className="gradient-text">Christhofer</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            <span className="font-semibold text-slate-200">Ingeniero de Telecomunicaciones</span> & <span className="font-semibold text-slate-200">Fullstack Developer</span>
            <br />
            <span className="text-slate-400">Creando soluciones digitales que transforman ideas en realidad</span>
          </p>

          {/* Tech Stack */}
          <div className="mb-8">
            <p className="text-slate-400 text-sm font-medium mb-3">TECNOLOGÍAS PRINCIPALES</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Python', 'FastAPI', 'React', 'JavaScript', 'Power BI', 'SQL'].map((tech) => (
                <span
                  key={tech}
                  className="bg-slate-800/70 backdrop-blur-sm text-slate-200 px-3 py-1 rounded-full text-sm font-mono border border-slate-600/50 hover:bg-slate-700/70 transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="#projects" 
              className="btn-primary group"
            >
              Ver Proyectos
              <svg className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="#contact" 
              className="btn-secondary group"
            >
              Contactar
              <svg className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-400/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate-300/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}