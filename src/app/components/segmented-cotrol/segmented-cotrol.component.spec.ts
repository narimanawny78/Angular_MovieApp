import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SegmentedCotrolComponent } from './segmented-cotrol.component';

describe('SegmentedCotrolComponent', () => {
  let component: SegmentedCotrolComponent;
  let fixture: ComponentFixture<SegmentedCotrolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SegmentedCotrolComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SegmentedCotrolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
