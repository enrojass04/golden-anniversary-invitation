import { Component, Input, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { EVENT_CONFIG } from '../../config/event.config';
import { RsvpPayload } from '../../models/rsvp.model';
import { RsvpService } from '../../services/rsvp.service';

@Component({
  selector: 'app-rsvp',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './rsvp.html',
  styleUrl: './rsvp.scss',
})
export class RsvpComponent implements OnInit, OnDestroy {
  @Input() guestName = EVENT_CONFIG.rsvp.defaultGuestName;
  @Input() maxSeats = EVENT_CONFIG.rsvp.defaultSeats;

  private fb = inject(FormBuilder);
  private rsvpService = inject(RsvpService);
  private platformId = inject(PLATFORM_ID);
  private seatsSub?: Subscription;

  readonly config = EVENT_CONFIG;
  form!: FormGroup;
  submitting = false;
  submitted = false;
  submitMessage = '';
  isError = false;

  ngOnInit(): void {
    // Inicializamos el formulario
    this.form = this.fb.group(
      {
        attendance: ['yes', Validators.required], // 'yes' o 'no'
        seats: [1, [Validators.required, Validators.min(1), this.maxSeatsValidator()]],
        attendees: this.fb.array([this.createAttendee('')]),
        message: [''],
      },
      { validators: this.attendeesMatchSeatsValidator() }
    );

    // Escuchamos cambios en el número de cupos para generar/eliminar los inputs de nombres
    this.seatsSub = this.form.get('seats')?.valueChanges.subscribe((n: number) => {
      this.syncAttendees(n);
    });
  }

  ngOnDestroy(): void {
    this.seatsSub?.unsubscribe();
  }

  get attendees(): FormArray {
    return this.form.get('attendees') as FormArray;
  }

  get attendance(): string {
    return this.form.get('attendance')?.value ?? 'yes';
  }

  get seatsValue(): number {
    return this.form.get('seats')?.value ?? 1;
  }

  private createAttendee(name: string): FormGroup {
    return this.fb.group({ name: [name, Validators.required] });
  }

  private syncAttendees(cantidad: number): void {
    const currentLength = this.attendees.length;
    if (cantidad > currentLength) {
      for (let i = currentLength; i < cantidad; i++) {
        this.attendees.push(this.createAttendee(''));
      }
    } else if (cantidad < currentLength) {
      for (let i = currentLength; i > cantidad; i--) {
        this.attendees.removeAt(i - 1);
      }
    }
  }

  // Validador: Asegura que la cantidad no supere el máximo permitido de la URL
  private maxSeatsValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      return control.value > this.maxSeats ? { maxSeatsExceeded: true } : null;
    };
  }

  // Validador de grupo: Asegura que si asiste, haya nombres en los inputs
  private attendeesMatchSeatsValidator() {
    return (group: AbstractControl): ValidationErrors | null => {
      if (group.get('attendance')?.value === 'no') return null;

      const attendees = group.get('attendees') as FormArray;
      if (!attendees || attendees.length === 0) {
        return { noAttendees: true };
      }

      const hasEmpty = attendees.controls.some((c) => !c.get('name')?.value?.trim());
      return hasEmpty ? { emptyAttendeeName: true } : null;
    };
  }

  setAttendance(value: 'yes' | 'no'): void {
    this.form.get('attendance')?.setValue(value);
    const seatsControl = this.form.get('seats');
    
    if (value === 'no') {
      seatsControl?.disable();
      this.attendees.clear();
      // Quitamos validadores requeridos temporalmente al decir que no
      this.attendees.clearValidators();
    } else {
      seatsControl?.enable();
      this.attendees.setValidators([Validators.required]);
      const seats = this.seatsValue > 0 ? this.seatsValue : 1;
      this.syncAttendees(seats);
    }
    this.attendees.updateValueAndValidity();
    this.form.updateValueAndValidity();
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.isError = false;

    const formValue = this.form.getRawValue();
    const isAttending = formValue.attendance === 'yes';

    const payload: RsvpPayload = {
      invitationName: this.guestName,
      attendance: formValue.attendance,
      seats: isAttending ? Number(formValue.seats) : 0,
      attendees: isAttending
        ? formValue.attendees.map((a: any) => a.name.trim())
        : [],
      message: formValue.message?.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    const result = await this.rsvpService.submit(payload);

    this.submitting = false;
    this.submitted = true;
    this.isError = !result.success;
    this.submitMessage = result.message;

    if (result.success) {
      if (isPlatformBrowser(this.platformId)) {
        // Scroll suave al mensaje de éxito
        setTimeout(() => {
          document.getElementById('rsvp-result')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }

  resetForm(): void {
    this.submitted = false;
    this.submitMessage = '';
    this.form.reset({ attendance: 'yes', seats: 1, message: '' });
    this.attendees.clear();
    this.attendees.push(this.createAttendee(''));
    this.form.get('seats')?.enable();
  }
}