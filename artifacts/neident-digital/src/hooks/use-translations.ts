import { useLang } from '@/store/use-lang';

const translations = {
  es: {
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      about: 'Nosotros',
      methodology: 'Metodología',
      team: 'Colaboradores',
      contact: 'Contacto'
    },
    hero: {
      headline: 'Lleva tu crecimiento al siguiente nivel con automatización inteligente',
      subtext: 'Transformamos procesos tradicionales en soluciones inteligentes que generan resultados reales y medibles.',
      ctaPrimary: 'Contáctanos',
      ctaSecondary: 'Nuestros servicios'
    },
    companies: {
      title: 'Empresas que confían en nosotros'
    },
    methodology: {
      title: 'Nuestra Metodología',
      steps: [
        { title: 'Consultoría inicial', desc: 'Entendemos tu negocio y objetivos a fondo.' },
        { title: 'Análisis de procesos', desc: 'Mapeamos tus flujos de trabajo actuales para encontrar cuellos de botella.' },
        { title: 'Identificación de mejoras', desc: 'Proponemos áreas clave donde la tecnología puede multiplicar tu eficiencia.' },
        { title: 'Diseño de soluciones con IA', desc: 'Arquitectamos sistemas inteligentes a la medida de tu operación.' },
        { title: 'Implementación', desc: 'Desarrollamos e integramos la solución sin interrumpir tu día a día.' },
        { title: 'Optimización continua', desc: 'Monitoreamos, ajustamos y escalamos las herramientas para el máximo ROI.' }
      ]
    },
    benefits: {
      title: 'Beneficios de Automatizar',
      items: [
        { title: 'Maximizamos tu ROI', desc: 'Retorno de inversión garantizado al reducir horas hombre y errores.' },
        { title: 'Crecimiento empresarial', desc: 'Escala tus operaciones sin necesidad de escalar tus costos fijos.' },
        { title: 'Mejora continua', desc: 'Sistemas que aprenden y se adaptan a las nuevas realidades de tu mercado.' },
        { title: 'Reducción de costos', desc: 'Minimiza gastos operativos y elimina desperdicios de recursos.' },
        { title: 'Ahorro de tiempo', desc: 'Libera a tu equipo de tareas repetitivas para enfocarse en la estrategia.' }
      ]
    },
    services: {
      title: 'Nuestros Servicios',
      items: [
        { title: 'Consultoría', desc: 'Asesoría estratégica para alinear la tecnología con tus objetivos de negocio.' },
        { title: 'Optimización de procesos', desc: 'Reingeniería de flujos de trabajo para máxima eficiencia operativa.' },
        { title: 'Soluciones Tecnológicas', desc: 'Desarrollo de software y automatizaciones RPA a la medida.' },
        { title: 'Implementación de IA', desc: 'Integración de modelos predictivos y generativos en tu empresa.' }
      ]
    },
    quote: {
      text: '"Una buena consultoría no solo optimiza procesos, redefine completamente cómo opera una empresa."'
    },
    video: {
      title: 'Transformación en Acción',
      searchPlaceholder: 'Buscar contenido en el sitio...'
    },
    about: {
      title: 'Sobre NEIDENT DIGITAL',
      desc: 'Somos una firma líder en transformación digital, consultoría de negocios e inteligencia artificial. Nuestro propósito es democratizar el acceso a la tecnología avanzada, permitiendo a empresas de todos los tamaños competir, innovar y prosperar en la economía digital. Combinamos visión estratégica con excelencia técnica para rediseñar el futuro de tu organización.'
    },
    team: {
      title: 'Nuestros Colaboradores'
    },
    testimonials: {
      title: 'Lo que dicen nuestros clientes',
      items: [
        { name: 'Carlos R.', role: 'Director de Operaciones', text: 'NEIDENT transformó nuestra forma de trabajar. Automatizamos el 60% de nuestras tareas administrativas en solo dos meses.' },
        { name: 'Ana L.', role: 'CEO, TechLogistics', text: 'La implementación de IA en nuestro servicio al cliente redujo los tiempos de respuesta a la mitad y aumentó la satisfacción enormemente.' },
        { name: 'Miguel S.', role: 'Fundador, FinTech Plus', text: 'Una consultoría que va al grano. Detectaron nuestras fugas de capital y diseñaron una solución técnica impecable.' }
      ]
    },
    impact: {
      title: 'Impacto Social',
      desc: 'En NEIDENT DIGITAL creemos que la tecnología debe servir a la humanidad. Dedicamos recursos, talento y tecnología para apoyar a organizaciones sin fines de lucro.',
      steps: [
        { title: 'Motivación', desc: 'Cerrar la brecha tecnológica en sectores vulnerables.' },
        { title: 'Cómo lo hacemos', desc: 'Pro-bono consulting y donación de sistemas automatizados.' },
        { title: 'Nuestros pasos', desc: 'Evaluación, Diseño de impacto, Implementación y Soporte a ONGs.' }
      ]
    },
    history: {
      title: 'Nuestra Historia',
      items: [
        { year: '2024', event: 'Fundación de NEIDENT DIGITAL con la visión de revolucionar la eficiencia empresarial.' },
        { year: '2025', event: 'Implementación masiva de nuestras primeras soluciones nativas de IA para corporativos.' },
        { year: '2026', event: 'Expansión de servicios y consolidación como referentes en transformación digital.' }
      ]
    },
    contact: {
      title: 'Hablemos de tu proyecto',
      name: 'Nombre completo',
      email: 'Correo electrónico',
      company: 'Empresa',
      message: '¿En qué podemos ayudarte?',
      submit: 'Agenda una consultoría',
      success: '¡Mensaje enviado con éxito! Nos comunicaremos pronto.'
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      location: 'Monterrey, Nuevo León, México'
    }
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About Us',
      methodology: 'Methodology',
      team: 'Team',
      contact: 'Contact'
    },
    hero: {
      headline: 'Take your growth to the next level with intelligent automation',
      subtext: 'We transform traditional processes into intelligent solutions that generate real, measurable results.',
      ctaPrimary: 'Contact Us',
      ctaSecondary: 'Our Services'
    },
    companies: {
      title: 'Companies that trust us'
    },
    methodology: {
      title: 'Our Methodology',
      steps: [
        { title: 'Initial Consulting', desc: 'We deeply understand your business and objectives.' },
        { title: 'Process Analysis', desc: 'We map your current workflows to find bottlenecks.' },
        { title: 'Improvement Identification', desc: 'We propose key areas where tech can multiply efficiency.' },
        { title: 'AI Solutions Design', desc: 'We architect smart systems tailored to your operation.' },
        { title: 'Implementation', desc: 'We develop and integrate solutions without disrupting your day-to-day.' },
        { title: 'Continuous Optimization', desc: 'We monitor, adjust, and scale tools for maximum ROI.' }
      ]
    },
    benefits: {
      title: 'Benefits of Automation',
      items: [
        { title: 'Maximize ROI', desc: 'Guaranteed return on investment by reducing man-hours and errors.' },
        { title: 'Business Growth', desc: 'Scale your operations without needing to scale fixed costs.' },
        { title: 'Continuous Improvement', desc: 'Systems that learn and adapt to your markets new realities.' },
        { title: 'Cost Reduction', desc: 'Minimize operational expenses and eliminate resource waste.' },
        { title: 'Time Savings', desc: 'Free your team from repetitive tasks to focus on strategy.' }
      ]
    },
    services: {
      title: 'Our Services',
      items: [
        { title: 'Consulting', desc: 'Strategic advice to align technology with your business goals.' },
        { title: 'Process Optimization', desc: 'Workflow reengineering for maximum operational efficiency.' },
        { title: 'Tech Solutions', desc: 'Custom software development and RPA automations.' },
        { title: 'AI Implementation', desc: 'Integration of predictive and generative models into your company.' }
      ]
    },
    quote: {
      text: '"Good consulting doesn\'t just optimize processes; it completely redefines how a company operates."'
    },
    video: {
      title: 'Transformation in Action',
      searchPlaceholder: 'Search site content...'
    },
    about: {
      title: 'About NEIDENT DIGITAL',
      desc: 'We are a leading digital transformation, business consulting, and AI firm. Our purpose is to democratize access to advanced technology, enabling businesses of all sizes to compete, innovate, and thrive in the digital economy. We combine strategic vision with technical excellence to redesign the future of your organization.'
    },
    team: {
      title: 'Our Collaborators'
    },
    testimonials: {
      title: 'What our clients say',
      items: [
        { name: 'Carlos R.', role: 'COO', text: 'NEIDENT transformed how we work. We automated 60% of administrative tasks in just two months.' },
        { name: 'Ana L.', role: 'CEO, TechLogistics', text: 'Implementing AI in our customer service cut response times in half and massively boosted satisfaction.' },
        { name: 'Miguel S.', role: 'Founder, FinTech Plus', text: 'Consulting that gets straight to the point. They detected our capital leaks and designed a flawless technical solution.' }
      ]
    },
    impact: {
      title: 'Social Impact',
      desc: 'At NEIDENT DIGITAL, we believe technology must serve humanity. We dedicate resources, talent, and tech to support non-profit organizations.',
      steps: [
        { title: 'Motivation', desc: 'Bridging the tech gap in vulnerable sectors.' },
        { title: 'How we do it', desc: 'Pro-bono consulting and donating automated systems.' },
        { title: 'Our steps', desc: 'Assessment, Impact Design, Implementation, and NGO Support.' }
      ]
    },
    history: {
      title: 'Our History',
      items: [
        { year: '2024', event: 'Foundation of NEIDENT DIGITAL with a vision to revolutionize business efficiency.' },
        { year: '2025', event: 'Massive rollout of our first native corporate AI solutions.' },
        { year: '2026', event: 'Service expansion and consolidation as digital transformation leaders.' }
      ]
    },
    contact: {
      title: 'Let\'s talk about your project',
      name: 'Full Name',
      email: 'Email Address',
      company: 'Company',
      message: 'How can we help you?',
      submit: 'Schedule a Consultation',
      success: 'Message sent successfully! We will contact you soon.'
    },
    footer: {
      rights: 'All rights reserved.',
      location: 'Monterrey, Nuevo Leon, Mexico'
    }
  }
};

export function useTranslations() {
  const { lang } = useLang();
  return translations[lang];
}
