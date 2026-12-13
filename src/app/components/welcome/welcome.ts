import { Component } from '@angular/core';
import { EVENT_CONFIG } from '../../config/event.config';

@Component({
  selector: 'app-welcome',
  standalone: true,
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss',
})
export class WelcomeComponent {
  readonly config = EVENT_CONFIG;
}