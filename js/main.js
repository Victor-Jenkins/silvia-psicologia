// Silvia Bañó Psicóloga - Main JS

document.addEventListener('DOMContentLoaded', () => {
  // Header scroll effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      
      // Open clicked if it was closed
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Language switcher (basic ES / CAT)
  const translations = {
    es: {
      'nav.home': 'Inicio',
      'nav.services': 'Servicios',
      'nav.pricing': 'Tarifas',
      'nav.about': 'Sobre mí',
      'nav.faq': 'FAQ',
      'nav.book': 'Reservar cita',
      'nav.contact': 'Contacto',
      'pricing.title': 'Tarifas',
      'pricing.lead': 'Claridad desde el primer momento.',
      'pricing.desc': 'Si tienes dudas sobre qué tipo de acompañamiento necesitas, podemos hablarlo antes de empezar.',
      'pricing.btn': 'Consultar disponibilidad',
      'pricing.individual': 'Terapia individual',
      'pricing.couple': 'Pareja / familiar',
      'pricing.session': 'por sesión',
      'book.title': 'Reserva tu cita',
      'book.subtitle': 'Elige la forma que te resulte más cómoda. Respuesta rápida y sin compromiso.',
      'book.waTitle': 'WhatsApp (recomendado)',
      'book.waDesc': 'Escríbeme y te propongo horarios disponibles en el menor tiempo posible. Ideal si tienes dudas o prefieres hablar antes.',
      'book.waBtn': 'Reservar por WhatsApp',
      'book.calTitle': 'Reserva online',
      'book.calDesc': 'Elige día y hora entre los huecos disponibles. Recibirás confirmación automática por correo electrónico.',
      'book.calBtn': 'Ver horarios disponibles',
      'book.calNote': '(Enlace de Google Calendar – se activará cuando configures tu calendario de citas)',
      'book.privacy': 'Por privacidad, en la reserva online no se solicitan motivos de consulta ni información clínica. Solo datos de contacto y preferencia de horario.',
      'hero.title': 'Comprenderte<br>para vivir mejor',
      'hero.subtitle': 'Acompañamiento psicológico cercano, profesional y personalizado',
      'hero.btnWhatsapp': 'Contacta por WhatsApp',
      'hero.btnServices': 'Conoce mis servicios',
      'hero.f1': 'Terapia individual<br>y de pareja',
      'hero.f2': 'Familias y<br>Escuela de padres',
      'hero.f3': 'Terapia Breve<br>Estratégica',
      'hero.f4': 'Presencial<br>y online',
      'services.title': 'Servicios',
      'services.subtitle': 'Un acompañamiento adaptado a tus necesidades',
      'services.s1.title': 'Terapia individual',
      'services.s1.desc': 'Espacio para cuidar de ti, comprender tus emociones y afrontar los desafíos.',
      'services.s2.title': 'Terapia de pareja',
      'services.s2.desc': 'Mejora la comunicación, resuelve conflictos y fortalece el vínculo.',
      'services.s3.title': 'Terapia familiar',
      'services.s3.desc': 'Trabajamos juntos para mejorar la dinámica familiar.',
      'services.s4.title': 'Escuela de padres',
      'services.s4.desc': 'Herramientas y orientación para acompañar el desarrollo de tus hijos.',
      'about.title': 'Sobre mí',
      'about.lead': 'Una vocación por acompañar',
      'about.p1': 'Soy Silvia Bañó, psicóloga general sanitaria, especializada en Terapia Breve Estratégica, con una mirada integradora que entiende a la persona en su totalidad.',
      'about.p2': 'Mi objetivo es ayudarte a encontrar soluciones, generar bienestar y afrontar los cambios con mayor seguridad y equilibrio.',
      'about.btn': 'Conoce más sobre mi enfoque',
      'faq.title': 'Preguntas frecuentes',
      'faq.subtitle': 'Resolvemos tus dudas',
      'faq.q1': '¿Cómo funciona la primera consulta?',
      'faq.a1': 'En la primera sesión nos conocemos, exploramos lo que te trae a consulta y definimos juntos los objetivos del proceso terapéutico. Es un espacio seguro y sin compromiso para que puedas decidir si te sientes cómodo/a trabajando conmigo.',
      'faq.q2': '¿Cuánto dura una sesión?',
      'faq.a2': 'Las sesiones tienen una duración aproximada de 50-60 minutos. La frecuencia se adapta a tus necesidades, pudiendo ser semanal, quincenal o según el momento del proceso.',
      'faq.q3': '¿Es necesario tener un diagnóstico?',
      'faq.a3': 'No es necesario. Puedes acudir simplemente porque sientes que algo no va bien, quieres mejorar tu bienestar o afrontar un momento de cambio. El diagnóstico, si procede, se valora en el proceso.',
      'faq.q4': '¿Qué pasa si no puedo acudir a la cita?',
      'faq.a4': 'Te pido que avises con al menos 24 horas de antelación para poder reorganizar la agenda. Las cancelaciones de última hora pueden tener un coste según la política de citas.',
      'faq.q5': '¿Cómo puedo pedir cita?',
      'faq.a5': 'La forma más rápida es contactarme por WhatsApp o usar el botón «Reservar cita». También puedes enviarme un correo. Te responderé lo antes posible para encontrar el mejor momento.',
      'faq.ctaTitle': '¿Tienes más dudas?',
      'faq.ctaText': 'Contáctame, estaré encantada de ayudarte.',
      'faq.ctaBtn': 'Escríbeme por WhatsApp',
      'contact.title': 'Contacto',
      'contact.lead': 'Estoy aquí para ayudarte',
      'contact.email': 'Correo electrónico',
      'contact.address': 'Dirección',
      'contact.mapBtn': 'Abrir en Google Maps',
      'contact.formTitle': 'Envíame un mensaje',
      'contact.name': 'Nombre *',
      'contact.emailLabel': 'Email *',
      'contact.message': 'Mensaje *',
      'contact.send': 'Enviar mensaje',
      'contact.note': 'O escríbeme directamente por WhatsApp para una respuesta más rápida.',
      'footer.desc': 'Cuidar de tu salud mental también es cuidarte.',
      'footer.legal': 'Información legal',
      'footer.aviso': 'Aviso legal',
      'footer.privacy': 'Política de privacidad',
      'footer.cookies': 'Política de cookies',
      'footer.contact': 'Contacto',
      'footer.location': 'Presencial y online · Terrassa'
    },
    ca: {
      'nav.home': 'Inici',
      'nav.services': 'Serveis',
      'nav.pricing': 'Tarifes',
      'nav.about': 'Sobre mi',
      'nav.faq': 'FAQ',
      'nav.book': 'Reservar cita',
      'nav.contact': 'Contacte',
      'pricing.title': 'Tarifes',
      'pricing.lead': 'Claredat des del primer moment.',
      'pricing.desc': 'Si tens dubtes sobre quin tipus d\'acompanyament necessites, podem parlar-ne abans de començar.',
      'pricing.btn': 'Consultar disponibilitat',
      'pricing.individual': 'Teràpia individual',
      'pricing.couple': 'Parella / familiar',
      'pricing.session': 'per sessió',
      'book.title': 'Reserva la teva cita',
      'book.subtitle': 'Tria la forma que et resulti més còmoda. Resposta ràpida i sense compromís.',
      'book.waTitle': 'WhatsApp (recomanat)',
      'book.waDesc': 'Escriu-me i et proposo horaris disponibles en el menor temps possible. Ideal si tens dubtes o prefereixes parlar abans.',
      'book.waBtn': 'Reservar per WhatsApp',
      'book.calTitle': 'Reserva online',
      'book.calDesc': 'Tria dia i hora entre els forats disponibles. Rebràs confirmació automàtica per correu electrònic.',
      'book.calBtn': 'Veure horaris disponibles',
      'book.calNote': '(Enllaç de Google Calendar – s\'activarà quan configuris el teu calendari de cites)',
      'book.privacy': 'Per privacitat, a la reserva online no se sol·liciten motius de consulta ni informació clínica. Només dades de contacte i preferència d\'horari.',
      'hero.title': 'Comprendre\'t<br>per viure millor',
      'hero.subtitle': 'Acompanyament psicològic proper, professional i personalitzat',
      'hero.btnWhatsapp': 'Contacta per WhatsApp',
      'hero.btnServices': 'Coneix els meus serveis',
      'hero.f1': 'Teràpia individual<br>i de parella',
      'hero.f2': 'Famílies i<br>Escola de pares',
      'hero.f3': 'Teràpia Breu<br>Estratègica',
      'hero.f4': 'Presencial<br>i online',
      'services.title': 'Serveis',
      'services.subtitle': 'Un acompanyament adaptat a les teves necessitats',
      'services.s1.title': 'Teràpia individual',
      'services.s1.desc': 'Espai per cuidar de tu, comprendre les teves emocions i afrontar els desafiaments.',
      'services.s2.title': 'Teràpia de parella',
      'services.s2.desc': 'Millora la comunicació, resol conflictes i enforteix el vincle.',
      'services.s3.title': 'Teràpia familiar',
      'services.s3.desc': 'Treballem junts per millorar la dinàmica familiar.',
      'services.s4.title': 'Escola de pares',
      'services.s4.desc': 'Eines i orientació per acompanyar el desenvolupament dels teus fills.',
      'about.title': 'Sobre mi',
      'about.lead': 'Una vocació per acompanyar',
      'about.p1': 'Sóc Silvia Bañó, psicòloga general sanitària, especialitzada en Teràpia Breu Estratègica, amb una mirada integradora que entén la persona en la seva totalitat.',
      'about.p2': 'El meu objectiu és ajudar-te a trobar solucions, generar benestar i afrontar els canvis amb més seguretat i equilibri.',
      'about.btn': 'Coneix més sobre el meu enfocament',
      'faq.title': 'Preguntes freqüents',
      'faq.subtitle': 'Resolvem els teus dubtes',
      'faq.q1': 'Com funciona la primera consulta?',
      'faq.a1': 'A la primera sessió ens coneixem, explorem el que et porta a consulta i definim junts els objectius del procés terapèutic. És un espai segur i sense compromís perquè puguis decidir si et sents còmode/a treballant amb mi.',
      'faq.q2': 'Quant dura una sessió?',
      'faq.a2': 'Les sessions tenen una durada aproximada de 50-60 minuts. La freqüència s\'adapta a les teves necessitats, podent ser setmanal, quinzenal o segons el moment del procés.',
      'faq.q3': 'És necessari tenir un diagnòstic?',
      'faq.a3': 'No és necessari. Pots acudir simplement perquè sents que alguna cosa no va bé, vols millorar el teu benestar o afrontar un moment de canvi. El diagnòstic, si procedeix, es valora en el procés.',
      'faq.q4': 'Què passa si no puc acudir a la cita?',
      'faq.a4': 'Et demano que avisis amb almenys 24 hores d\'antelació per poder reorganitzar l\'agenda. Les cancel·lacions d\'última hora poden tenir un cost segons la política de cites.',
      'faq.q5': 'Com puc demanar cita?',
      'faq.a5': 'La forma més ràpida és contactar-me per WhatsApp o usar el botó «Reservar cita». També pots enviar-me un correu. Et respondré tan aviat com sigui possible per trobar el millor moment.',
      'faq.ctaTitle': 'Tens més dubtes?',
      'faq.ctaText': 'Contacta\'m, estaré encantada d\'ajudar-te.',
      'faq.ctaBtn': 'Escriu-me per WhatsApp',
      'contact.title': 'Contacte',
      'contact.lead': 'Estic aquí per ajudar-te',
      'contact.email': 'Correu electrònic',
      'contact.address': 'Adreça',
      'contact.mapBtn': 'Obrir a Google Maps',
      'contact.formTitle': 'Envia\'m un missatge',
      'contact.name': 'Nom *',
      'contact.emailLabel': 'Email *',
      'contact.message': 'Missatge *',
      'contact.send': 'Enviar missatge',
      'contact.note': 'O escriu-me directament per WhatsApp per a una resposta més ràpida.',
      'footer.desc': 'Cuidar de la teva salut mental també és cuidar-te.',
      'footer.legal': 'Informació legal',
      'footer.aviso': 'Avís legal',
      'footer.privacy': 'Política de privacitat',
      'footer.cookies': 'Política de cookies',
      'footer.contact': 'Contacte',
      'footer.location': 'Presencial i online · Terrassa'
    }
  };

  let currentLang = 'es';

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'ca' ? 'ca' : 'es';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // Update lang buttons
    document.querySelectorAll('.lang-switch button').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  }

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });
});

// Contact form handler - redirects to WhatsApp with prefilled message
function handleForm(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const text = `Hola Silvia, soy ${name} (${email}).%0A%0A${encodeURIComponent(message)}`;
  window.open(`https://wa.me/34640223447?text=${text}`, '_blank');
  return false;
}
// Dark mode toggle
(function() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  // Check saved preference
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.body.classList.add('dark-mode');
    toggle.innerHTML = '<i class="fas fa-sun"></i>';
    toggle.title = 'Modo claro';
  }

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    toggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    toggle.title = isDark ? 'Modo claro' : 'Modo oscuro';
  });
})();

// Logo always uses transparent version (works in both modes now)
(function() {
  document.querySelectorAll('.logo img, .cta-logo, .footer-brand .logo img').forEach(img => {
    if (!img.src.includes('logo-transparent.png')) {
      img.src = 'assets/logo-transparent.png';
    }
  });
})();
