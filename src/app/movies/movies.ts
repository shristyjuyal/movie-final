import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { MovieSearchPipe } from "../pipes/movie-search.pipe";

@Component({
  selector: "app-movies",
  standalone: true,
  imports: [CommonModule, FormsModule, MovieSearchPipe],
  templateUrl: "./movies.html",
  styleUrls: ["./movies.css"]
})
export class MoviesComponent {

  constructor(private router: Router) {}

  movies: any[] = JSON.parse(localStorage.getItem("movies") || "[]");
  showAddForm = false;
  showEditForm = false;
  search = "";
  editIndex = -1;

  newMovie = { title: "", year: "", rating: "", poster: "" };

  saveMovie() {
    if (this.editIndex >= 0) {
      this.movies[this.editIndex] = { ...this.newMovie };
      this.editIndex = -1;
    } else {
      this.movies.push({ ...this.newMovie });
    }
    this.update();
    this.cancel();
  }

  edit(i:number) {
    this.editIndex = i;
    this.newMovie = { ...this.movies[i] };
    this.showAddForm = true;
  }

  delete(i:number) {
    this.movies.splice(i,1);
    this.update();
  }

  favourite(m:any){
    let fav=JSON.parse(localStorage.getItem("favourites")||"[]");
    fav.push(m);
    localStorage.setItem("favourites",JSON.stringify(fav));
    alert("Added to favourites ❤️");
  }

  cancel() {
    this.showAddForm = false;
    this.newMovie = { title:"",year:"",rating:"",poster:"" };
  }

  update(){
    localStorage.setItem("movies",JSON.stringify(this.movies));
  }

  gotoDash(){ this.router.navigate(['/dashboard']); }
  gotoFav(){ this.router.navigate(['/favourites']); }
}






