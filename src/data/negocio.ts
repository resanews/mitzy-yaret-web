// Fuente única de los datos del negocio. Se llena SOLO con PRODUCT.md.
// Todo lo marcado con `pendiente: true` está sin confirmar: no lo completes por tu cuenta.

export const WHATSAPP_NUMERO = '523329051985';

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

export function mensajeServicio(nombreServicio: string): string {
  return `Hola Mitzy, me interesa agendar una sesión de ${nombreServicio.toLowerCase()}`;
}

export const negocio = {
  nombre: 'Mitzy Yaret',
  nombreComercial: 'Mitzy Yaret Tanatología y Asesoría Emocional',
  antes: 'Antes Ivy Salud',
  frase: 'Un espacio seguro para sanar, comprender tus emociones y transitar tus duelos.',
  telefono: { visible: '33 2905 1985', tel: '+523329051985' },
  mensajeGeneral: 'Hola Mitzy, me gustaría agendar una sesión',
  direccion: {
    calle: 'Alberto Román 871',
    colonia: 'Col. La Aurora',
    ciudad: 'Zapopan',
    estado: 'Jalisco',
    pais: 'MX',
    cp: { valor: '45184', pendiente: true, nota: 'WhatsApp dice 45184 y Facebook 45180' },
    mapa: 'https://www.google.com/maps/search/?api=1&query=Alberto+Rom%C3%A1n+871%2C+La+Aurora%2C+Zapopan%2C+Jalisco',
    mapaEmbed: 'https://www.google.com/maps?q=Alberto+Rom%C3%A1n+871,+La+Aurora,+Zapopan,+Jalisco&output=embed',
  },
  sesion: { minutos: 60, frecuencia: 'semanales o quincenales', modalidad: 'Presencial en Zapopan o en línea' },
  horario: { valor: 'Solo con cita', pendiente: true, nota: 'Faltan días y horas' },
  publico: 'Jóvenes y adultos (18 años o más). No se atiende a menores de edad.',
  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/imitzy', usuario: '@imitzy' },
    { nombre: 'Facebook', url: 'https://www.facebook.com/Mitzy.Ivianlly', usuario: 'Mitzy.Ivianlly' },
    { nombre: 'TikTok', url: 'https://www.tiktok.com/@ivy.salud', usuario: '@ivy.salud' },
  ],
  pendientes: {
    formacion: { pendiente: true, nota: 'Nombre completo, formación, certificaciones y cédula' },
    metodosPago: { pendiente: true },
    anticipoCancelacion: { pendiente: true },
    correo: { pendiente: true },
    dominio: { pendiente: true },
    precioPareja: { pendiente: true, nota: 'El equipo mencionó $350; WhatsApp dice $700' },
  },
  lineaDeLaVida: { numero: '800 911 2000', tel: '8009112000', pendiente: true, nota: 'Verificar vigencia antes de publicar' },
} as const;

export type Servicio = {
  id: string;
  nombre: string;
  corto: string;
  descripcion: string;
  precio: number;
  pendiente?: boolean;
  nota?: string;
};

export const servicios: Servicio[] = [
  {
    id: 'tanatologia',
    nombre: 'Acompañamiento tanatológico',
    corto: 'Duelo y pérdidas',
    descripcion: 'Apoyo empático para elaborar pérdidas, duelos y cambios profundos de vida: la muerte de alguien, una separación, un final que no esperabas.',
    precio: 550,
  },
  {
    id: 'asesoria',
    nombre: 'Asesoría emocional',
    corto: 'Ansiedad, estrés y crisis',
    descripcion: 'Acompañamiento y herramientas para manejar el estrés, la ansiedad, la tristeza y las crisis personales, y cuidar tu bienestar.',
    precio: 550,
  },
  {
    id: 'constelaciones',
    nombre: 'Constelaciones familiares',
    corto: 'Patrones familiares',
    descripcion: 'Sesión individual con figuras en escritorio para mirar los patrones que se repiten y las dinámicas de tu sistema familiar.',
    precio: 550,
    nota: 'Las constelaciones familiares son un enfoque complementario y no sustituyen la atención médica o psicológica.',
  },
  {
    id: 'pareja',
    nombre: 'Terapia de pareja',
    corto: 'Conflictos de pareja',
    descripcion: 'Una sesión para los dos: un lugar neutral para hablar de lo que está pasando entre ustedes y escucharse con calma.',
    precio: 700,
    pendiente: true,
  },
];

export const precioDesde = Math.min(...servicios.map((s) => s.precio));

// Check-in de la copa: cada emoción sugiere un servicio. Las frases son de acompañamiento, sin promesas.
export type Emocion = { id: string; texto: string; servicio: string; frase: string; soloEscritorio?: boolean };

export const emociones: Emocion[] = [
  { id: 'duelo', texto: 'Un duelo', servicio: 'tanatologia', frase: 'Perder a alguien lo cambia todo. Aquí puedes hablar de esa persona y de lo que sientes, sin prisa.' },
  { id: 'separacion', texto: 'Una separación', servicio: 'tanatologia', frase: 'Una ruptura también es una pérdida, y también se vive como un duelo. No tienes que hacerlo a solas.' },
  { id: 'ansiedad', texto: 'Ansiedad', servicio: 'asesoria', frase: 'Cuando todo se acelera, una hora para bajar el ritmo y entender qué te pasa es un buen comienzo.' },
  { id: 'tristeza', texto: 'Tristeza', servicio: 'asesoria', frase: 'La tristeza no necesita una razón perfecta para merecer un espacio. Lo miramos con calma.' },
  { id: 'estres', texto: 'Estrés', servicio: 'asesoria', frase: 'Si sientes que ya no das para más, empecemos por ordenar lo que pesa y encontrar herramientas para ti.', soloEscritorio: true },
  // Fuera del primer pantallazo por carga de decisiones (revisión de diseño).
  // { id: 'culpa', texto: 'Culpa', servicio: 'asesoria', frase: 'La culpa suele hablar más fuerte de lo justo. Ponerla en palabras ayuda a verla de otra forma.', soloEscritorio: true },
  // { id: 'soledad', texto: 'Soledad', servicio: 'asesoria', frase: 'Sentirte a solas pesa. Este es un lugar donde te escuchan sin juicio.', soloEscritorio: true },
  { id: 'familia', texto: 'Mi familia', servicio: 'constelaciones', frase: 'Hay historias que pasan de una generación a otra. Mirarlas con distancia permite entender tu lugar en ellas.' },
  { id: 'pareja', texto: 'Mi pareja', servicio: 'pareja', frase: 'Cuando la conversación se atora, un espacio neutral les ayuda a escucharse de nuevo.' },
  { id: 'otra', texto: 'Otra cosa', servicio: 'asesoria', soloEscritorio: true, frase: 'No hace falta tenerlo claro para escribir. Cuéntame con tus palabras y vemos juntos por dónde empezar.' },
];

export const enfoques = ['Programación Neurolingüística', 'Logoterapia', 'Enfoque cognitivo-conductual', 'Gestalt', 'Constelaciones familiares'];
