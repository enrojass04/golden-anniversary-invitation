import { Component } from '@angular/core';
import { EVENT_CONFIG } from '../../config/event.config';

type PlaceKey = 'ceremony' | 'reception';

@Component({
  selector: 'app-event-details',
  standalone: true,
  templateUrl: './event-details.html',
  styleUrl: './event-details.scss',
})
export class EventDetailsComponent {
  readonly config = EVENT_CONFIG;

  private buildMapsUrl(query: string): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  get ceremonyMapsUrl(): string {
    return this.buildMapsUrl(this.config.ceremony.mapsQuery);
  }

  get receptionMapsUrl(): string {
    return this.buildMapsUrl(this.config.reception.mapsQuery);
  }

  openMaps(place: PlaceKey): void {
    if (typeof window === 'undefined') return;

    const query =
      place === 'reception'
        ? this.config.reception.mapsQuery
        : this.config.ceremony.mapsQuery;

    window.open(this.buildMapsUrl(query), '_blank', 'noopener');
  }
}