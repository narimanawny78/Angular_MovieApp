import { Component, OnInit } from '@angular/core';
import { InputComponent } from "../../components/input/input.component";
import { MovieCardComponent } from "../../components/movie-card/movie-card.component";
import { MovieCardConfig } from '../../interfaces/ui-config/movie-card-config.interface';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { GenericHttpService } from '../../services/generic-http.service';
import { Endpoints } from '../../endpoints/Endpoints';
import { MoviesData, MoviesResult } from '../../interfaces/modals/movies.interfaces';
import { TVData, TVResult } from '../../interfaces/modals/tv.interface';

@Component({
  selector: 'app-view-category',
  standalone: true,
  imports: [InputComponent, MovieCardComponent],
  templateUrl: './view-category.component.html',
  styleUrl: './view-category.component.scss'
})
export class ViewCategoryComponent implements OnInit {

  title: string = '';
  movieCards: MovieCardConfig[] = [];

  constructor(private activatedRoute: ActivatedRoute ,
    private genericHttpService:GenericHttpService,
  private router: Router){}

  ngOnInit(): void {
    this.activatedRoute.url.subscribe((res)=>{
      console.log(res);
      this.title = res[0].path.includes('movie') ? 'Movies': 'TV Shows';
      if(this.title === 'Movies'){
        this.getAllMovies();
      }else if (this.title === 'TV Shows'){
        this.getAllTvShows();
      }else{
        this.router.navigateByUrl('');
      }
    })
  }

  getAllMovies(){
    this.genericHttpService.httpGet(Endpoints.MOVIES).subscribe({
      next: (res: MoviesData)=> {
        this.movieCards = res.results.map((item:MoviesResult)=>{
          return {
            img: Endpoints.IMAGE_BASE + `/w500/${item.backdrop_path}`,
            movieName: item.original_title ,
            rate : item.vote_average,
            onClick: () =>{
              this.router.navigateByUrl(`movie/${item.id}`);
            }
          }
        })
      },
      error: (err: any) =>{
        console.log(err);
      }
    })
  }

  getAllTvShows(){
    this.genericHttpService.httpGet(Endpoints.TV_SHOWS).subscribe({
      next: (res: TVData) =>{
        this.movieCards = res.results.map((item: TVResult)=>{
          return {
            img: Endpoints.IMAGE_BASE + `/w500/${item.backdrop_path}`,
            movieName: item.original_name ,
            rate : item.vote_average,
            onClick: () =>{
              this.router.navigateByUrl(`tvshow/${item.id}`);
            }
          }
        })
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

}
