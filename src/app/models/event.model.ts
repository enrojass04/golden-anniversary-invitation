export interface EventLocation {
  name: string;
  address: string;
  mapsQuery: string;
}

export interface ReceptionInfo {
  confirmed: boolean;
  name?: string;
  address?: string;
  time?: string;
  mapsQuery?: string;
  pendingMessage: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface EventConfig {
  couple: {
    groom: string;
    bride: string;
    fullNames: string;
  };
  celebration: {
    title: string;
    years: number;
    subtitle: string;
  };
  date: {
    iso: string;
    display: string;
    longDisplay: string;
    time: string;
  };
  ceremony: EventLocation & { time: string };
  reception: ReceptionInfo;
  welcome: {
    title: string;
    children: string;
    invitation: string;
    message: string;
  };
  story: {
    youngImage: string;
    youngAlt: string;
    currentImage: string;
    currentAlt: string;
    text: string;
    recognition: string;
  };
  heroImage: {
    src: string;
    alt: string;
  };
  gallery: GalleryImage[];
  music: {
    src: string;
    title: string;
  };
  rsvp: {
    defaultGuestName: string;
    defaultSeats: number;
    whatsappContact: string;
  };
  footer: {
    quote: string;
  };
}