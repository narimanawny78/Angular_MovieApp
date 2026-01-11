import { Component, OnInit } from '@angular/core';
import { DetailBannerComponent } from "../../components/detail-banner/detail-banner.component";
import { GenericHttpService } from '../../services/generic-http.service';
import { ActivatedRoute } from '@angular/router';
import { Endpoints } from '../../endpoints/Endpoints';
import { DetailBannerConfig } from '../../interfaces/ui-config/detail-banner-config.interface';
import { RateChipComponent } from "../../components/rate-chip/rate-chip.component";
import { DetailConfig } from '../../interfaces/ui-config/detail-config.interface';
import { Genre, MovieDetailedData } from '../../interfaces/modals/movie-detail.interface';
import { CommonModule } from '@angular/common';
import { TVDetailData } from '../../interfaces/modals/tv-detail.interface';


@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [DetailBannerComponent, RateChipComponent, CommonModule],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent implements OnInit {
  bannerConfig! : DetailBannerConfig;
  config!: DetailConfig;

  constructor(private activatedRoute: ActivatedRoute , private genericService: GenericHttpService){}

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((paramMap: any)=>{
      // console.log( "Params:", paramMap);
      if(paramMap.params.movie_id){
        this.getMovieById(paramMap.params.movie_id);
      }else if(paramMap.params.series_id){
        this.getTvShowsById(paramMap.params.series_id);
      }
    })
  }

  getMovieById(id: string){
    this.genericService.httpGet(Endpoints.MOVIES_ID(id)).subscribe({
      next: (res: MovieDetailedData ) => {
        console.log(res);
        this.bannerConfig = {
           img: Endpoints.IMAGE_BASE+`/w1280${res.backdrop_path}`,
           pageName: 'Movies',
           path: 'movies',
           title: res.original_title,
        }

        let result = '';
        res.genres.map((item: Genre, index: number)=> {
          result += item.name + '' +
          ((index === res.genres.length -1) ? '' : ',')
        })

        this.config = {
          img: Endpoints.IMAGE_BASE +`w500${res.poster_path}`,
          subtitle: res.tagline,
          description: res.overview,
          rate: res.vote_average,
          isVertical:true,
          detailCards: [
            {
              title: 'Type',
              desciption: 'Movie'
            },
            {
              title: 'Release date',
              desciption: res.release_date
            },
            {
              title: 'Run time',
              desciption: res.runtime.toString()
            },
            {
              title: 'Genres',
              desciption: result
            },
          ]
        }
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  getTvShowsById(id: string){
    this.genericService.httpGet(Endpoints.TV_SHOW_ID(id)).subscribe({
      next: (res: TVDetailData) =>{
        //console.log(res);
        this.bannerConfig = {
          img:Endpoints.IMAGE_BASE + `w1280${res.backdrop_path}`,
          pageName:'Tv Shows',
          path: 'tvshows',
          title: res.name,
        }
        let result = '';
        res.genres.map((item: Genre, index: number)=> {
          result += item.name + '' +
          ((index === res.genres.length -1) ? '' : ',')
        })

        this.config = {
          img: Endpoints.IMAGE_BASE +`w500${res.poster_path}`,
          subtitle: res.tagline,
          description: res.overview,
          rate: res.vote_average,
          isVertical:false,
          detailCards: [
            {
              title: 'Type',
              desciption: 'Movie'
            },
            {
              title: 'Status',
              desciption: res.status
            },
            {
              title: 'First air date',
              desciption: res.first_air_date
            },
            {
              title: 'last air date',
              desciption: res.last_air_date
            },
            {
              title: 'No. of seasons',
              desciption: res.number_of_seasons.toString()
            },
            {
              title: 'Episode run time',
              desciption: res.episode_run_time.toString()
            },
            {
              title: 'Genres',
              desciption: result
            },
          ]
        }
      },
      error: (err: any) =>{
        console.log(err);
      }
    })

  }

}
