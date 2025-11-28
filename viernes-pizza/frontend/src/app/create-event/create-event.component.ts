import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './create-event.component.html',
  styleUrls: ['./create-event.component.css']
})
export class CreateEventComponent {
  currentStep = 1;
  dateError = '';

  eventData = {
    title: '',
    date: '',
    time: '13:00',
    location: '',
    description: ''
  };

  constructor(private router: Router) { }

  validateDate() {
    if (!this.eventData.date) return;

    const date = new Date(this.eventData.date);
    const day = date.getUTCDay(); // 5 is Friday

    if (day !== 5) {
      this.dateError = '¡Solo se pueden crear eventos los viernes!';
    } else {
      this.dateError = '';
    }
  }

  nextStep() {
    if (this.currentStep === 1) {
      if (!this.eventData.title || !this.eventData.date || this.dateError) {
        alert('Por favor completa los campos requeridos correctamente.');
        return;
      }
    }
    if (this.currentStep === 2) {
      if (!this.eventData.location) {
        alert('Por favor selecciona una ubicación.');
        return;
      }
    }
    this.currentStep++;
  }

  prevStep() {
    this.currentStep--;
  }

  createEvent() {
    console.log('Creating event:', this.eventData);
    // Simulate API call
    setTimeout(() => {
      alert('¡Evento creado con éxito!');
      this.router.navigate(['/events']);
    }, 1000);
  }
}
