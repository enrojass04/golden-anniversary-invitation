import { EventConfig } from '../models/event.model';

export const EVENT_CONFIG: EventConfig = {
  couple: {
    groom: 'Erasmo Rojas',
    bride: 'María Herminda Suárez',
    fullNames: 'Erasmo Rojas Y María Herminda Suárez',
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
    address: 'Carrera 99 #19-43 Fontibón, Bogotá D.C.',
    time: '12:00 del mediodía',
    mapsQuery: 'Catedral+de+Santiago+Apostol,+Carrera+99+%2319-43,+Colombia',
  },
  reception: {
    name: 'Salón Comunal Conjunto Residencial Hayuelos Reservados 1',
    address: 'Cra 96F #23A-60 Fontibón, Bogotá D.C.',
    time: 'Después de la ceremonia',
    mapsQuery:
      'Salón+Comunal+Conjunto+Residencial+Hayuelos+Reservados+1,+Cra+96F+%2323A-60,+Fontibón,+Bogotá',
  },
  welcome: {
    title: 'Con todo nuestro Amor, sus hijos:',
    children: 'Carlos, Oscar, Diana, Astrid, Edwin y Daniela:',
    invitation: 'Los invitan a acompañarnos en esta celebración especial.',
    message: 'Su presencia será el mejor regalo.',
  },
  story: {
    youngImage: '/images/pareja-joven.png',
    youngAlt: 'Erasmo y María Herminda en sus primeros años',
    currentImage: '/images/pareja-actual.png',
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
    { src: '/images/galeria-01.png', alt: 'Momento familiar' },
    { src: '/images/galeria-02.png', alt: 'Recuerdo importante' },
    { src: '/images/galeria-03.png', alt: 'Celebración en familia' },
    { src: '/images/galeria-04.png', alt: 'Momento especial' },
    { src: '/images/galeria-05.png', alt: 'Momento especial' },
    { src: '/images/galeria-06.png', alt: 'Momento especial' },
    { src: '/images/galeria-07.png', alt: 'Momento especial' },
    { src: '/images/galeria-08.png', alt: 'Momento especial' },
  ],
  music: {
    src: '/music/cancion.mp3',
    title: 'Nuestra canción',
  },
  invitation: {
    defaultGuestName: 'Familia invitada',
  },
  footer: {
    quote:
      '50 años de amor, unión y familia. Nos encantaría compartir esta celebración contigo.',
  },
};