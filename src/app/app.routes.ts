import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { LoginComponent } from './pages/login-component/login-component';
import { Car } from './pages/car/car';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: 'car', component: Car},
    {path: 'login', component: LoginComponent},
    {path: '', redirectTo: '/login', pathMatch: 'full'}
];
