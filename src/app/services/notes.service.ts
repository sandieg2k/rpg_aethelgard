import { effect, Injectable, signal } from '@angular/core';

import type { SessionNote } from '../models/note.model';

const STORAGE_KEY = 'aethelgard_session_notes_v1';

const DEFAULT_NOTES: SessionNote[] = [
  {
    id: 'note-woltander',
    title: 'Juramentos de Woltander',
    content: 'Nunca minta a uma autoridade justa. Abrigue quem pedir. Lembrar antes de negociar com guardas ou nobres.',
    tag: 'Devoção',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  readonly notes = signal<SessionNote[]>(this.loadNotes());

  constructor() {
    effect(() => {
      this.saveNotes(this.notes());
    });
  }

  addNote(title: string, content: string, tag: string): void {
    const now = new Date().toISOString();
    const newNote: SessionNote = {
      id: this.createId(),
      title: title.trim() || 'Nota sem título',
      content: content.trim(),
      tag: tag.trim(),
      createdAt: now,
      updatedAt: now,
    };
    this.notes.update((list) => [newNote, ...list]);
  }

  updateNote(id: string, title: string, content: string, tag: string): void {
    const now = new Date().toISOString();
    this.notes.update((list) =>
      list.map((item) =>
        item.id === id
          ? {
              ...item,
              title: title.trim() || 'Nota sem título',
              content: content.trim(),
              tag: tag.trim(),
              updatedAt: now,
            }
          : item
      )
    );
  }

  deleteNote(id: string): void {
    this.notes.update((list) => list.filter((item) => item.id !== id));
  }

  reorderNotes(fromIndex: number, toIndex: number): void {
    this.notes.update((list) => {
      const updated = [...list];
      const [moved] = updated.splice(fromIndex, 1);
      if (moved !== undefined) {
        updated.splice(toIndex, 0, moved);
      }
      return updated;
    });
  }

  exportNotesJson(): string {
    return JSON.stringify(this.notes(), null, 2);
  }

  parseImportedNotes(raw: unknown): SessionNote[] | null {
    if (!Array.isArray(raw)) {
      return null;
    }

    const now = new Date().toISOString();
    const parsed: SessionNote[] = [];

    for (const item of raw) {
      if (typeof item !== 'object' || item === null) {
        return null;
      }
      const record = item as Record<string, unknown>;
      const title = typeof record['title'] === 'string' ? record['title'].trim() : '';
      const content = typeof record['content'] === 'string' ? record['content'].trim() : '';
      const tag = typeof record['tag'] === 'string' ? record['tag'].trim() : '';

      if (!title && !content) {
        continue;
      }

      parsed.push({
        id:
          typeof record['id'] === 'string' && record['id'].trim().length > 0
            ? record['id'].trim()
            : this.createId(),
        title: title || 'Nota sem título',
        content,
        tag,
        createdAt: typeof record['createdAt'] === 'string' ? record['createdAt'] : now,
        updatedAt: typeof record['updatedAt'] === 'string' ? record['updatedAt'] : now,
      });
    }

    return parsed;
  }

  applyImportedNotes(imported: SessionNote[], mode: 'replace' | 'merge'): void {
    if (mode === 'replace') {
      this.notes.set(imported);
      return;
    }

    this.notes.update((current) => {
      const existingById = new Map(current.map((note) => [note.id, note]));
      const merged = [...current];

      for (const note of imported) {
        if (existingById.has(note.id)) {
          const idx = merged.findIndex((item) => item.id === note.id);
          if (idx !== -1) {
            merged[idx] = note;
          }
        } else {
          merged.push(note);
        }
      }

      return merged;
    });
  }

  private createId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  private loadNotes(): SessionNote[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return DEFAULT_NOTES;
      }
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return parsed as SessionNote[];
      }
      return DEFAULT_NOTES;
    } catch {
      return DEFAULT_NOTES;
    }
  }

  private saveNotes(notes: SessionNote[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }
}
