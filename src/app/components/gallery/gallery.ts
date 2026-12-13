import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryImage } from '../../models/event.model';
import { EVENT_CONFIG } from '../../config/event.config';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class GalleryComponent {
  @Input() images: GalleryImage[] = EVENT_CONFIG.gallery;
  active: GalleryImage | null = null;

  open(img: GalleryImage): void {
    this.active = img;
  }

  close(): void {
    this.active = null;
  }
}