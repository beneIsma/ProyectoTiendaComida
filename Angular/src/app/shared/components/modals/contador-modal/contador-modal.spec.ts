import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContadorModal } from './contador-modal';

describe('ContadorModal', () => {
  let component: ContadorModal;
  let fixture: ComponentFixture<ContadorModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContadorModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContadorModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
