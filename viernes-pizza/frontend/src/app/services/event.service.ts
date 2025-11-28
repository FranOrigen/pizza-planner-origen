import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Proposal {
    id: number;
    event_id: number;
    user_id: number;
    description: string;
    type: string;
}

export interface Registration {
    id: number;
    event_id: number;
    user_id: number;
    selected_pizza?: string;
    selected_activity?: string;
}

export interface Event {
    id: number;
    date: string;
    created_by_admin_id: number;
    is_active: boolean;
    proposals: Proposal[];
    registrations: Registration[];
}

@Injectable({
    providedIn: 'root'
})
export class EventService {
    private apiUrl = 'http://localhost:8000/events';

    constructor(private http: HttpClient) { }

    getEvents(): Observable<Event[]> {
        return this.http.get<Event[]>(this.apiUrl);
    }

    getEvent(id: number): Observable<Event> {
        return this.http.get<Event>(`${this.apiUrl}/${id}`);
    }

    createEvent(date: string): Observable<Event> {
        return this.http.post<Event>(this.apiUrl, { date });
    }

    registerToEvent(eventId: number, data: any): Observable<Registration> {
        return this.http.post<Registration>(`${this.apiUrl}/${eventId}/register`, data);
    }

    updateRegistration(eventId: number, data: any): Observable<Registration> {
        return this.http.put<Registration>(`${this.apiUrl}/${eventId}/register`, data);
    }

    addProposal(eventId: number, data: any): Observable<Proposal> {
        return this.http.post<Proposal>(`${this.apiUrl}/${eventId}/proposals`, data);
    }
}

