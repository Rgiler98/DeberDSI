import { TestBed } from '@angular/core/testing';
import { Rescate } from './rescate';

describe('Rescate', () => {
  let service: Rescate;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Rescate);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
