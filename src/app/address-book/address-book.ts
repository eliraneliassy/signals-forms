import {Component, signal} from '@angular/core';
import {MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {MatDivider} from '@angular/material/divider';
import {MatButton} from '@angular/material/button';
import {apply, applyEach, Field, form, minLength} from '@angular/forms/signals';
import {ContactEntry} from '../contact-entry/contact-entry';
import {AddressBookModel, contactSchema, emptyContact} from './contact';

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

  addressBookModel = signal<AddressBookModel>({
    me: {...emptyContact},
    friends: []
  });

  addressBookForm =
    form(this.addressBookModel, (form) => {
      apply(form.me, contactSchema);
      applyEach(form.friends, contactSchema)

    });

  addContact() {
    this.addressBookModel.update(prev => ({
      ...prev, friends: [...prev.friends, {...emptyContact}],
    }))
  }
}
