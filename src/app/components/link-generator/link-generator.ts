import { Component, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-link-generator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './link-generator.html',
  styleUrl: './link-generator.scss',
})
export class LinkGeneratorComponent {
  private platformId = inject(PLATFORM_ID);
  guestName = '';
  seats = 2;
  generatedLink = '';

  generateLink(): void {
    if (!this.guestName || this.seats < 1) return;
    if (isPlatformBrowser(this.platformId)) {
      const baseUrl = window.location.origin + window.location.pathname;
      this.generatedLink = `${baseUrl}?invitado=${encodeURIComponent(this.guestName)}&cupos=${this.seats}`;
    }
  }

  copyLink(input: HTMLInputElement): void {
    if (isPlatformBrowser(this.platformId)) {
      input.select();
      document.execCommand('copy');
      alert('¡Enlace copiado al portapapeles!');
    }
  }
}