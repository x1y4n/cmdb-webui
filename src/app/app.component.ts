import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
declare var cookie: any;
declare var $: any
@Component({

    selector: 'zork-app',
    templateUrl: `./app.component.html`,
    styles: ['.height100{height:100%}']
})
export class AppComponent implements OnInit {
    showLogin: boolean;
    display: string = "none";
    constructor(private router: Router) {

    }

    getStyles() {
        let style = {
            "display": this.display
        }
        return style;
    }

    onLogin(show: boolean) {
        if (show) {
            this.display = ''
        } else {
            this.display = 'none';
        }
    }

    ngOnInit() {
        let user = new cookie().getCookieValue("userName");
        if (user != '') {
            this.display = '';
            this.showLogin = false;
        } else {
            this.display = 'none';
            this.showLogin = true;
            this.router.navigate(['/login'])
            // let link = ['/main', 160];
            // this.router.navigate(link);
        }
        // $(document).on("show.bs.modal", ".modal", function () {
        //     $('.modal').attr('draggable', 'true')
        //     // $(".modal").draggable();
        //     $(".modal").css("overflow-y", "scroll");
        //     // 防止出现滚动条，出现的话，你会把滚动条一起拖着走的
        // });

    }
}