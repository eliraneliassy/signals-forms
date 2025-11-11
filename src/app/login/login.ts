import {Component, signal} from '@angular/core';

import {customError, email, Field, form, required, submit, validate} from '@angular/forms/signals';
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatButton, MatIconButton} from '@angular/material/button';
import {JsonPipe} from '@angular/common';



@Component({
  selector: 'app-login',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatFormField,
    MatLabel,
    MatIcon,
    MatCheckbox,
    MatInput,
    MatButton,

    MatCardFooter,



  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  hidePassword = signal<boolean>(true);

  togglePassword() {
    this.hidePassword.update(prev => !prev);
  }


}
