const projects = [
  {
    title: "Sistema de Reservas Deportivas",
    description: "Plataforma completa para la gestión de reservas de canchas deportivas con sistema de pagos integrado, panel de administración y notificaciones en tiempo real.",
    tech: ["Python", "FastAPI", "HTML", "CSS", "Javascript"],
    image: "🏟️",
    link: "https://github.com/ChrisGuerrero7/reserva-canchas.git",
    demo: "https://www.sportx.fit/",
    features: ["Reservas en tiempo real", "Sistema de pagos", "Panel admin", "Notificaciones"]
  },
  {
    title: "Automatizacion de Registro de Gastos por Telegram",
    description: "Configuré un bot que analiza imágenes con texto (OCR) desde Telegram y registra automáticamente los montos en una hoja de cálculo de Google Sheets. ",
    tech: ["n8n", "Chat GPT", "Javascript"],
    image: "🤖",
    link: "https://drive.google.com/file/d/1dfIE4hR4NJO352OH4hIfi-1WuQKasqOM/view",
    demo: "https://youtu.be/uFn9kDlSNsA?si=NLlpsRA5F9lJg3QB",
    features: ["Analisis de imagenes", "Registro automatico de movimientos", "Procesamiento con IA", "Resumenes inteligentes"]
  },
  {
    title: "Sistema de Tickets para Factibilidades",
    description: "Plataforma para la gestión de tickets y solicitudes de factibilidad con seguimiento en tiempo real y panel administrativo.",
    tech: ["React", "FastAPI", "Python"],
    image: "🎟️",
    link: "https://github.com/ChrisGuerrero7/TicketSystem.git",
    demo: "https://ticketsystem.demo.com",
    features: ["Gestión de tickets", "Seguimiento en tiempo real", "Panel administrativo", "Notificaciones"]
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Mis <span className="gradient-text">Proyectos</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Una muestra de mis trabajos más recientes y las tecnologías que utilizo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="card group overflow-hidden">
              {/* Project Header */}
              <div className="p-6 border-b border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{project.image}</div>
                  <div className="flex space-x-2">
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-blue-400 transition-colors duration-300"
                      title="Ver demo"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-blue-400 transition-colors duration-300"
                      title="Ver código"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </a>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Project Features */}
              <div className="p-6">
                <h4 className="font-semibold text-slate-100 mb-3 text-sm">Características principales:</h4>
                <ul className="space-y-2 mb-4">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-slate-400">
                      <svg className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mb-4">
                  <h4 className="font-semibold text-slate-100 mb-2 text-sm">Tecnologías:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-slate-800 text-blue-400 text-xs font-mono rounded-md border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-center text-sm py-2"
                  >
                    Ver Demo
                  </a>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 btn-secondary text-center text-sm py-2"
                  >
                    Ver Código
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-slate-400 mb-4">¿Te gusta lo que ves? ¡Trabajemos juntos!</p>
          <a href="#contact" className="btn-primary">
            Iniciar Proyecto
            <svg className="inline-block ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}