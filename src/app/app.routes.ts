import { Routes } from '@angular/router';
import { RegistrationForm } from './pages/registration-form/registration-form';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'registration-user-form',
        pathMatch: 'full'
    },
    {
        path: 'registration-user-form',
        component: RegistrationForm
    }
];
