import {
  CodeXml,
  Receipt,
  Boxes,
  Users,
  Smartphone,
  Globe,
  Wrench,
  Laptop,
  Workflow,
  FileStack,
  ShieldCheck,
  Database,
  Gauge,
  Lightbulb,
  Server,
  Handshake,
  Headset,
  Sparkles,
  Puzzle,
} from 'lucide-vue-next'

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'soluciones', label: 'Soluciones' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
]

export const services = [
  {
    icon: CodeXml,
    title: 'Software a medida',
    option: 'Desarrollo de software', // opción del formulario que se preselecciona
    description:
      'Sistemas diseñados alrededor de tus procesos, no al revés. Escalables, seguros y fáciles de usar para todo tu equipo.',
  },
  {
    icon: Receipt,
    title: 'Sistemas de facturación',
    option: 'Facturación e inventarios', // opción del formulario que se preselecciona
    description:
      'Emite, controla y da seguimiento a tus facturas con una herramienta ágil, ordenada y adaptada a tu operación.',
  },
  {
    icon: Boxes,
    title: 'Inventarios y administración',
    option: 'Facturación e inventarios', // opción del formulario que se preselecciona
    description:
      'Controla existencias, compras, movimientos y proveedores con información clara y siempre actualizada.',
  },
  {
    icon: Users,
    title: 'Recursos humanos y payroll',
    option: 'Recursos humanos / Payroll', // opción del formulario que se preselecciona
    description:
      'Gestiona colaboradores, expedientes, asistencia y nóminas con cálculos precisos y menos trabajo manual.',
  },
  {
    icon: Smartphone,
    title: 'Aplicaciones móviles',
    option: 'Aplicaciones móviles', // opción del formulario que se preselecciona
    description:
      'Apps para Android e iOS que acercan tu negocio a tus clientes y facilitan el trabajo de tu equipo.',
  },
  {
    icon: Globe,
    title: 'Websites y plataformas web',
    option: 'Website o plataforma web', // opción del formulario que se preselecciona
    description:
      'Sitios corporativos y plataformas web rápidas, responsivas y pensadas para convertir visitas en clientes.',
  },
  {
    icon: Wrench,
    title: 'Soporte técnico y mantenimiento',
    option: 'Soporte técnico', // opción del formulario que se preselecciona
    description:
      'Mantenemos tus plataformas y equipos funcionando: actualizaciones, respaldos, monitoreo y atención oportuna.',
  },
  {
    icon: Laptop,
    title: 'Equipos y asesoría tecnológica',
    option: 'Equipos tecnológicos', // opción del formulario que se preselecciona
    description:
      'Te ayudamos a elegir y adquirir el equipo adecuado, con recomendaciones honestas según tu necesidad y presupuesto.',
  },
]

export const solutions = [
  {
    id: 'automatizacion',
    icon: Workflow,
    title: 'Automatización de procesos',
    description:
      'Eliminamos tareas repetitivas y conectamos tus áreas para que la información fluya sin intervención manual.',
    points: ['Flujos de aprobación', 'Notificaciones automáticas', 'Integración entre áreas'],
  },
  {
    id: 'digitalizacion',
    icon: FileStack,
    title: 'Digitalización empresarial',
    description:
      'Llevamos tus procesos del papel y las hojas de cálculo a plataformas digitales seguras y accesibles desde cualquier lugar.',
    points: ['Expedientes digitales', 'Acceso desde cualquier dispositivo', 'Menos papel, más control'],
  },
  {
    id: 'control',
    icon: ShieldCheck,
    title: 'Control administrativo',
    description:
      'Visibilidad total sobre ventas, compras y operaciones, con roles y permisos adecuados para cada usuario.',
    points: ['Roles y permisos', 'Reportes por área', 'Trazabilidad de movimientos'],
  },
  {
    id: 'informacion',
    icon: Database,
    title: 'Gestión de información',
    description:
      'Centraliza tus datos en un solo lugar: ordenados, respaldados y listos para consultar cuando los necesites.',
    points: ['Búsqueda y filtros', 'Respaldos automáticos', 'Exportación de reportes'],
  },
  {
    id: 'optimizacion',
    icon: Gauge,
    title: 'Optimización operativa',
    description:
      'Indicadores claros para tomar mejores decisiones, reducir tiempos y aprovechar mejor tus recursos.',
    points: ['Indicadores en tiempo real', 'Detección de cuellos de botella', 'Decisiones basadas en datos'],
  },
]

export const equipmentItems = [
  {
    icon: Laptop,
    title: 'Equipos informáticos',
    description: 'Computadoras, laptops, periféricos y equipos de red seleccionados según tu operación.',
  },
  {
    icon: Lightbulb,
    title: 'Asesoría tecnológica',
    description: 'Te orientamos para invertir en la tecnología correcta, en el momento correcto.',
  },
  {
    icon: Server,
    title: 'Recomendaciones de infraestructura',
    description: 'Redes, servidores, respaldos y seguridad dimensionados para tu negocio.',
  },
  {
    icon: Handshake,
    title: 'Acompañamiento personalizado',
    description: 'Un equipo cercano que conoce tu negocio y te guía en cada decisión.',
  },
  {
    icon: Headset,
    title: 'Soporte y mantenimiento',
    description: 'Atención técnica preventiva y correctiva para que nada detenga tu operación.',
  },
]

export const processSteps = [
  { title: 'Diagnóstico', description: 'Entendemos tu operación, tus metas y tus limitaciones actuales.' },
  { title: 'Recomendación', description: 'Proponemos la solución y los equipos que realmente necesitas.' },
  { title: 'Implementación', description: 'Instalamos, configuramos y ponemos todo en marcha.' },
  { title: 'Acompañamiento', description: 'Damos soporte continuo y evolucionamos contigo.' },
]

export const pillars = [
  {
    icon: Sparkles,
    title: 'Innovación',
    description:
      'Aplicamos tecnología actual y buenas prácticas para construir soluciones modernas, seguras y preparadas para crecer.',
  },
  {
    icon: Puzzle,
    title: 'Personalización',
    description:
      'Cada negocio es distinto. Diseñamos cada solución a partir de tus procesos, tu equipo y tus objetivos.',
  },
  {
    icon: Handshake,
    title: 'Acompañamiento',
    description:
      'No desaparecemos al entregar. Te acompañamos antes, durante y después de cada proyecto.',
  },
]

export const serviceOptions = [
  'Desarrollo de software',
  'Facturación e inventarios',
  'Recursos humanos / Payroll',
  'Aplicaciones móviles',
  'Website o plataforma web',
  'Equipos tecnológicos',
  'Soporte técnico',
  'Asesoría tecnológica',
  'Otro',
]
