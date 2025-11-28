import { Component } from '@angular/core';
import { EventService } from '../services/event.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-event.component.html',
  styleUrl: './create-event.component.css'
})
export class CreateEventComponent {
  date = '';

  constructor(private eventService: EventService, private router: Router) { }

  create() {
    this.eventService.createEvent(this.date).subscribe(() => {
      this.router.navigate(['/events']);
    });
  }
}
