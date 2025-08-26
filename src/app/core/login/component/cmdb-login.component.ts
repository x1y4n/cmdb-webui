import {
  Component,
  OnInit,
  Renderer,
  EventEmitter,
  Input,
  Output,
} from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { CmdbService } from "../../service/cmdb-service.service";
import { webSocket } from "rxjs/observable/dom/webSocket";

declare var config: any;
declare var cookie: any;
declare var Base64: any;
declare var md5: any;
@Component({
  selector: "cmdb-login",
  templateUrl: "./../view/cmdb-login.component.html",
  host: { "(document:keyup)": "onkey($event)" }, //监听页面的keyup事件
  styles: [
    `
      .toothbg {
        width: 370px;
        height: 400px;
        background: #ffffff;
        background-image: -webkit-gradient(
            linear,
            50% 0,
            0 100%,
            from(transparent),
            color-stop(0.5, transparent),
            color-stop(0.5, #0385d8),
            to(#0385d8)
          ),
          -webkit-gradient(linear, 50% 0, 100% 100%, from(transparent), color-stop(0.5, transparent), color-stop(0.5, #0385d8), to(#0385d8));
        background-size: 30px 15px;
        background-repeat: repeat-x;
        background-position: 0 100%;
      }
      .log-input {
        display: inline-block;
        border: none;
        width: 220px;
        height: 40px;
        font-size: large;
        text-indent: 10px;
      }
      .log-input:focus {
        border: none;
      }
      .log-span {
        font-size: 21px;
        color: gray;
        font-weight: 600;
        text-indent: 16px;
        display: inline-block;
        width: 84px;
      }
      .log-border:focus {
        outline: none;
      }
    `,
  ],
})
export class CmdbLoginComponent implements OnInit {
  username: string = "";
  password: string = "";
  remember: any = false;
  ishide: string = "";
  error: string;
  data: any;
  user: any;
  checklogin: any;
  //当前url
  curUrl: string = "";

  //是否超级管理员 0不是
  isSuperAdmin: number = 0;
  //   跳转过来携带的参数
  externalParams: {
    keywords: String;
    todoFlag: Boolean;
  };
  @Output()
  login: EventEmitter<boolean> = new EventEmitter<boolean>();
  constructor(
    private service: CmdbService,
    private router: Router,
    private route: ActivatedRoute,
    private renderer: Renderer
  ) {}

  ngOnInit() {
    //显示上次的登录信息
    this.remember = false; //new cookie().getCookieValue("remember") == '' ? false : new cookie().getCookieValue("remember");
    let userID = new Base64().decode(new cookie().getCookieValue("userID"));
    this.username = new Base64().decode(
      new cookie().getCookieValue("loginuser")
    );
    this.password = new Base64().decode(
      new cookie().getCookieValue("loginpass")
    );
    new cookie().deleteCookie("menu", "/");
    this.curUrl = window.location.href;
    console.log(window.location);
    this.route.queryParams.subscribe((item: any) => {
      this.externalParams = item;
      if (item.todoFlag && userID) {
        this.toSearch();
      }
    });
  }
  toSearch() {
    this.router.navigate(["/main/global-search"], {
      queryParams: {
        keywords: this.externalParams.keywords,
        todoFlag: this.externalParams.todoFlag,
      },
    });
  }
  onkey(event: any) {
    if (event.keyCode == 13) {
      this.validationlogin();
    }
  }

  validationlogin() {

    // let link = ["/main/home"];
    // this.router.navigate(link);
    if (this.username == "") {
      this.error = "请输入用户名.";
      this.openAlert();
      document.getElementsByName("username")[0].focus();
      return false;
    }
    if (this.password == "") {
      this.error = "请输入密码.";
      this.openAlert();
      document.getElementsByName("password")[0].focus();
      return false;
    }

    if (this.username.length > 0 && this.password.length > 0) {
      this.setlogin();
    }
  }

