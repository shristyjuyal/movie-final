import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

@Component({
  selector:"app-favourites",
  standalone:true,
  imports:[CommonModule],
  templateUrl:"./favourites.html",
  styleUrls:["./favourites.css"]
})
export class FavouritesComponent {

  fav = JSON.parse(localStorage.getItem("favourites") || "[]");

  constructor(private router:Router){}

  remove(i:number){
    this.fav.splice(i,1);
    localStorage.setItem("favourites",JSON.stringify(this.fav));
  }

  back(){
    this.router.navigate(['/movies']);
  }
}


