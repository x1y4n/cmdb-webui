import { Component, OnInit, EventEmitter, Input, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    
    selector: 'zork-crumb',
    templateUrl: './../view/zork-crumb.component.html'
})
export class ZorkCrumbComponent implements OnInit {

    @Output()
    homeClicked: EventEmitter<any>
    
    @Input()
    title:string

    constructor(private activatedRoute: ActivatedRoute) {
        
    }

    ngOnInit() {
        
    }

    homeClick() {
        this.homeClicked.emit();
    }
}