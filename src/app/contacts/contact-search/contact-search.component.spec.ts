import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { of } from 'rxjs';
import { ContactService } from '../contact.service';
import { ValueSharedService } from '../value-shared.service';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ContactSearchComponent } from './contact-search.component';

describe('ContactSearchComponent', () => {
    let component: ContactSearchComponent;
    let fixture: ComponentFixture<ContactSearchComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ContactSearchComponent],
            imports: [CommonModule],
            providers: [
                { provide: ActivatedRoute, useValue: { queryParams: of({ keyword: '' }) } },
                { provide: ContactService, useValue: { getContacts_search: () => Promise.resolve([]) } },
                { provide: Location, useValue: { back: vi.fn().mockName('back') } },
                ValueSharedService
            ],
            schemas: [NO_ERRORS_SCHEMA]
        })
            .compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(ContactSearchComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
