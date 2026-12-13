import { Component, OnDestroy, OnInit, inject, PLATFORM_ID } from '@angular/core';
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

  remaining: Remaining = {
    days: 0, hours: 0, minutes: 0, seconds: 0, finished: false,
  };

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.tick();
    this.intervalId = setInterval(() => this.tick(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private tick(): void {
    const diff = this.target - Date.now();
    if (diff <= 0) {
      this.remaining = { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
      if (this.intervalId !== null) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      return;
    }
    const s = Math.floor(diff / 1000);
    this.remaining = {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
      finished: false,
    };
  }
}