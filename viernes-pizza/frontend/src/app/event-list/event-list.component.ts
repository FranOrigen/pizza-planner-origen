import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.css']
})
export class EventListComponent {
  events = [
    {
      id: 1,
      title: 'Viernes de Pizza & Gaming',
      date: new Date('2025-11-28'),
      time: '13:00',
      participants: 12
    },
    {
      id: 2,
      title: 'Tech Talk & Pizza',
      date: new Date('2025-12-05'),
      time: '13:00',
      participants: 8
    },
    {
      id: 3,
      title: 'Despedida de Año',
      date: new Date('2025-12-12'),
      time: '12:30',
      participants: 25
    }
  ];
}
