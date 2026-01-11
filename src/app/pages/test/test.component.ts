import { Component } from '@angular/core';
import { NavBarComponent } from "../../components/nav-bar/nav-bar.component";
import { SegmentedCotrolComponent } from '../../components/segmented-cotrol/segmented-cotrol.component';
import { SegmentedControlConfig } from '../../interfaces/ui-config/segmented-control-config.interface';
import { InputComponent } from "../../components/input/input.component";
import { RateChipComponent } from "../../components/rate-chip/rate-chip.component";
import { MovieCardComponent } from "../../components/movie-card/movie-card.component";
import { MovieCardConfig } from '../../interfaces/ui-config/movie-card-config.interface';


@Component({
  selector: 'app-test',
  standalone: true,
  imports: [NavBarComponent, SegmentedCotrolComponent, InputComponent, RateChipComponent, MovieCardComponent],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss'
})
export class TestComponent {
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

  movieCards :MovieCardConfig[] = [
  {
    img: 'https://image.tmdb.org/t/p/w500/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg',
    rate: 7.282,
    movieName: 'Bug Array'
  },
  {
    img: 'https://image.tmdb.org/t/p/w500/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg',
    rate: 5.282,
    movieName: 'Bug Array'
  }
]
}