  setlogin() {
    // if (this.remember == true || this.remember == "true") {
    new cookie().setCookie(
      "loginuser",
      new Base64().encode(this.username),
      2 * 60,
      "/"
    );
    new cookie().setCookie(
      "loginpass",
      new Base64().encode(this.password),
      2 * 60,
      "/"
    );
    new cookie().setCookie("remember", this.remember, 2 * 60, "/");
    // } else {
    //     new cookie().deleteCookie("loginuser", "/");
    //     new cookie().deleteCookie("loginpass", "/");
    //     new cookie().deleteCookie("remember", "/");
    // }
    let url = "user/login.do";
    let formData = new FormData();
    formData.append("username", this.username);
    formData.append("password", new md5().hex_md5(this.password));
    formData.append("pwd", new Base64().encode(this.password));
    let params = {
      username: this.username,
      password: new md5().hex_md5(this.password),
      pwd: new Base64().encode(this.password),
    };
    this.service
      .postDataByFullUrl(url, params, "application/json")
      .subscribe((data) => {
        if (data["code"] == "000000") {
          console.log("cmdb-login data:", data);
          this.data = data["data"];
          // new cookie().setCookie("roles", this.data["roles"], 30, "/");
          new cookie().setCookie("userID", this.data["id"], 2 * 60, "/");
          new cookie().setCookie(
            "userName",
            this.data["loginname"],
            2 * 60,
            "/"
          );
          new cookie().setCookie(
            "password",
            this.data["password"],
            2 * 60,
            "/"
          );
          new cookie().setCookie("img", this.data["imagePath"], 2 * 60, "/");
          new cookie().setCookie(
            "trueName",
            this.data["username"],
            2 * 60,
            "/"
          );
          new cookie().setCookie("hireID", this.data["hireID"], 2 * 60, "/");
          //获取是否为管理员身份 存进cookies
          let url = "maintainGroup/checkAdmin.do";
          this.service.getDataByFullUrl(url).subscribe((data) => {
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
              //跳转 超级管理员到首页 其他人到维护 30 系统管理20 普通10
              // 登录信息统计
              // if(this.webSocket){
              //     alert("已经建立连接");
              //     return;
              // }
              // var username = this.data["id"];
              // console.log('swrid',username);
              // this.webSocket = new WebSocket(this.url+username);
              // this.webSocket.onopen = function(){
              //     console.log("与后台系统建立连接---------当前连接数:");
              // }

              // this.webSocket.onclose = function(){
              //     console.log("关闭");
              //  };
              // if (data.data["isAdmin"] == '30') {
              //     let link = ['/main/resource-main'];
              //     this.router.navigate(link);
              // } else
              console.log(this.externalParams);
              this.setChat()
              if (this.externalParams.todoFlag) {
                this.toSearch();
              } else if (data.data["isAdmin"] == "5") {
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
                let link = ["/main/home"];
                this.router.navigate(link);
              }
              console.log(data);
            }
          });

          // new cookie().setCookie("sessionID", this.data["sessionID"], 30, "/");
        } else {
          this.error = data["message"] ? data["message"] : "登录错误";
          this.openAlert();
        }
      });

    //为不在内网情况也能进入主菜单页面，暂时启用
    //************************************************************************** */
    // this.user = { "userID": "userID", "userName": "userName", "trueName": "trueName" }; 33
    // console.log(this.user["userID"] + "--" + this.user["userName"] + "--" + this.user["trueName"]);

    // new cookie().setCookie("userID", new Base64().encode("" + this.user["userID"]), 30, "/");
    // new cookie().setCookie("userName", new Base64().encode(this.user["userName"]), 30, "/");
    // new cookie().setCookie("trueName", new Base64().encode(this.user["trueName"]), 30, "/");

    // //向routing 路由配置中/index传参UserID，并跳转
    // let link = ['/main', this.user["userID"]];
    // this.router.navigate(link);
    //************************************************************************** */
    //为不在内网情况也能进入主菜单页面，暂时启用
  }

  closeAlert() {
    var alertInfo = document.getElementsByClassName("alert alert-danger");
    this.renderer.setElementStyle(alertInfo[0], "display", "none");
  }
  openAlert() {
    var alertInfo = document.getElementsByClassName("alert alert-danger");
    this.renderer.setElementStyle(alertInfo[0], "display", "");
  }

  //密码长度校验
  checkPassword() {
    var password = document.getElementsByName("password");
    if (this.password.length < 6) {
      this.renderer.setElementStyle(password[0], "background-color", "#FFDAB9");
      this.error = "密码长度应大于6位";
      this.openAlert();
    } else {
      this.renderer.setElementStyle(password[0], "background-color", "");
      this.closeAlert();
    }
  }
   setChat() {
    console.log(config.difyChatbotConfig)
    if(!config.difyChatbotConfig.isShow) return
    (window as any).difyChatbotConfig = {
      dynamicScript: true,
      token: config.difyChatbotConfig.token,
      baseUrl: config.difyChatbotConfig.baseUrl,
      systemVariables: {
        user_id: this.username,
        // user_id: 'YOU CAN DEFINE USER ID HERE',
        // conversation_id: 'YOU CAN DEFINE CONVERSATION ID HERE, IT MUST BE A VALID UUID',
      },
      userVariables: {
        // avatar_url: 'YOU CAN DEFINE USER AVATAR URL HERE',
        // name: 'YOU CAN DEFINE USER NAME HERE',
      },
    }
    this.addScript()
  }
  addScript() {
    let script = document.createElement('script')
    // let scriptSrc = 'https://udify.app/embed.min.js'
    let scriptSrc = config.difyChatbotConfig.url
    // let scriptSrc = 'resource/test.js'
    console.log(this.renderer)
    script.src = scriptSrc
    script.id = config.difyChatbotConfig.token
    document.head.appendChild(script)
  }
}
