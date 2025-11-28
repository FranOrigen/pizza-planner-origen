import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, FormsModule],
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css']
})
export class EventDetailComponent implements OnInit {
  activeTab = 'participants';
  showProposalForm = false;

  event: any = {
    id: 1,
    title: 'Viernes de Pizza & Gaming',
    date: new Date('2025-11-28'),
    time: '13:00',
    location: 'Sala de Descanso',
    participants: [
      { name: 'Gabriel' },
      { name: 'Ana' },
      { name: 'Carlos' },
      { name: 'Maria' },
      { name: 'Juan' }
    ],
    pizzas: [
      { name: 'Pepperoni', description: 'Clásica de pepperoni con extra queso', votes: 5 },
      { name: 'Hawaiana', description: 'Piña y jamón, controversial pero deliciosa', votes: 2 },
      { name: '4 Quesos', description: 'Mozzarella, Gorgonzola, Parmesano y Fontina', votes: 8 }
    ],
    activities: [
      { name: 'Torneo Mario Kart', description: 'Copa Champiñón 150cc', votes: 10 },
      { name: 'Jenga Gigante', description: 'Cuidado que se cae', votes: 3 }
    ]
  };

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    // In a real app, fetch event by ID
    const id = this.route.snapshot.paramMap.get('id');
    console.log('Event ID:', id);
  }

  joinEvent() {
    console.log('Joining event...');
    this.event.participants.push({ name: 'Yo' });
  }
}
