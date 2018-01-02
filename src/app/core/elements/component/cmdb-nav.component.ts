import { Component, OnInit, Input, EventEmitter, Output, Renderer, AfterViewInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
declare var config: any;
declare var cookie: any;
declare var Base64: any;
declare var md5: any;
declare var $: any;
declare let swal: any;


@Component({

    selector: 'cmdb-nav',
    templateUrl: './../view/cmdb-nav.component.html',
    styleUrls: ['./style.css']
})
export class CmdbNavComponent implements OnInit, AfterViewInit {

    userName: string;

    //页面监听
    pageHeight: number

    //密码
    oldpassword: string = "";
    newpassword: string = "";
    new2password: string = "";
    error: string;

    //nav收缩
    navShowOrNot: boolean = true

    //下部ul样式
    // ulBottom: boolean = true

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute, private renderer: Renderer) { }

    ngOnInit() {
        this.userName = this.CmdbService.getUserName()
        console.log('this.userNAm' + this.userName)

        this.pageHeight = document.documentElement.clientHeight - 45

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // console.log('ddd' + document.documentElement.clientHeight );
                this.pageHeight = document.documentElement.clientHeight - 45
                // $('#preUl').style('position', 'absolute');
                // $('#preUl').style('bottom', '24px')
                // $('#curUl').style('position', 'absolute');
                // $('#curUl').style('bottom', '24px')
                // console.log(this.pageHeight);
            });



    }

    ngAfterViewInit() {
        // $('#navToggle').click()

        // this.navToggle(false)
    }

    //nav收缩展开
    @Output()
    navTog: EventEmitter<any> = new EventEmitter<any>()

    @Input()
    url: string
    @Input()
    id: any

    @Input()
    tabs: any[] = [{
        name: '资源总览',
        // icon:'fa fa-area-chart',
        link: 'store-main'
    }, {
        name: '维护管理',
        // icon:'fa fa-area-chart',
        link: 'maintain'
    }, {
        name: '消费管理',
        // icon:'fa fa-area-chart',
        link: 'consume'
    }, {
        name: '模型管理',
        // icon:'fa fa-area-chart',
        link: 'business'
    }
    ]

    tabss: any[] = [{
        name: '关系类型管理',
        // icon:'fa fa-tv',
        link: 'rela-main'
    },
    {
        name: '图标管理',
        // icon:'fa fa-tv',
        link: 'icon-main'
    },
    {
        name: '权限管理',
        // icon:'fa fa-tv',
        link: 'authority-main'
    },
    {
        name: '帮助',
        // icon:'fa fa-tv',
        link: 'authority-main'
    }
    ]

    //nav  show or not 
    //nav收缩通知echarts resize
    navToggle(flag: boolean) {
        this.navShowOrNot = flag
        this.navTog.emit(flag)
        setTimeout(() => {

            this.CmdbService.setSize(Math.random().toString())
        }, 100)
    }

    //登出
    // checkoutlog() {
    //     if (confirm('确定要退出系统吗？')) {
    //         this.outlogin()
    //     }
    // }

    // outlogin() {
    //     let url = "user/logout.do";
    //     this.CmdbService.getData(url).subscribe((data: any) => {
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


    closeAlert() {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "none");
    }
    openAlert() {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "");
    }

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

}