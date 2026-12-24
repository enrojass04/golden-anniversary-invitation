import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { InvitationData } from '../models/invitation.model';
import { EVENT_CONFIG } from '../config/event.config';

@Injectable({ providedIn: 'root' })
export class InvitationService {
  private platformId = inject(PLATFORM_ID);

  /**
   * Lee el parámetro `invitado` desde la URL.
   * Protegido para SSR: en el servidor retorna el valor por defecto.
   */
  getInvitation(): InvitationData {
    if (!isPlatformBrowser(this.platformId)) {
      return {
        guestName: EVENT_CONFIG.invitation.defaultGuestName,
      };
    }

    const params = new URLSearchParams(window.location.search);
    const rawGuest = params.get('invitado');

    const guestName =
      rawGuest && rawGuest.trim().length > 0
        ? decodeURIComponent(rawGuest.trim())
        : EVENT_CONFIG.invitation.defaultGuestName;

    return { guestName };
  }
}