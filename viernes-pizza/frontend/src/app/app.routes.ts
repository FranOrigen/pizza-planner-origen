import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { EventListComponent } from './event-list/event-list.component';
import { EventDetailComponent } from './event-detail/event-detail.component';
import { CreateEventComponent } from './create-event/create-event.component';
import { inject } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';

const adminGuard = () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (auth.isAdmin()) return true;
    router.navigate(['/events']);
    return false;
};

const authGuard = () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (auth.isLoggedIn()) return true;
    router.navigate(['/login']);
    return false;
}

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'events', component: EventListComponent, canActivate: [authGuard] },
    { path: 'events/:id', component: EventDetailComponent, canActivate: [authGuard] },
    { path: 'admin/create-event', component: CreateEventComponent, canActivate: [authGuard, adminGuard] },
    { path: '', redirectTo: '/events', pathMatch: 'full' }
];
