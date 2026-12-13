import { Component, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HeroComponent } from './components/hero/hero';
import { WelcomeComponent } from './components/welcome/welcome';
import { StoryComponent } from './components/story/story';
import { GalleryComponent } from './components/gallery/gallery';
import { EventDetailsComponent } from './components/event-details/event-details';
import { CountdownComponent } from './components/countdown/countdown';
import { RsvpComponent } from './components/rsvp/rsvp';
import { MusicPlayerComponent } from './components/music-player/music-player';
import { FooterComponent } from './components/footer/footer';
import { LinkGeneratorComponent } from './components/link-generator/link-generator';
import { InvitationService } from './services/invitation.service';
import { InvitationData } from './models/invitation.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeroComponent, 
    WelcomeComponent, 
    StoryComponent, 
    GalleryComponent,
    EventDetailsComponent, 
    CountdownComponent, 
    RsvpComponent,
    MusicPlayerComponent, 
    FooterComponent,
    LinkGeneratorComponent // <-- Agregado aquí
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private invitationService = inject(InvitationService);
  private platformId = inject(PLATFORM_ID);

  invitation: InvitationData = this.invitationService.getInvitation();
  opened = false;
  isAdmin = false; // <-- Nueva variable para el administrador
   playMusicNow = false; 

  constructor() {
    // Verificamos si la URL tiene el parámetro ?admin=true
    if (isPlatformBrowser(this.platformId)) {
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === 'true') {
        this.isAdmin = true;
      }
    }
  }

  openInvitation(): void {
    this.opened = true;
    this.playMusicNow = true; 
    if (isPlatformBrowser(this.platformId)) {
      requestAnimationFrame(() => {
        document.getElementById('bienvenida')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }
}