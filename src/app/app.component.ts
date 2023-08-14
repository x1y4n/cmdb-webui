import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { CmdbService } from "./core/service/cmdb-service.service";

import { CompilerConfig } from "@angular/compiler";
declare var cookie: any;
declare var $: any;
declare var config: any;
declare var md5: any;
declare var Base64: any;
@Component({
  selector: "zork-app",
  templateUrl: `./app.component.html`,
  styles: [".height100{height:100%}"],
})
export class AppComponent implements OnInit {
  showLogin: boolean;
  display: string = "none";
  userName: any;
  flag: boolean;
  constructor(private router: Router, private service: CmdbService) {}

  getStyles() {
    let style = {
      display: this.display,
    };
    return style;
  }

  onLogin(show: boolean) {
    if (show) {
      this.display = "";
    } else {
      this.display = "none";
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
    if (window.location.href.indexOf("login") > 0) {
      return;
    }
    if (
      window.location.href.indexOf("?") > 0 &&
      window.location.href.indexOf("&") > 0
    ) {
      // let location: any = window.location.href.split('?')[1].split('&');
      // this.userName = location[0].split("=")[1];
      // this.flag = location[1].split("=")[1];
      let hashObj = this.getHashParameters();
      // this.userName = location[0].split("=")[1];
      // this.flag = location[1].split("=")[1];
      // if (!this.flag) {
      //     this.router.navigate(['/login'])
      // } else {
      new cookie().setCookie("hashObj", JSON.stringify(hashObj), 2 * 60, "/");
      new cookie().setCookie("hireID", hashObj["hid"], 2 * 60, "/");
      let params = {}; //页面参数参数
      let url = "user/login.do";
      //   根据flag判断跳转到哪个页面
      if (hashObj["icubeFlag"]) {
        params = {
          "username":"todotzflag",
          "password":new md5().hex_md5("xx"),
          "pwd":new Base64().encode("xx"),
          "icubeFlag":true,
          "hid":hashObj["hid"],
        }
      } else {
          params = {
            "username":"icubetzflag",
            "password":new md5().hex_md5("xx"),
            "pwd":new Base64().encode("xx"),
            "todoFlag":true,
            "hid":hashObj["hid"],
          }
      }
      this.setlogin(url, 2, params);
      // }
    } else {
      // let rem = new cookie().getCookieValue("remember");
      // if (rem == true || rem == "true") {
      let user = new cookie().getCookieValue("userName");
      let pass = new cookie().getCookieValue("loginpass");
      if (user != "" && pass != "") {
        let url = "user/login.do";
        let params = {
          "username":user, 
            "password":new md5().hex_md5(pass), 
            "pwd":pass
        }
        this.setlogin(url, 1, params);
      }
      // } else {
      //     this.router.navigate(['/login'])
      // }
    }
  }
  // 获取hash值参数
  getHashParameters() {
    let hashValue = (window.location.hash || "").split("?")[1];
    if (hashValue) {
      var arr = hashValue.split("&");
      var params = {};
      for (var i = 0; i < arr.length; i++) {
        var data = arr[i].split("=");
        if (data.length === 2) {
          params[data[0]] = data[1];
        }
      }
      return params;
    } else {
      return null;
    }
  }

  setlogin(url: any, type: any, params: any) {
    this.service.postDataByFullUrl(url,params,"application/json").subscribe((data) => {
      if (data["code"] == "000000") {
        let d = data["data"];
        new cookie().setCookie("userID", d["id"], 2 * 60, "/");
        new cookie().setCookie("userName", d["loginname"], 2 * 60, "/");
        new cookie().setCookie("password", d["password"], 2 * 60, "/");
        new cookie().setCookie("img", d["imagePath"], 2 * 60, "/");
        new cookie().setCookie("trueName", d["username"], 2 * 60, "/");
        //获取是否为管理员身份 存进cookies
        let url2 = "maintainGroup/checkAdmin.do";
        this.service.getDataByFullUrl(url2).subscribe((data) => {
          if (data.code == "000000") {
            if (data.data["isAdmin"] == 30) {
              data.data["isAdmin"] = 30;
            }
            new cookie().setCookie(
              "isAdmin",
              data.data["isAdmin"],
              2 * 60,
              "/"
            );
            //跳转 超级管理员到首页 其他人到维护 30 系统管理20 普通10 ECC15
            if (type == 1) {
              let link = window.location.href.split("#")[1];
              this.router.navigate([link], {
                queryParams: params,
              });
            } else {
              // if (data.data["isAdmin"] == '30') {
              //     let link = ['/main/resource-main'];
              //     this.router.navigate(link);
              // } else
              if (data.data["isAdmin"] == "5") {
                new cookie().deleteCookie("userID", "/");
                new cookie().deleteCookie("userName", "/");
                new cookie().deleteCookie("trueName", "/");
                new cookie().deleteCookie("sessionID", "/");
                new cookie().deleteCookie("password", "/");
                new cookie().deleteCookie("img", "/");
                new cookie().deleteCookie("isAdmin", "/");
                new cookie().deleteCookie("loginpass", "/");
                new cookie().deleteCookie("loginuser", "/");
                new cookie().deleteCookie("menu", "/");
                let link = ["/norole"];
                this.router.navigate(link);
              } else {
                let link = ["/main/resource-main"];
                if (params) {
                  link = [
                    (window.location.hash || "").split("?")[0].split("#")[1],
                  ];
                  this.router.navigate(link, {
                    queryParams: params,
                  });
                } else {
                  this.router.navigate(link);
                }
              }
            }
          }
        });
      }
    });
  }
}
