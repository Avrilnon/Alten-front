import { Injectable, inject, signal } from '@angular/core';
import { ContactMessage } from './contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly CONTACT_STORAGE_KEY = 'alten_contact_messages';

  private readonly _messages = signal<ContactMessage[]>(this.loadMessages());
  public readonly messages = this._messages.asReadonly();

  private loadMessages(): ContactMessage[] {
    try {
      const raw = localStorage.getItem(this.CONTACT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveMessages() {
    try {
      localStorage.setItem(this.CONTACT_STORAGE_KEY, JSON.stringify(this._messages()));
    } catch (e) {
      console.error('Error saving contact messages:', e);
    }
  }

  public sendMessage(message: ContactMessage): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newMessage: ContactMessage = {
          ...message,
          id: Date.now(),
          submittedAt: new Date()
        };

        this._messages.update(messages => [...messages, newMessage]);
        this.saveMessages();
        resolve(true);
      }, 1000); // simulate network delay
    });
  }
}
