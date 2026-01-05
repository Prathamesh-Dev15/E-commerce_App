import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataAcess } from './data-acess';

describe('DataAcess', () => {
  let component: DataAcess;
  let fixture: ComponentFixture<DataAcess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataAcess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataAcess);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
