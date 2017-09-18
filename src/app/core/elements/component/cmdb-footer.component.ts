import { Component } from '@angular/core';
declare var $:any

@Component({
    
    selector:'cmdb-footer',
    templateUrl:'./../view/cmdb-footer.component.html'
})
export class CmdbFooterComponent {
    toTop(){ 
        $("html,body").animate({scrollTop:0}, 500);
    }
}