export interface ESignup {
  name: string;
  email: string;
  password: string;
  role?: "attendee" | "organizer";
}