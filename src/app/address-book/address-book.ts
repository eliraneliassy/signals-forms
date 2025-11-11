import {Component, signal} from '@angular/core';
import {MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {MatDivider} from '@angular/material/divider';
import {MatButton} from '@angular/material/button';
import {apply, applyEach, Field, form, minLength} from '@angular/forms/signals';
import {ContactEntry} from '../contact-entry/contact-entry';

@Component({
  selector: 'app-address-book',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatDivider,
    Field,
    ContactEntry,
    MatButton
  ],
  templateUrl: './address-book.html',
  styleUrl: './address-book.scss',
})
export class AddressBook {


  addContact() {
    // TODO: Implement
  }
}
