import { Component, inject } from '@angular/core';
import { EVENT_CONFIG } from '../../config/event.config';

@Component({
  selector: 'app-event-details',
  standalone: true,
  templateUrl: './event-details.html',
  styleUrl: './event-details.scss',
})
export class EventDetailsComponent {
  readonly config = EVENT_CONFIG;

  get mapsUrl(): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      this.config.ceremony.mapsQuery
    )}`;
  }

  openMaps(): void {
    if (typeof window !== 'undefined') {
      window.open(this.mapsUrl, '_blank', 'noopener');
    }
  }
}