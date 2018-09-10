import { Component, OnInit, Input, Renderer } from '@angular/core';
import { Route, ActivatedRoute, Router } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service';
declare var config: any;
import { Observable } from 'rxjs/Observable';

declare var cookie: any;
declare var Base64: any;
declare var md5: any;
declare var $: any;
declare let toastr: any;
declare let swal: any;


@Component({

    selector: 'cmdb-top-menu',
    templateUrl: './../view/cmdb-top-menu.component.html',
    styleUrls: ['./style.css']
})


export class CmdbTopMenuComponent implements OnInit {
    userImg: string;
    userName: string;
    userPassword: string;
    userTrueName: string
    userID: string


    oldpassword: string = ''
    newpassword: string = ''
    new2password: string = ''
    error: string = ''

    //收缩flag 1显示 2收缩
    flag: number = 1

    // bar收缩
    barFlag: boolean = true;

    barWidth: string = '90%'
    // 全局搜索关键字
    keywords: string = ''

    searchBoxWidth: string;

    currentSite: string = this.CmdbService.currentSite;

    constructor(private router: Router,
        private CmdbService: CmdbService,
        private route: ActivatedRoute,
        private renderer: Renderer) { }


    ngOnInit() {
        toastr.options = {
            "closeButton": true,
            "debug": true,
            "positionClass": "toast-bottom-right",
            "onclick": null,
            "showDuration": "1000",
            "hideDuration": "1000",
            "timeOut": "5000",
            "extendedTimeOut": "1000",
            "showEasing": "swing",
            "hideEasing": "linear",
            "showMethod": "fadeIn",
            "hideMethod": "fadeOut"
        }

        this.userName = this.CmdbService.getUserName()//loginname
        this.userPassword = this.CmdbService.getUserPassword()
        this.userImg = config.webServer + this.CmdbService.getUserImg()
        this.userTrueName = this.CmdbService.getUserTrueName()//username
        this.userID = this.CmdbService.getUserID()
        this.CmdbService.getSize().subscribe(size => {
            this.flag == 1 ? this.flag = 2 : this.flag = 1
        })

        this.CmdbService.getUser().subscribe(user => {
            this.userName = this.CmdbService.getUserName()
            this.userImg = config.webServer + this.CmdbService.getUserImg()
        })

        this.getSearchBoxWidth()
    }


    // 全局搜索search-bar
    slideSearch() {
        this.barWidth = this.barFlag ? '0px' : '90%';
        setTimeout(() => {
            this.barFlag = !this.barFlag
        }, 100);

    }

    getSearchBoxWidth() {
        let _this = this;
        this.searchBoxWidth = document.body.offsetWidth - 800 + "px";
        window.addEventListener("resize", function() {
            if(document.body) {
                let screenWidth = document.body.offsetWidth;
                _this.searchBoxWidth = screenWidth - 800 + "px";
                console.log(screenWidth)
            }
        })
        
    }

    // class
    chooesClass() {
        if (this.barFlag) {
            return 'global-search'
        } else {
            return 'no-search'
        }
    }

    // 全局搜索查询
    search() {
        console.log(this.keywords)
        this.router.navigate(['/main/global-search'], { queryParams: { keywords: this.keywords } })
    }
    //登出
    checkoutlog() {
        let curThis = this
        swal({
            title: '确定要退出系统吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: true,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    curThis.outlogin()
                } else {
                    return
                }
            });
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
        new cookie().deleteCookie("password", "/");
        new cookie().deleteCookie("img", "/");
        new cookie().deleteCookie("isAdmin", "/");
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

    //验证密码
    validationpassword() {
        if (this.oldpassword == '') {
            this.error = "请填写原密码";
            this.openAlert();
            document.getElementsByName("oldpassword")[0].focus();
            return false;
        } else {
            let oldpass = new md5().hex_md5(this.oldpassword);
            if (oldpass != this.userPassword) {
                this.error = "原密码不正确";
                this.openAlert();
                document.getElementsByName("oldpassword")[0].focus();
                return false;
            }
        }
        // let reg = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,10}$/
        if (this.newpassword.length < 6) {
            this.error = "新密码长度不能少于6位";
            this.openAlert();
            document.getElementsByName("newpassword")[0].focus();
            return false;
        }
        if (this.newpassword != this.new2password) {
            this.error = "两次密码不一致";
            this.openAlert();
            document.getElementsByName("new2password")[0].focus();
            return false;
        }
        return true;
    }
    //修改密码
    modifypassword() {
        if (this.validationpassword()) {
            this.closeAlert();
            let newpass = new md5().hex_md5(this.newpassword);
            let userInfo = { "loginname": this.userName, "username": this.userTrueName, "password": newpass, "id": this.userID }
            let url = "user/modifyUser.do?";
            let param = 'userInfo=' + JSON.stringify(userInfo)
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data.code == '000000') {
                    swal("密码修改成功", "请重新登录", "success");
                    $("#responsive1").modal("hide")
                    this.router.navigate(["/", "login"]);
                } else {
                    swal("密码修改失败", data.message, "error")
                }
            });
        }
    }

    changePass() {
        this.oldpassword = ''
        this.newpassword = ''
        this.new2password = ''
    }
    closeAlert() {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "none");
    }
    openAlert() {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "");
    }

    redirectAll() {
        this.router.navigate(['/main/front-page'])
    }
}