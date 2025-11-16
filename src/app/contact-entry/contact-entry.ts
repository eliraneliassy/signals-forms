import {Component, input} from '@angular/core';
import {MatFormField, MatInput, MatLabel} from "@angular/material/input";
import {Field, FieldTree} from '@angular/forms/signals';
import {ContactModel} from '../address-book/contact';



@Component({
  selector: 'app-contact-entry',
  imports: [
    MatFormField,
    MatInput,

    MatLabel,
    Field
  ],
  templateUrl: './contact-entry.html',
  styleUrl: './contact-entry.scss',
})
export class ContactEntry {
  field = input.required<FieldTree<ContactModel>>();
}
