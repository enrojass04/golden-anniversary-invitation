import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EVENT_CONFIG } from '../../config/event.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  @Input() guestName = EVENT_CONFIG.invitation.defaultGuestName;
  @Output() open = new EventEmitter<void>();

  readonly config = EVENT_CONFIG;

  onOpen(): void {
    this.open.emit();
  }
}