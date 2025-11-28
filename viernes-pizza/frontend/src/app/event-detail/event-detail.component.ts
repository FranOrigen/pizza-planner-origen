import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventService, Event } from '../services/event.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.css'
})
export class EventDetailComponent implements OnInit {
  event: Event | null = null;
  newProposal = { description: '', type: 'pizza' };
  registration = { selected_pizza: '', selected_activity: '' };

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
    public auth: AuthService
  ) { }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadEvent(id);
  }

  loadEvent(id: number) {
    this.eventService.getEvent(id).subscribe(event => {
      this.event = event;
      const myReg = event.registrations.find(r => r.user_id === this.auth.currentUser()?.id);
      if (myReg) {
        this.registration = {
          selected_pizza: myReg.selected_pizza || '',
          selected_activity: myReg.selected_activity || ''
        };
      }
    });
  }

  addProposal() {
    if (!this.event) return;
    this.eventService.addProposal(this.event.id, this.newProposal).subscribe(() => {
      this.loadEvent(this.event!.id);
      this.newProposal.description = '';
    });
  }

  register() {
    if (!this.event) return;
    const myReg = this.event.registrations.find(r => r.user_id === this.auth.currentUser()?.id);
    if (myReg) {
      this.eventService.updateRegistration(this.event.id, this.registration).subscribe(() => {
        this.loadEvent(this.event!.id);
      });
    } else {
      this.eventService.registerToEvent(this.event.id, this.registration).subscribe(() => {
        this.loadEvent(this.event!.id);
      });
    }
  }

  get pizzaProposals() {
    return this.event?.proposals.filter(p => p.type === 'pizza') || [];
  }

  get activityProposals() {
    return this.event?.proposals.filter(p => p.type === 'activity') || [];
  }

  isRegistered() {
    return this.event?.registrations.some(r => r.user_id === this.auth.currentUser()?.id);
  }
}
