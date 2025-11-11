import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactEntry } from './contact-entry';

describe('ContactEntry', () => {
  let component: ContactEntry;
  let fixture: ComponentFixture<ContactEntry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactEntry]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactEntry);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
