import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CmdbService } from './core/service/cmdb-service.service'

import { CompilerConfig } from '@angular/compiler';
declare var cookie: any;
declare var $: any
declare var config: any;
declare var md5: any;
declare var Base64: any;
@Component({

    selector: 'zork-app',
    templateUrl: `./app.component.html`,
    styles: ['.height100{height:100%}']
})
export class AppComponent implements OnInit {
    showLogin: boolean;
    display: string = "none";
    userName: any
    flag: boolean
    constructor(private router: Router, private service: CmdbService) {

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
        // let user = new cookie().getCookieValue("userName");
         // if (user != '') {
        //     this.display = '';
        //     this.showLogin = false;
        // } else {
        //     this.display = 'none';
        //     this.showLogin = true;

        console.log(window.location.href)
        
        if( window.location.href.indexOf('?')>0){
            let location: any = window.location.href.split('?')[1].split('&');
            this.userName = location[0].split("=")[1];
            this.flag = location[1].split("=")[1];

            console.log(this.userName)
            console.log(this.flag)

            if(!this.flag){
                this.router.navigate(['/login']) 
            }else{
                this.setlogin();
            }
        }else{
            console.log("登录")
            this.router.navigate(['/login'])
        }
       

        // if (location) {  
            // this.userName = location[0].split("=")[1];
            // this.flag = location[1].split("=")[1];
            // if (!this.flag) {
            //     this.router.navigate(['/login']) 
            // } else {
            //     this.setlogin();
            // }
        // }
        // }
    }
    setlogin() {
        let url = "user/login.do";
        url += "?username=" + this.userName  + '&flag=' + this.flag
        
        this.service.getloginInfo(url).subscribe(data => {
            if (data["code"] == "000000") {
                let d = data["data"];
                new cookie().setCookie("userID", d["id"], 30, "/");
                new cookie().setCookie("userName", d["loginname"], 30, "/");
                new cookie().setCookie("password", d["password"], 30, "/");
                new cookie().setCookie("img", d["imagePath"], 30, "/");
                new cookie().setCookie("trueName", d["username"], 30, "/");
                //获取是否为管理员身份 存进cookies                
                let url = 'maintainGroup/checkAdmin.do'
                this.service.getDataByFullUrl(url).subscribe(data => {
                    if (data.code == '000000') {
                        if (data.data["isAdmin"] == 30) {
                            data.data["isAdmin"] = 30
                        }
                        new cookie().setCookie("isAdmin", data.data["isAdmin"], 30, "/");
                        //跳转 超级管理员到首页 其他人到维护 30 系统管理20 普通10
                        if (data.data["isAdmin"] == '30') {
                            let link = ['/main/front-page'];
                            this.router.navigate(link);
                        } else {
                            let link = ['/main/maintain'];
                            this.router.navigate(link);
                        }
                    }
                })


            }
        });


    }
}