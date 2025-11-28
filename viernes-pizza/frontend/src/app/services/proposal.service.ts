import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ProposalService {
    private apiUrl = 'http://localhost:8000/events';

    constructor(private http: HttpClient) { }

    addProposal(eventId: number, data: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/${eventId}/proposals`, data);
    }
}
