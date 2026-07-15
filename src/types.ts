export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  bio: string;
  avatarUrl: string;
  twitter?: string;
  github?: string;
  linkedin?: string;
}

export interface TechEvent {
  id: string;
  title: string;
  description: string;
  category: "keynote" | "hackathon" | "coding" | "robotics" | "gaming" | "workshop";
  speakers: Speaker[];
  date: string; // e.g., "Day 1 (Oct 16)"
  time: string; // e.g., "10:00 AM - 12:00 PM"
  venue: string; // e.g., "Hall A", "Lab 4"
  capacity: number;
  registeredCount: number;
  prizePool?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  rules: string[];
  requirements: string[];
  type: "online" | "offline" | "hybrid";
  bannerUrl: string;
  maxTeamSize: number; // 1 means individual, >1 means team
}

export interface EventMember {
  name: string;
  email: string;
}

export interface EventRegistrationDetails {
  eventId: string;
  eventName: string;
  registrantName: string;
  registrantEmail: string;
  registrantPhone: string;
  registrantCollege: string;
  registrantYear: string;
  teamName?: string;
  teamMembers?: EventMember[];
  registrationDate: string;
}

export interface Registration {
  id: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string;
  attendeeCollege: string;
  registeredEvents: string[]; // TechEvent IDs
  ticketCode: string; // e.g., APEX-6821-X9
  seatAssignment: string; // e.g., "Row C, Seat 14"
  registrationDate: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "general" | "events" | "facilities" | "accommodation";
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}
