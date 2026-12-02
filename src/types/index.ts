export const USER_ROLE = {
    organizer: "organizer",
    attendee: "attendee"
} as const

export type Role = "organizer" | "attendee" ;