import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { Observable } from "rxjs/Observable";
import { Observer } from "rxjs/Observer";
import { ConfigService } from "../config.service";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { BehaviorSubject } from "rxjs/BehaviorSubject";
import { debounceTime } from "rxjs/operators/debounceTime";
import { switchMap } from "rxjs/operators/switchMap";
import { HttpClient } from "@angular/common/http";
import { map } from "rxjs/operators/map";
declare var cookie: any;
declare var toastr: any;

@Component({
  selector: "noagent-report-edit",
  templateUrl: "./../view/noagent-report-edit.component.html",
  styleUrls: ["./noagent-report-edit.css"],
})
export class NoagentReportEditComponent implements OnInit {
  pageHeight: number;
  validateForm: FormGroup;

  passwordType: string = "password";
  eyeType: string = "anticon anticon-eye";
  osTypeOption: Array<any> = [];
  proxyOption: Array<any> = [];

  userName: any = "";
  isadmin: string = "";
  searchChange$ = new BehaviorSubject("");
  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private CmdbService: CmdbService,
    private http: HttpClient
  ) {
    this.validateForm = this.fb.group({
      localIp: ["", [Validators.required], [this.userNameAsyncValidator]],
      remotePort: ["", [Validators.required], [this.userNameAsyncValidator]],
      serverAccount: ["", [Validators.required], [this.userNameAsyncValidator]],
      serverPassword: [
        "",
        [Validators.required],
        [this.userNameAsyncValidator],
      ],
      osType: [null, [Validators.required]],
      proxyInfo: [null, [Validators.required]],
    });
  }
  ngOnInit() {
    this.userName = new cookie().getCookieValue("userName");
    this.pageHeight = document.documentElement.clientHeight - 110;

    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });

    this.getOsType();
    this.getProxy();
    if (
      this.configService.getOperationType() === 1 ||
      this.configService.getOperationType() === 2
    ) {
      this.getDetail(this.configService.getTaskId());
    }
  }
  changeEyeType() {
    if (this.passwordType == "password") {
      this.passwordType = "text";
      this.eyeType = "anticon anticon-eye-o";
    } else {
      this.passwordType = "password";
      this.eyeType = "anticon anticon-eye";
    }
  }
  /**
   * 获取可选操作类型
   */
  getOsType() {
    let url = "no_agent/osType";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.osTypeOption = data.data;
      }
    });
  }
  /**
   * 获取可选代理机信息
   */
  getProxy() {
    let url = "proxy/host/list";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.proxyOption = data.data;
      }
    });
  }

  /**
   * 查询详情
   */
  getDetail(id: number) {
    let url = `no_agent/host?id=${id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        const {
          localIp,
          osType,
          proxyInfo,
          remotePort,
          serverAccount,
          serverPassword,
        } = data.data;
        this.validateForm.patchValue({ localIp: localIp });
        this.validateForm.patchValue({ osType: osType });
        this.validateForm.patchValue({ proxyInfo: proxyInfo });
        this.validateForm.patchValue({ remotePort: remotePort });
        this.validateForm.patchValue({ serverAccount: serverAccount });
        this.validateForm.patchValue({ serverPassword: serverPassword });
      }
    });
  }
  submitForm = ($event: any, value: any) => {
    $event.preventDefault();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsDirty();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  };

  userNameAsyncValidator = (control: FormControl) =>
    Observable.create((observer: Observer<ValidationErrors>) => {
      if (!control.value) {
        observer.next({ expty: true });
      } else if (control.value.length > 64) {
        observer.next({ maxLength: true });
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  resetForm(): void {
    this.configService.setListInfo(true);
  }

  toSave(event: any) {
    this.saveData();
  }
  setPort(val: any) {
    console.log(val);
    let temp_port = this.osTypeOption.filter((temp) => {
      return temp.osType === val;
    })[0].remotePort;
    this.validateForm.patchValue({ remotePort: temp_port });
  }
  /**
   * 添加报表推送任务
   */
  saveData() {
    let url = `no_agent/host`;
    const {
      localIp,
      osType,
      proxyInfo,
      remotePort,
      serverAccount,
      serverPassword,
    } = this.validateForm.value;
    let temp_ip = this.proxyOption.filter((temp) => {
      return temp.proxyInfo === proxyInfo;
    })[0].proxyIp;
    // this.proxyOption.forEach(temp => {
    //   if(temp.proxyInfo === proxyInfo){

    //   }
    // })
    let params = {
      id:
        this.configService.getOperationType() === 0
          ? null
          : this.configService.getTaskId(),
      localIp: localIp,
      osType: osType,
      proxyInfo: proxyInfo,
      proxyIp: temp_ip,
      remotePort: remotePort,
      serverAccount: serverAccount,
      serverPassword: serverPassword,
      updator: this.userName,
      creator: this.userName,
    };

    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        this.configService.setListInfo(true);
        toastr["success"](data.message);
      } else {
        toastr["warning"](data.message);
      }
    });
  }
  /**
   * 查看状态跳转编辑状态
   */
  toEditForm() {
    this.configService.setOperationType(2);
  }
}
