import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { beforeEach, describe, expect, it } from 'vitest';

import { ContactService } from './contact.service';

describe('ContactService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ContactService, provideHttpClient()]
    });
  });

  it('should be created', () => {
    expect(TestBed.inject(ContactService)).toBeTruthy();
  });
});
