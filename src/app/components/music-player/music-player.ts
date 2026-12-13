import { Component, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { EVENT_CONFIG } from '../../config/event.config';

@Component({
  selector: 'app-music-player',
  standalone: true,
  templateUrl: './music-player.html',
  styleUrl: './music-player.scss',
})
export class MusicPlayerComponent implements OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private audio: HTMLAudioElement | null = null;
  readonly title = EVENT_CONFIG.music.title;
  readonly src = EVENT_CONFIG.music.src;
  playing = false;
  error: string | null = null;

  toggle(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.audio) {
      try {
        this.audio = new Audio(this.src);
        this.audio.loop = true;
        this.audio.addEventListener('error', () => {
          this.error = 'No se pudo cargar la música.';
          this.playing = false;
        });
      } catch {
        this.error = 'Reproductor no disponible.';
        return;
      }
    }
    if (this.playing) {
      this.audio.pause();
      this.playing = false;
    } else {
      this.audio.play()
        .then(() => { this.playing = true; this.error = null; })
        .catch(() => { this.error = 'No se pudo reproducir la música.'; });
    }
  }

  ngOnDestroy(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
  }
}