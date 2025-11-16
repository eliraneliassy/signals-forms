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
    Field,
    JsonPipe,
    MatError,

  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  loginModel = signal({
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: false
  });

  loginForm = form(this.loginModel, (form) => {
    required(form.email, {message: 'Email is required'});
    email(form.email, {message: 'Email should be valid'});
    validate(form.email, ({value}) => !value().endsWith('@e-square.io') ?
      customError({message: 'Only e-square allowed'}) : null );
    validate(form.password, ({value, valueOf}) => value() !== valueOf(form.confirmPassword) ?
    customError({message: 'Password must match'}): null)
  });


}
