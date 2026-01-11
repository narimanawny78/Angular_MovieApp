import { Component, OnInit } from '@angular/core';
import { InputComponent } from "../../components/input/input.component";
import { MovieCardComponent } from "../../components/movie-card/movie-card.component";
import { GenericHttpService } from '../../services/generic-http.service';
import { Endpoints } from '../../endpoints/Endpoints';
import { TrendsData, TrendsResult } from '../../interfaces/modals/trends.interface';
import { MovieCardConfig } from '../../interfaces/ui-config/movie-card-config.interface';
import { SegmentedCotrolComponent } from "../../components/segmented-cotrol/segmented-cotrol.component";
import { SegmentedControlConfig } from '../../interfaces/ui-config/segmented-control-config.interface';
import { Router } from '@angular/router';
import { MoviesData, MoviesResult } from '../../interfaces/modals/movies.interfaces';
import { TVData, TVResult } from '../../interfaces/modals/tv.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [InputComponent, MovieCardComponent, SegmentedCotrolComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  title: string ='All';
  movieCards: MovieCardConfig[] = [];
   segments: SegmentedControlConfig[] = [
    {
      name: 'All',
      active: true
    },
    {
      name: 'Movies',
      active: false
    },
    {
      name: 'TV Shows',
      active: false
    },
  ]

  constructor(private genericHttpService:GenericHttpService , private route: Router ){}

  // ngOnInit(): void {
  //   this.genericHttpService.httpGet(Endpoints.TRENDS).subscribe((res)=>{
  //     console.log(res);
  //   }, (error: any) =>{
  //     console.log(error);
  //   }
  // )
  // }

  ngOnInit(): void {
    this.segments.map((item:SegmentedControlConfig) =>{
      item.onClick = () =>  {
        this.title = item.name;
        if(item.name.toLocaleLowerCase().includes('movie')){
          this.getMovies();
        }else if(item.name.toLocaleLowerCase().includes('movie')){
          this.getTvShows();
        } else {
          this.getAllTrending();
        }
      }
    })
    this.getAllTrending();
  }

  getAllTrending(){
    this.genericHttpService.httpGet(Endpoints.TRENDS)
    .subscribe({
      next: (res: TrendsData) => {
        console.log(res);
        this.movieCards = res.results.map((item:TrendsResult)=> {
          return{
            img: Endpoints.IMAGE_BASE + `/w500/${item.backdrop_path}`,
            movieName: item.original_title || item.original_name,
            rate : item.vote_average,
            onClick: () =>{
              //console.log("Click" , item)

              if(item.first_air_date){
                this.route.navigateByUrl(`tvshows/${item.id}`);
              }else{
                this.route.navigateByUrl(`movie/${item.id}`);
              }
            }
          }as MovieCardConfig
        }).filter((item)=> item.movieName);
      },
      error: (err: any) => {
        console.log(err);
      }
    })

  }

  getTvShows(){
    this.genericHttpService.httpGet(Endpoints.TV_SHOWS)
    .subscribe({
      next: (res: TVData) => {
        // console.log(res);
        this.movieCards = res.results.map((item:TVResult)=> {
          return{
            img: Endpoints.IMAGE_BASE + `/w500/${item.backdrop_path}`,
            movieName: item.original_name,
            rate : item.vote_average,
            onClick: () =>{
              console.log("Click" , item)

              this.route.navigateByUrl(`tvshows/${item.id}`);
            }
          }as MovieCardConfig
        }).filter((item)=> item.movieName);
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  getMovies(){
    this.genericHttpService.httpGet(Endpoints.MOVIES)
    .subscribe({
      next: (res:MoviesData ) => {
        // console.log(res);
        this.movieCards = res.results.map((item: MoviesResult)=> {
          return{
            img: Endpoints.IMAGE_BASE + `/w500/${item.backdrop_path}`,
            movieName: item.original_title,
            rate : item.vote_average,
            onClick: () =>{
              console.log("Click" , item)
                this.route.navigateByUrl(`movie/${item.id}`);
            }
          }as MovieCardConfig
        }).filter((item)=> item.movieName);
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

}
