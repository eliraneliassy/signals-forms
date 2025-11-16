import {required, schema} from '@angular/forms/signals';

export interface ContactModel {
  firstName: string;
  lastName: string;
  email: string;
}

export const emptyContact: ContactModel = {
  firstName: '',
  lastName: '',
  email: '',
}

export interface AddressBookModel {
  me: ContactModel;
  friends: ContactModel[];
}

export const contactSchema =
  schema<ContactModel>((form) => {
    required(form.firstName)
  })
