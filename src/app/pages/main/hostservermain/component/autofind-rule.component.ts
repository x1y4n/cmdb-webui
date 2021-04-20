import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
import { CmdbService } from '../../../../core/service/cmdb-service.service';

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({
  selector: 'autofind-rule',
  templateUrl: './../view/autofind-rule.component.html',
  styleUrls: []
})

export class AutoFindRuleComponent implements OnInit {
  constructor( private CmdbService: CmdbService) {}
  ngOnInit(){
    
  }
}