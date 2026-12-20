import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ContactService } from '../contact.service';
import { ValueSharedService } from '../value-shared.service';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ContactDetailsComponent } from './contact-details.component';

describe('ContactDetailsComponent', () => {
    let component: ContactDetailsComponent;
    let fixture: ComponentFixture<ContactDetailsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ContactDetailsComponent],
            imports: [CommonModule, FormsModule],
            providers: [
                { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '0' } } } },
                { provide: ContactService, useValue: {} },
                { provide: Location, useValue: { back: vi.fn().mockName('back') } },
                ValueSharedService
            ],
            schemas: [NO_ERRORS_SCHEMA]
        })
            .compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(ContactDetailsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
