import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavegacionVertical } from './navegacion-vertical';

describe('NavegacionVertical', () => {
  let component: NavegacionVertical;
  let fixture: ComponentFixture<NavegacionVertical>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavegacionVertical],
    }).compileComponents();

    fixture = TestBed.createComponent(NavegacionVertical);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
