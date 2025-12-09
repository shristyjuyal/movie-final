import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";

@Component({
  selector: "app-add-movie",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./add-movie.html",
  styleUrls: ["./add-movie.css"]
})

export class AddMovieComponent {

  movie = {
    title: '',
    year: '',
    rating: '',
    poster: ''   // NEW - Poster support 
  };

  constructor(private http: HttpClient, private router: Router) {}

  save() {
    this.http.post("http://localhost:3000/movies", this.movie).subscribe(() => {
      alert("Movie Added Successfully!");
      this.router.navigate(['/movies']);
    });
  }

  cancel() {
    this.router.navigate(['/movies']);
  }
}




