import { TestBed } from '@angular/core/testing';

import { InfoMosaicoService } from './info-mosaico.service';

describe('InfoMosaicoService', () => {
  let service: InfoMosaicoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InfoMosaicoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
