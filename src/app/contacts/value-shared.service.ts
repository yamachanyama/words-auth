import { Injectable } from '@angular/core';
import { Contact } from './contact'; 

@Injectable({
  providedIn: 'root'
})
export class ValueSharedService {

  contacts: Contact[] = [];
  pageSize = 0;
}
