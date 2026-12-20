import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { Contact } from '../contact';
import { ContactService } from '../contact.service';

import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ValueSharedService } from '../value-shared.service';

@Component({
    selector: 'app-contact-details',
    templateUrl: './contact-details.component.html',
    styleUrls: [
        './contact-details.component.scss'
    ],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ContactDetailsComponent implements OnInit {
  constructor (
    private contactService: ContactService,
    private route: ActivatedRoute,
    private location: Location,
    private valueSharedService: ValueSharedService
    ) {}

  contacts: Contact[] = [];
  contact: Contact | null = null;
  deletedID: string | null = null;
  NgSel = ['OK','NG'];
  pageSize = 0;
  startpage = 0;

  ngOnInit(): void {
    this.getContact();
  }

  getContact(): void {
    this.contacts = this.valueSharedService.contacts;
    this.pageSize = this.valueSharedService.pageSize;
    const _id = this.route.snapshot.paramMap.get('id');
    if (_id == '0') {
      this.createNewContact();
    }else{
      for (let i =0; i < this.pageSize; i++){
        if (this.contacts[i]._id == _id){
          this.contact = this.contacts[i];
          this.startpage = i;
        }
      }
    }
  }

//getContact(): void {
//  const _id = this.route.snapshot.paramMap.get('id');
//  if (_id == '0') {
//    this.createNewContact();
//  }
//  else{
//  this.contactService.getContact(_id)
//    .then(contact => this.contact = contact);
//  }
//}

  goBack(): void{
    this.location.back();
  }

  createNewContact() {
    this.contact = {
      word: '',
      meaning: '',
      NG: 'NG',
      createDate: ''
    };
  }

  createContact(): void {
    if (!this.contact) {
      return;
    }
    this.contactService.createContact(this.contact)
    .then(contact => this.contact = contact);
    this.goBack();
  }

  updateContact(): void {
    if (!this.contact) {
      return;
    }
    this.contactService.updateContact(this.contact)
    .then(contact => this.contact = contact);
    this.goBack();
  }

  deleteContact(): void {
    if (!this.contact?._id) {
      return;
    }
    this.contactService.deleteContact(this.contact._id)
    .then((deletedContactID: string) => this.deletedID = deletedContactID);
    this.goBack();
  }

/*
  @Input()
  contact: Contact;
  @Input()
  createHandler: Function;
  @Input()
  updateHandler: Function;
  @Input()
  deleteHandler: Function;

  createContact(contact: Contact) {
    this.contactService.createContact(contact).then((newContact: Contact) => {
      this.createHandler(newContact);
    });
  }
  updateContact(contact: Contact): void {
    this.contactService.updateContact(contact).then((updatedContact: Contact) => {
      this.updateHandler(updatedContact);
    });
  }
  deleteContact(contactId: string): void {
    this.contactService.deleteContact(contactId).then((deletedContactId: string) => {
      this.deleteHandler(deletedContactId);
    });
  }
*/

}