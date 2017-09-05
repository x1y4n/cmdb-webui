import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';

declare var $: any;
@Component({
    
    selector: 'module-main',
    templateUrl: './../view/module-main.component.html'
})
export class ModuleMainComponent implements OnInit, AfterViewInit {
    number: number
    title: string
    AppSystemName:string
    constructor(private activatedRoute: ActivatedRoute) { }

    ngOnInit() {
    }

    ngAfterViewInit() {
        
    }

    getRoutes() {

    }

    homeClick() {

    }
    
    getStyles(){
        let styles:any = {
            'min-height':window.innerHeight - 119 + 'px'
        }
        return styles;
    }
}