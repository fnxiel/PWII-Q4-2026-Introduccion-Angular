import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrupoEnlaces } from './grupo-enlaces';

describe('GrupoEnlaces', () => {
  let component: GrupoEnlaces;
  let fixture: ComponentFixture<GrupoEnlaces>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrupoEnlaces],
    }).compileComponents();

    fixture = TestBed.createComponent(GrupoEnlaces);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
