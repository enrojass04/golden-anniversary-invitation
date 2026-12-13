import { Component } from '@angular/core';
import { EVENT_CONFIG } from '../../config/event.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  readonly config = EVENT_CONFIG;
}