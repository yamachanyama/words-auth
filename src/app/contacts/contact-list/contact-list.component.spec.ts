import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { of } from 'rxjs';
import { ContactService } from '../contact.service';
import { ValueSharedService } from '../value-shared.service';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ContactListComponent } from './contact-list.component';

describe('ContactListComponent', () => {
    let component: ContactListComponent;
    let fixture: ComponentFixture<ContactListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ContactListComponent],
            imports: [CommonModule],
            providers: [
                { provide: ActivatedRoute, useValue: { queryParams: of({}) } },
                {
                    provide: ContactService,
                    useValue: {
                        getContacts$: () => of([]),
                        getContacts_count: () => Promise.resolve(0)
                    }
                },
                { provide: Location, useValue: { back: vi.fn().mockName('back') } },
                { provide: Router, useValue: { navigate: vi.fn().mockName('navigate') } },
                ValueSharedService
            ],
            schemas: [NO_ERRORS_SCHEMA]
        })
            .compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(ContactListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
