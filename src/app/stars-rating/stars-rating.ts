import {Component, computed, effect, model, signal} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-stars-rating',
  imports: [
    MatIcon

  ],
  templateUrl: './stars-rating.html',
  styleUrl: './stars-rating.scss',
})
export class StarsRating {

  readonly value = model(0);

  readonly stars = computed(() => new Array(5)
    .fill(0)
    .map((_, i) => i < this.value() ? 'star': 'star_outline')
  )


  rate(index: number) {
    this.value.set(index + 1);
  }
}
