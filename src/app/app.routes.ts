import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { MoviesComponent } from './movies/movies';
import { DashboardComponent } from './dashboard/dashboard';
import { FavouritesComponent } from './favourites/favourites';

export const routes: Routes = [
  {path:'', component:LoginComponent},
  {path:'dashboard', component:DashboardComponent},
  {path:'movies', component:MoviesComponent},
  {path:'favourites', component:FavouritesComponent},
  {path:'**', redirectTo:''}
];







