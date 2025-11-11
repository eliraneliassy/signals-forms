import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StarsRating } from './stars-rating';

describe('StarsRating', () => {
  let component: StarsRating;
  let fixture: ComponentFixture<StarsRating>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StarsRating]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StarsRating);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
