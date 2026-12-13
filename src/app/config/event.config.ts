import { EventConfig } from '../models/event.model';

export const EVENT_CONFIG: EventConfig = {
  couple: {
    groom: 'Erasmo Rojas',
    bride: 'María Herminda Suárez',
    fullNames: 'Erasmo Rojas & María Herminda Suárez',
  },
  celebration: {
    title: 'Bodas de Oro',
    years: 50,
    subtitle: '50 años de amor, fe y familia',
  },
  date: {
    iso: '2027-01-23T12:00:00-05:00',
    display: '23 de enero de 2027',
    longDisplay: 'Sábado, 23 de enero de 2027',
    time: '12:00 del mediodía',
  },
  ceremony: {
    name: 'Catedral de Santiago Apóstol',
    address: 'Carrera 99 #19-43, Colombia',
    time: '12:00 del mediodía',
    mapsQuery: 'Catedral+de+Santiago+Apostol,+Carrera+99+%2319-43,+Colombia',
  },
  reception: {
    confirmed: false,
    pendingMessage:
      'Después de la ceremonia, compartiremos un momento especial para celebrar en familia. Próximamente les enviaremos los detalles de la recepción.',
  },
  welcome: {
    message:
      'Hay historias que se construyen día a día, con paciencia, respeto, complicidad y amor. Hoy celebramos 50 años de una historia que ha dado origen a una hermosa familia y que continúa siendo ejemplo para quienes tenemos el privilegio de compartirla.',
    invitation:
      'Con inmensa alegría, los invitamos a acompañarnos en este momento tan especial. Su presencia será el mejor regalo para Erasmo y María Herminda.',
  },
  story: {
    youngImage: '/images/pareja-joven.jpg',
    youngAlt: 'Erasmo y María Herminda en sus primeros años',
    currentImage: '/images/pareja-actual.jpg',
    currentAlt: 'Erasmo y María Herminda en la actualidad',
    text:
      'Hace cincuenta años, dos corazones decidieron unir sus caminos. Desde entonces, han construido una historia de amor, trabajo y fe, sembrando valores y creando una familia que hoy celebra con orgullo su legado.',
    recognition:
      'A ustedes, que han demostrado que el amor verdadero se cultiva con paciencia y entrega, gracias por ser ejemplo e inspiración para todos nosotros.',
  },
  heroImage: {
    src: '/images/portada.jpeg',
    alt: 'Erasmo Rojas y María Herminda Suárez',
  },
  gallery: [
    { src: '/images/galeria-01.jpeg', alt: 'La pareja en su juventud' },
    { src: '/images/galeria-02.jpeg', alt: 'Momento familiar' },
    { src: '/images/galeria-03.jpg', alt: 'Recuerdo importante' },
    { src: '/images/galeria-04.jpg', alt: 'Celebración en familia' },
    { src: '/images/galeria-05.jpg', alt: 'La pareja en la actualidad' },
    { src: '/images/galeria-06.jpg', alt: 'Momentos compartidos' },
  ],
  music: {
    src: '/music/cancion.mp3',
    title: 'Nuestra canción',
  },
  rsvp: {
    defaultGuestName: 'Familia invitada',
    defaultSeats: 4,
    whatsappContact: '',
  },
  footer: {
    quote:
      'Con gratitud celebramos 50 años de una historia que continúa inspirándonos.',
  },
};