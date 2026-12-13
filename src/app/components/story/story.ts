import { Component } from '@angular/core';
import { EVENT_CONFIG } from '../../config/event.config';

@Component({
  selector: 'app-story',
  standalone: true,
  templateUrl: './story.html',
  styleUrl: './story.scss',
})
export class StoryComponent {
  readonly config = EVENT_CONFIG;
}