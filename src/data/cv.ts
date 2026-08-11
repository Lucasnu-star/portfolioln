export const profile = {
  name: 'Lucas Nuñez',
  role: 'Técnico Informático',
  roleSub: 'Full Stack Developer',
  location: 'Mar del Plata, Argentina',
  email: 'lucasnunezt5@gmail.com',
  phone: '+54 223 601-5295',
  phoneHref: '+542236015295',
  github: 'https://github.com/Lucasnu-star',
  linkedin: 'https://www.linkedin.com/in/lucas-nu%C3%B1ez-602543239/',
};

export const about =
  'Soy Técnico Informático, egresado de la Escuela Técnica N°5, con formación complementaria en desarrollo web en Coder House. Trabajo sobre todo el ciclo del producto: backend en Python y Java, frontend con HTML, CSS y JavaScript, y bases de datos SQL. Me interesan las arquitecturas claras, el código probado y las soluciones que funcionan sin depender de servicios externos.';

export const stack = [
  { label: 'Frontend', items: ['HTML', 'CSS3', 'JavaScript', 'React Native'] },
  { label: 'Backend', items: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'C', 'REST APIs'] },
  { label: 'Datos & Tools', items: ['SQL', 'SQLite', 'Git', 'GitHub', 'pytest'] },
  { label: 'Infra & Cloud', items: ['Docker', 'GitHub Actions', 'AWS', 'GCP', 'Azure'] },
];

export const stackNote = 'Docker, CI/CD (GitHub Actions) y cloud (AWS / GCP / Azure) a nivel básico.';

export const experience = [
  {
    date: '2026 — Freelance',
    title: 'Sistema de Seguimiento ROP',
    role: 'Desarrollo de software — cliente independiente',
    repo: 'https://github.com/Lucasnu-star/seguimiento-rop',
    bullets: [
      'Sistema de registro clínico local para el seguimiento de Retinopatía del Prematuro (ROP), con arquitectura en 3 capas (dominio / repositorio / API) que aísla la lógica de negocio de la base de datos.',
      'Backend en Python (FastAPI) y SQLite, con cálculo automático de la fecha del primer examen según la tabla oficial del Ministerio de Salud y ordenamiento de pacientes por urgencia.',
      'Frontend en HTML/CSS/JS sin frameworks ni dependencias externas: funcionamiento 100% local, sin APIs externas, CDNs ni telemetría, para proteger datos sensibles de pacientes.',
      'Lógica de cálculo cubierta con tests automatizados (pytest), validando los casos borde de la tabla oficial.',
    ],
  },
  {
    date: 'Octubre 2022 — Diciembre 2022',
    title: 'Termotec',
    role: 'Desarrollo de software',
    repo: 'https://github.com/Lucasnu-star/termotec',
    bullets: [
      'Reuniones con el cliente para relevar necesidades y construir una página web estática acorde a sus indicaciones.',
      'Desarrollo de prototipos para su posterior aprobación por parte del cliente.',
      'Uso de Git y control de versiones, y consumo de REST APIs para integrar datos dinámicos.',
    ],
  },
];

export const projects = [
  {
    date: 'Proyecto propio — En curso',
    title: 'AutomaticDev',
    bullets: [
      'Emprendimiento propio de desarrollo de software a medida y automatizaciones.',
      'Sitio, identidad y canal de contacto propios.',
    ],
    links: [
      { label: 'automaticdev.cloud', href: 'https://www.automaticdev.cloud/' },
      { label: 'Instagram', href: 'https://www.instagram.com/dev.automatic/' },
      { label: 'Email', href: 'mailto:automaticcdev@gmail.com' },
    ],
  },
  {
    date: 'Agosto 2024 — En curso',
    title: 'Java UTN',
    bullets: [
      'Desarrollo de estructuras de datos y algoritmos eficientes.',
      'Colaboración en proyectos en equipo, siguiendo buenas prácticas de programación.',
    ],
    links: [{ label: 'Repositorio GitHub', href: profile.github }],
  },
  {
    date: 'Febrero 2023 — Diciembre 2023',
    title: 'Entrega Final CoderHouse e-commerce',
    bullets: [
      'Desarrollo de software end-to-end de un e-commerce como proyecto final.',
      'Revisión de código, depuración y despliegue para comprobar su óptima implementación y funcionalidad.',
    ],
    links: [
      { label: 'Repositorio GitHub', href: 'https://github.com/Lucasnu-star/entregaFinalCoderHouseJS' },
      { label: 'GitHub Pages', href: 'https://lucasnu-star.github.io/entregaFinalCoderHouseJS/' },
    ],
  },
];

export const education = [
  { school: 'Escuela Técnica N°5', items: ['Técnico en informática'] },
  { school: 'Coder House', items: ['Certificado HTML — CSS3', 'Certificado JavaScript'] },
];

export const skills = ['Predisposición', 'Trabajo en equipo', 'Comunicación', 'Responsabilidad'];

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Intermedio' },
];

export const navLinks = [
  { href: '#about', label: 'Perfil' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Experiencia' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#contact', label: 'Contacto' },
];

export const menuLinks = [
  { href: '#about', label: 'Perfil' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Experiencia' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#education', label: 'Educación' },
  { href: '#contact', label: 'Contacto' },
];
