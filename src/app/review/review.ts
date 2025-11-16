import {Component, signal} from '@angular/core';
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {Field, form} from '@angular/forms/signals';
import {StarsRating} from '../stars-rating/stars-rating';
import {JsonPipe} from '@angular/common';


@Component({
  selector: 'app-review',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardFooter,
    MatFormField,
    MatLabel,
    MatInput,
    MatButton,
    StarsRating,
    Field,
    JsonPipe
  ],
  templateUrl: './review.html',
  styleUrl: './review.scss',
})
export class Review {

  resturants = signal({
    name: '',
    rating: 3,
    highlights: '',
    comments: ''
  });

  resForm = form(this.resturants);

  submitReview(event: Event) {
    event.preventDefault();

  }

}
