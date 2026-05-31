import client from "./client";
import { API_ENDPOINTS } from "./config";

export interface Note {
  id: number;
  user_id: number;
  title: string;
  content?: string;
  reminder?: Reminder | null;
  created_at: string;
  updated_at: string;
}

export interface Reminder {
  id: number;
  user_id: number;
  note_id: number;
  reminder_date: string;
  is_sent: boolean;
  sent_at?: string;
  created_at: string;
}

export interface CreateNoteData {
  title: string;
  content?: string;
}

export interface UpdateNoteData {
  title?: string;
  content?: string;
}

export interface CreateReminderData {
  note_id: number;
  reminder_date: string; // ISO datetime string
}

export interface UpdateReminderData {
  reminder_date?: string;
  is_sent?: boolean;
}

export const notesAPI = {
  getAll: async (): Promise<Note[]> => {
    const response = await client.get(API_ENDPOINTS.NOTES.LIST);
    return response.data;
  },

  getById: async (id: number): Promise<Note> => {
    const response = await client.get(API_ENDPOINTS.NOTES.GET(id));
    return response.data;
  },

  create: async (data: CreateNoteData): Promise<Note> => {
    const response = await client.post(API_ENDPOINTS.NOTES.CREATE, data);
    return response.data;
  },

  update: async (id: number, data: UpdateNoteData): Promise<Note> => {
    const response = await client.put(API_ENDPOINTS.NOTES.UPDATE(id), data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await client.delete(API_ENDPOINTS.NOTES.DELETE(id));
  },
};

export const remindersAPI = {
  getAll: async (): Promise<Reminder[]> => {
    const response = await client.get(API_ENDPOINTS.REMINDERS.LIST);
    return response.data;
  },

  getById: async (id: number): Promise<Reminder> => {
    const response = await client.get(API_ENDPOINTS.REMINDERS.GET(id));
    return response.data;
  },

  create: async (data: CreateReminderData): Promise<Reminder> => {
    const response = await client.post(API_ENDPOINTS.REMINDERS.CREATE, data);
    return response.data;
  },

  update: async (id: number, data: UpdateReminderData): Promise<Reminder> => {
    const response = await client.put(API_ENDPOINTS.REMINDERS.UPDATE(id), data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await client.delete(API_ENDPOINTS.REMINDERS.DELETE(id));
  },
};
