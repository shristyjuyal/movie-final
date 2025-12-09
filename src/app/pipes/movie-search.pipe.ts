import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "movieSearch",
  standalone: true
})
export class MovieSearchPipe implements PipeTransform {

  transform(movies: any[], search: string) {
    if (!search) return movies;
    search = search.toLowerCase();
    return movies.filter(m =>
      m.title.toLowerCase().includes(search) ||
      m.year.toString().includes(search) ||
      m.rating.toString().includes(search)
    );
  }
}














