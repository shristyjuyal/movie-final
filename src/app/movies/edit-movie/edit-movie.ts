import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-movie',
  standalone:true,
  imports:[FormsModule,CommonModule],
  templateUrl:'./edit-movie.html',
  styleUrls:['./edit-movie.css']
})
export class EditMovieComponent {

  movie:any = {};
  id:any;

  constructor(private route:ActivatedRoute, public router:Router){
    this.id = this.route.snapshot.paramMap.get("id");
    let data:any = localStorage.getItem("movies");
    let list = JSON.parse(data);
    this.movie = list[this.id];  // fetch movie by index
  }

  save(){
    let data:any = localStorage.getItem("movies");
    let list = JSON.parse(data);

    list[this.id] = this.movie;
    localStorage.setItem("movies",JSON.stringify(list));

    alert("Movie Updated Successfully!");
    this.router.navigate(["/movies"]);
  }
}





