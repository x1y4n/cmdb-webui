import { Injectable } from '@angular/core';
import { Http, URLSearchParams } from '@angular/http';
import { Observable } from 'rxjs/Observable'
import '../../../rxjs/rxjs-operators';
import { CmdbService } from '../../../core/service/cmdb-service.service';
@Injectable()
export class JstreeService {
    constructor(private CmdbService: CmdbService, private http: Http) {

    }

    //组织管理树数据


}