import {Component, input} from '@angular/core';
import {MatFormField, MatInput, MatLabel} from "@angular/material/input";



@Component({
  selector: 'app-contact-entry',
  imports: [
    MatFormField,
    MatInput,

    MatLabel
  ],
  templateUrl: './contact-entry.html',
  styleUrl: './contact-entry.scss',
})
export class ContactEntry {

}
