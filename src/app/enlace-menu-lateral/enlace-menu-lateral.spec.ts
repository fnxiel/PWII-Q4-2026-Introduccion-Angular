import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnlaceMenuLateral } from './enlace-menu-lateral';

describe('EnlaceMenuLateral', () => {
  let component: EnlaceMenuLateral;
  let fixture: ComponentFixture<EnlaceMenuLateral>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnlaceMenuLateral],
    }).compileComponents();

    fixture = TestBed.createComponent(EnlaceMenuLateral);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
