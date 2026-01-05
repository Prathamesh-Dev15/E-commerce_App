import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetSingleProduct } from './get-single-product';

describe('GetSingleProduct', () => {
  let component: GetSingleProduct;
  let fixture: ComponentFixture<GetSingleProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetSingleProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetSingleProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
