/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Model tipe data untuk Event Planner Ku

export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  maxParticipants: number;
  category: string;
  createdAt: string;
}

export interface Participant {
  id: string;
  eventId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  institution: string;
  ticketCode: string; // Kode tiket unik, e.g., EVT-ZAVIRA-09
  status: 'Hadir' | 'Belum Hadir';
  registeredAt: string;
  attendedAt?: string;
}

export interface UserAccount {
  email: string;
  name: string;
  password?: string;
  plan: 'Free' | 'Basic' | 'Pro';
  createdAt: string;
}

export interface SWOTItem {
  type: 'Strength' | 'Weakness' | 'Opportunity' | 'Threat';
  title: string;
  points: string[];
}
