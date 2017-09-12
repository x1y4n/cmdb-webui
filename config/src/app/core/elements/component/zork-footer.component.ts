import { Component } from '@angular/core';
declare var $:any

@Component({
    
    selector:'zork-footer',
    templateUrl:'./../view/zork-footer.component.html'
})
export class ZorkFooterComponent {
    toTop(){ 
        $("html,body").animate({scrollTop:0}, 500);
    }
}