import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { SegmentedControlConfig } from '../../interfaces/ui-config/segmented-control-config.interface';

@Component({
  selector: 'app-segmented-cotrol',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './segmented-cotrol.component.html',
  styleUrl: './segmented-cotrol.component.scss'
})
export class SegmentedCotrolComponent {
 @Input() config: SegmentedControlConfig [] = [];

 selectItem(segment: SegmentedControlConfig ){

  if(segment.onClick){
    segment.onClick();
  }

  this.config.map((item : SegmentedControlConfig) =>{
    item.active = segment.name === item.name;
  })
 }
}
