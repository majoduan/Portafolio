// Enlaces de contacto/redes — fuente única. Antes había dos variantes en el
// código (github.com/mateo-dueñas + mateo.duenas@epn.edu.ec en hero/about/footer
// vs github.com/majoduan + mate.due02@gmail.com en contacto). Se unifica con los
// valores del README (perfil real).
export const SOCIAL = {
  email: 'mate.due02@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mateodue/',
  linkedinHandle: 'mateodue',
  github: 'https://github.com/majoduan',
  githubHandle: 'majoduan',
};

export const CV = {
  // ?v= cambia con cada CV nuevo: el PDF se guarda 30 días en caché y sin esto
  // quien ya lo abrió seguiría viendo el anterior.
  href: '/docs/Mateo_Duenas_CV.pdf?v=2026-12-30',
  downloadName: 'Mateo_Dueñas_CV.pdf',
};
