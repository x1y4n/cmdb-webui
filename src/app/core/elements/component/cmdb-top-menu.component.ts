import { Component, OnInit, Input, Renderer } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service';
declare var config: any;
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
    error: string;
    oldpassword: string = "";
    newpassword: string = "";
    new2password: string = "";

    constructor(private router: Router, private service: CmdbService, private renderer: Renderer) {
    }

    ngOnInit() {
        this.userID = new Base64().decode(new cookie().getCookieValue("userID"));
        this.userName = new Base64().decode(new cookie().getCookieValue("userName"));
        this.trueName = new Base64().decode(new cookie().getCookieValue("trueName"));
        // if (this.userID == '' || this.userName == '') {
        //     this.outlogin(this);
        // }
    }

    // checkoutlog() {
    //     if (confirm('确定要退出系统吗？')) {
    //         this.outlogin()
    //     }
    // }

    // outlogin() {
    //     let url = "user/logout.do";
    //     this.service.getData(url).subscribe((data: any) => {
    //         if (data["code"] == "000000") {
    //         } else {
    //         }
    //     });
    //     new cookie().deleteCookie("userID", "/");
    //     new cookie().deleteCookie("userName", "/");
    //     new cookie().deleteCookie("trueName", "/");
    //     new cookie().deleteCookie("sessionID", "/");
    //     this.router.navigate(["/", "login"]);
    // }
    validationpassword() {
        if (this.oldpassword == '') {
            this.error = "原密码不能为空!";
            this.openAlert();
            document.getElementsByName("oldpassword")[0].focus();
            return false;
        }
        let reg = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,10}$/
        if (this.newpassword.length < 6 || reg.test(this.newpassword) == false) {
            this.error = "新密码长度不能少于6位，为字母加数字!";
            this.openAlert();
            document.getElementsByName("newpassword")[0].focus();
            return false;
        }
        if (this.newpassword != this.new2password) {
            this.error = "确认密码不等于新密码!";
            this.openAlert();
            document.getElementsByName("new2password")[0].focus();
            return false;
        }
        return true;
    }
    modifypassword() {
        if (this.validationpassword()) {
            this.closeAlert();
            let oldpass = new md5().hex_md5(this.oldpassword);
            let newpass = new md5().hex_md5(this.newpassword);
            let new2pass = new md5().hex_md5(this.new2password);
            let url = "/user/judgePassword.do";
            url += "?username=" + this.userName + "&password=" + oldpass;
            // this.service.getloginInfo(url, true).subscribe(data => {
            //     if (data["code"] == "000000") {
            //         let url = "/user/changePassword.do";
            //         url += "?id=" + this.userID + "&oldpassword=" + oldpass + "&password=" + newpass + "&confirmpassword=" + new2pass;
            //         this.service.getloginInfo(url, true).subscribe(data => {
            //             if (data["code"] == "000000") {
            //                 //this.error = "密码修改成功!";
            //                 alert("密码修改成功")
            //                 $("#responsive").modal("hide")
            //                 this.router.navigate(["/", "login"]);
            //             } else {
            //                 this.error = "修改失败:" + data["message"];
            //             }
            //             this.openAlert();
            //         });

            //     } else {
            //         this.error = data["message"];
            //         this.openAlert();

            //     }
            // });
        }
    }

    closeAlert() {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "none");
    }
    openAlert() {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "");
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