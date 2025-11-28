import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

export interface User {
    id: number;
    username: string;
    role: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:8000/auth';
    currentUser = signal<User | null>(null);

    constructor(private http: HttpClient, private router: Router) {
        const stored = localStorage.getItem('user');
        if (stored) {
            this.currentUser.set(JSON.parse(stored));
        }
    }

    login(credentials: any): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/login`, credentials).pipe(
            tap(user => {
                this.currentUser.set(user);
                localStorage.setItem('user', JSON.stringify(user));
            })
        );
    }

    logout() {
        this.http.post(`${this.apiUrl}/logout`, {}).subscribe({
            next: () => {
                this.currentUser.set(null);
                localStorage.removeItem('user');
                this.router.navigate(['/login']);
            },
            error: () => {
                // Even if error, logout locally
                this.currentUser.set(null);
                localStorage.removeItem('user');
                this.router.navigate(['/login']);
            }
        });
    }

    isAdmin(): boolean {
        return this.currentUser()?.role === 'admin';
    }

    isLoggedIn(): boolean {
        return !!this.currentUser();
    }
}
