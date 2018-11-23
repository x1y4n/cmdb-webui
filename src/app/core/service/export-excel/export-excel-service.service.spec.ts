import { TestBed, inject } from '@angular/core/testing';

import { ExportExcelServiceService } from './export-excel-service.service';

describe('ExportExcelServiceService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ExportExcelServiceService]
    });
  });

  it('should be created', inject([ExportExcelServiceService], (service: ExportExcelServiceService) => {
    expect(service).toBeTruthy();
  }));
});
