import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { ValueSharedService } from './value-shared.service';

describe('ValueSharedService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: ValueSharedService = TestBed.inject(ValueSharedService);
    expect(service).toBeTruthy();
  });
});
