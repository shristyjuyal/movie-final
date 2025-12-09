import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
  selector:"app-dashboard",
  standalone:true,
  imports:[CommonModule],
  templateUrl:"./dashboard.html",
  styleUrls:["./dashboard.css"]
})
export class DashboardComponent {

  movies = JSON.parse(localStorage.getItem("movies") || "[]");
  favourites = JSON.parse(localStorage.getItem("favourites") || "[]");

  constructor(private router:Router){}

  goMovies(){
    this.router.navigate(['/movies']);
  }
  goFav(){
    this.router.navigate(['/favourites']);
  }
  logout(){
    localStorage.removeItem("logged");
    this.router.navigate(['/']);
  }
}

