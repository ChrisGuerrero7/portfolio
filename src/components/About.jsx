export default function About() {
  const skills = [
    { name: 'Python', level: 90, color: 'bg-blue-500' },
    { name: 'FastAPI', level: 85, color: 'bg-green-500' },
    { name: 'React', level: 80, color: 'bg-cyan-500' },
    { name: 'JavaScript', level: 85, color: 'bg-yellow-500' },
    { name: 'Power BI', level: 90, color: 'bg-purple-500' },
    { name: 'SQL', level: 85, color: 'bg-orange-500' }
  ]

  const experiences = [
    {
      title: 'Ingeniero de Radiofrecuencia & Analista de Datos',
      company: 'Gilat Networks Perú',
      period: '08/2021 - Presente',
      description: 'Desarrollo de dashboards en Power BI para monitoreo de indicadores de calidad de proyectos de telecomunicaciones regionales. Integración y análisis de bases de datos para mejorar la trazabilidad de incidencias y optimizar la gestión de red. Elaboración de reportes técnicos y automatización de análisis de indicadores con Python. Configuración de equipos de red (Nokia, SIAE, Cambium, Cisco, Alcatel).'
    },
    
  ]

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Sobre <span className="gradient-text">Mí</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Apasionado por crear soluciones tecnológicas que resuelvan problemas reales
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - About Text */}
          <div className="space-y-6">
            {/* Profile Photo */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-slate-700 shadow-2xl">
                  <img 
                    src="/profile-photo.jpg" 
                    alt="Christhofer Guerrero Grillo" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback placeholder if image doesn't load */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-4xl font-bold" style={{display: 'none'}}>
                    CG
                  </div>
                </div>
                {/* Decorative ring */}
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 blur-xl"></div>
              </div>
            </div>

            <div className="prose prose-lg">
              <p className="text-slate-300 leading-relaxed">
                Soy <strong className="text-blue-400">Ingeniero de Telecomunicaciones</strong> con experiencia en desarrollo web Fullstack, 
                especializado en <strong className="text-blue-400">Python (FastAPI)</strong>, <strong className="text-blue-400">React</strong> y análisis de datos con <strong className="text-blue-400">Power BI</strong>.
              </p>
              
              <p className="text-slate-300 leading-relaxed">
                Me apasiona crear soluciones que optimicen procesos y brinden valor real a las personas. 
                Mi enfoque combina la creatividad del diseño con la precisión del código para desarrollar 
                aplicaciones escalables y eficientes.
              </p>

              <p className="text-slate-300 leading-relaxed">
                Siempre estoy aprendiendo nuevas tecnologías y metodologías para mantenerme actualizado 
                en este mundo tecnológico en constante evolución.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">3+</div>
                <div className="text-sm text-slate-400">Años de Experiencia</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">3</div>
                <div className="text-sm text-slate-400">Proyectos Completados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">100%</div>
                <div className="text-sm text-slate-400">Satisfacción del Cliente</div>
              </div>
            </div>
          </div>

          {/* Right Column - Skills & Experience */}
          <div className="space-y-8">
            {/* Skills */}
            <div>
              <h3 className="text-2xl font-bold text-slate-100 mb-6">Habilidades Técnicas</h3>
              <div className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium text-slate-300">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div 
                        className={`${skill.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold text-slate-100 mb-6">Experiencia</h3>
              <div className="space-y-4">
                {experiences.map((exp, index) => (
                  <div key={index} className="card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-slate-100">{exp.title}</h4>
                      <span className="text-sm text-blue-400 font-medium">{exp.period}</span>
                    </div>
                    <p className="text-blue-400 font-medium text-sm mb-2">{exp.company}</p>
                    <p className="text-slate-400 text-sm">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}