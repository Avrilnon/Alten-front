import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../../data-access/contact.service';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { MessageModule } from 'primeng/message';
import { MessagesModule } from 'primeng/messages';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    CardModule,
    InputTextModule,
    InputTextareaModule,
    MessageModule,
    MessagesModule,
    ToastModule
  ],
  providers: [MessageService]
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactService);
  private readonly messageService = inject(MessageService);

  contactForm: FormGroup;
  isSubmitting = signal(false);
  isSuccess = signal(false);

  constructor() {
    this.contactForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      message: ['', [
        Validators.required,
        Validators.maxLength(300)
      ]]
    });
  }

  get email() {
    return this.contactForm.get('email');
  }

  get message() {
    return this.contactForm.get('message');
  }

  get remainingChars(): number {
    const value = this.message?.value || '';
    return 300 - value.length;
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    const contactMessage = {
      email: this.email?.value,
      message: this.message?.value
    };

    this.contactService.sendMessage(contactMessage)
      .then(success => {
        this.isSubmitting.set(false);

        if (success) {
          this.isSuccess.set(true);
          this.contactForm.reset();
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Demande de contact envoyée avec succès',
            life: 3000
          });
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Erreur',
            detail: 'Une erreur est survenue. Veuillez réessayer.',
            life: 3000
          });
        }
      })
      .catch(error => {
        this.isSubmitting.set(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Erreur',
          detail: 'Une erreur est survenue. Veuillez réessayer.',
          life: 3000
        });
      });
  }

  private markAllAsTouched() {
    Object.values(this.contactForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  resetForm() {
    this.contactForm.reset();
    this.isSuccess.set(false);
  }
}
