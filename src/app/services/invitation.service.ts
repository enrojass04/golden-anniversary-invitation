import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { InvitationData } from '../models/invitation.model';
import { EVENT_CONFIG } from '../config/event.config';

@Injectable({ providedIn: 'root' })
export class InvitationService {
  private platformId = inject(PLATFORM_ID);

  /**
   * Lee los parámetros `invitado` y `cupos` desde la URL.
   * Protegido para SSR: en el servidor retorna valores por defecto.
   */
  getInvitation(): InvitationData {
    if (!isPlatformBrowser(this.platformId)) {
      return {
        guestName: EVENT_CONFIG.invitation.defaultGuestName,
        seats: EVENT_CONFIG.invitation.defaultSeats,
      };
    }

    const params = new URLSearchParams(window.location.search);
    const rawGuest = params.get('invitado');
    const rawSeats = params.get('cupos');

    const guestName =
      rawGuest && rawGuest.trim().length > 0
        ? decodeURIComponent(rawGuest.trim())
        : EVENT_CONFIG.invitation.defaultGuestName;

    let seats = EVENT_CONFIG.invitation.defaultSeats;
    if (rawSeats) {
      const parsed = parseInt(rawSeats, 10);
      if (!isNaN(parsed) && parsed > 0) {
        seats = parsed;
      }
    }

    return { guestName, seats };
  }
}