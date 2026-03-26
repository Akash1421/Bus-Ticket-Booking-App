import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusWallet } from './bus-wallet';

describe('BusWallet', () => {
  let component: BusWallet;
  let fixture: ComponentFixture<BusWallet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusWallet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusWallet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
