import { Component, OnDestroy, OnInit, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { EVENT_CONFIG } from '../../config/event.config';

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

@Component({
  selector: 'app-countdown',
  standalone: true,
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
})
export class CountdownComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private readonly target = new Date(EVENT_CONFIG.date.iso).getTime();

  // Usamos un Signal para que Angular reaccione automáticamente a los cambios
  remaining = signal<Remaining>({
    days: 0, hours: 0, minutes: 0, seconds: 0, finished: false,
  });

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    
    // Ejecutamos inmediatamente
    this.tick();
    // Actualizamos cada segundo
    this.intervalId = setInterval(() => this.tick(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private tick(): void {
    const now = new Date().getTime();
    const diff = this.target - now;

    if (diff <= 0) {
      // Actualizamos la señal
      this.remaining.set({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: true });
      if (this.intervalId !== null) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      return;
    }

    const seconds = Math.floor((diff / 1000) % 60);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    // Actualizamos la señal, lo que obliga a Angular a refrescar el HTML
    this.remaining.set({ days, hours, minutes, seconds, finished: false });
  }
}