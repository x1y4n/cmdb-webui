import { Component, OnInit, Input, Renderer } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service';
declare var config: any;
import { Observable } from 'rxjs/Observable';

declare var cookie: any;
declare var Base64: any;
declare var md5: any;
declare var $: any;
declare let swal: any;
@Component({

    selector: 'cmdb-top-menu',
    templateUrl: './../view/cmdb-top-menu.component.html'
})


export class CmdbTopMenuComponent implements OnInit {
    userID: string;
    userName: string;
    trueName: string;
    tokenID: string;
    //收缩flag 1显示 2收缩
    flag: number = 1




    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute, private renderer: Renderer) { }


    ngOnInit() {
        this.userName = this.CmdbService.getUserName()
        // this.userID = new Base64().decode(new cookie().getCookieValue("userID"));
        // this.userName = new Base64().decode(new cookie().getCookieValue("userName"));
        // this.trueName = new Base64().decode(new cookie().getCookieValue("trueName"));
        // if (this.userID == '' || this.userName == '') {
        //     this.outlogin(this);
        // }
        this.CmdbService.getSize().subscribe(size => {
            this.flag == 1 ? this.flag = 2 : this.flag = 1
        })

    }
    //登出
    checkoutlog() {
        if (confirm('确定要退出系统吗？')) {
            this.outlogin()
        }
    }

    outlogin() {
        let url = "user/logout.do";
        this.CmdbService.getData(url).subscribe((data: any) => {
            if (data["code"] == "000000") {
            } else {
            }
        });
        new cookie().deleteCookie("userID", "/");
        new cookie().deleteCookie("userName", "/");
        new cookie().deleteCookie("trueName", "/");
        new cookie().deleteCookie("sessionID", "/");
        this.router.navigate(["/", "login"]);
    }



    // confirm(title: string, text: string, type: string = 'info', showCancelButton: boolean, afterConfirm?: any, params?: any, closeOnConfirm?: any, closeOnCancel?: any, confirmButtonClass: string = 'btn-danger') {
    //     swal({
    //         title: title,
    //         text: text,
    //         type: type,
    //         allowOutsideClick: false,
    //         showConfirmButton: true,
    //         showCancelButton: showCancelButton,
    //         confirmButtonClass: confirmButtonClass,
    //         cancelButtonClass: '',
    //         confirmButtonText: '确认',
    //         cancelButtonText: '取消',
    //         closeOnConfirm: closeOnConfirm,
    //         closeOnCancel: closeOnCancel
    //     }, (isConfirm: boolean) => {
    //         if (isConfirm && showCancelButton) {
    //             setTimeout(() => {
    //                 afterConfirm(params);
    //             }, 200)

    //         }
    //     })
    // }



}