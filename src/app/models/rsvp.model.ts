export type Attendance = 'yes' | 'no';

export interface RsvpPayload {
  invitationName: string;
  attendance: Attendance;
  seats: number;
  attendees: string[];
  message?: string;
  submittedAt: string;
}

export interface RsvpResult {
  success: boolean;
  message: string;
} 