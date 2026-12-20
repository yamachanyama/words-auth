import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
    beforeEach(async () => {
        TestBed.configureTestingModule({
            declarations: [AppComponent],
            imports: [CommonModule],
            providers: [
                { provide: AngularFireAuth, useValue: { user: of(null) } },
                { provide: Router, useValue: { navigate: vi.fn().mockName('navigate') } }
            ],
            schemas: [NO_ERRORS_SCHEMA]
        }).compileComponents();
    });

    it('creates the application shell', () => {
        const fixture = TestBed.createComponent(AppComponent);
        expect(fixture.componentInstance).toBeTruthy();
    });
});
