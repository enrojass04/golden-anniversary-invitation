import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RsvpPayload, RsvpResult } from '../models/rsvp.model';

/**
 * Servicio de RSVP.
 *
 * ⚠️ MODO DEMO: por ahora persiste en localStorage.
 * localStorage NO es una confirmación centralizada:
 *  - Los datos solo viven en el dispositivo del invitado.
 *  - Se pierden al limpiar el navegador.
 *  - No se comparten entre dispositivos.
 *
 * Cuando exista backend NestJS + Supabase, reemplazar `submit()` por
 * una llamada HTTP al endpoint POST /rsvp y eliminar la persistencia local.
 */
@Injectable({ providedIn: 'root' })
export class RsvpService {
  private platformId = inject(PLATFORM_ID);
  private readonly STORAGE_KEY = 'bodas-oro-rsvp';

  async submit(payload: RsvpPayload): Promise<RsvpResult> {
    // Simula latencia de red
    await new Promise((r) => setTimeout(r, 400));

    if (!isPlatformBrowser(this.platformId)) {
      return { success: true, message: 'Confirmación registrada.' };
    }

    try {
      const existing = this.readAll();
      existing.push(payload);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(existing));
      return {
        success: true,
        message: '¡Gracias! Tu confirmación ha sido registrada.',
      };
    } catch (err) {
      console.error('Error guardando RSVP', err);
      return {
        success: false,
        message: 'No pudimos guardar tu confirmación. Intenta de nuevo.',
      };
    }
  }

  private readAll(): RsvpPayload[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpPayload[]) : [];
    } catch {
      return [];
    }
  }
}