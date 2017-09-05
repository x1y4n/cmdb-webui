import { Component, Input,OnInit } from '@angular/core';
declare var cookie: any;
declare var Base64: any;

@Component({
    
    selector: 'zork-head',
    templateUrl:'./../view/zork-head.component.html'
})
export class ZorkHeadComponent implements OnInit {
    @Input()
    logoWidth = '235px'
    id:any
    userid:any
    ngOnInit(){
        this.userid=new Base64().decode(new cookie().getCookieValue("userID"))
    }
}