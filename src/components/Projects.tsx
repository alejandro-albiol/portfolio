const projects = [
  {
    id: 'athenai',
    title: 'AthenAI',
    description: 'AI-powered gym management system with workout optimization',
    technologies: ['Go', 'PostgreSQL', 'AI/ML'],
    githubUrl: 'https://github.com/alejandroalffer/AthenAI'
  },
  {
    id: 'todopro',
    title: 'toDoPro', 
    description: 'Intelligent task management with AI categorization',
    technologies: ['TypeScript', 'Express.js', 'GROQ'],
    githubUrl: 'https://github.com/alejandroalffer/toDoPro'
  },
  {
    id: 'aquahero',
    title: 'AquaHero',
    description: 'Water conservation app with AI-driven optimization',
    technologies: ['Angular', 'OpenAI', 'TypeScript'],
    githubUrl: 'https://github.com/alejandroalffer/AquaHero'
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-light text-white mb-16 text-center">Projects</h2>
        
        <div className="space-y-16">
          {projects.map((project, index) => (
            <div key={project.id} className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-gray-900 aspect-video rounded-lg border border-gray-800 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-800 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 text-sm">{project.title}</p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-light text-white mb-4">{project.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-gray-400 text-sm border border-gray-800 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a 
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  View on GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}