import { Component, OnInit, Input, OnChanges } from '@angular/core';

@Component({
    
    selector: 'zork-logo',
    templateUrl: './../view/zork-logo.component.html'
})
export class ZorkLogoComponent implements OnInit, OnChanges {

    @Input()
    width = '90px'

    tempWidth:string

    open:boolean = true;
    
    // resizeEvent:any
    constructor() { }

    ngOnInit() { 
        this.tempWidth = this.width;
        // this.resizeEvent = document.createEvent('Event');
        // this.resizeEvent.initEvent('resize') 
    }

    // toggleLogo() {
    //     this.open = !this.open;
    //     if(this.width != this.tempWidth) {
    //         this.width = this.tempWidth;
    //     }else {
    //         this.width = '45px'
    //     }
    //     // document.dispatchEvent(this.resizeEvent);
    // }

    ngOnChanges() {
     
    }

}