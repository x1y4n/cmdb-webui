import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormArray,
  Validators,
  ValidationErrors,
} from "@angular/forms";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { ConfigService } from "../config.service";
import { Observable } from "rxjs/Observable";
import { Observer } from "rxjs/Observer";
declare var cookie: any;
declare var toastr: any;
interface ItemData {
  localIp: string;
  osType: string;
  proxyInfo: string;
  remotePort: string;
  serverAccount: string;
  serverPassword: string;
}
@Component({
  selector: "noagent-multiple-add",
  templateUrl: "./../view/noagent-multiple-add.component.html",
  styleUrls: ["./noagent-multiple-add.css"],
})
export class NoagentMultipleAddComponent implements OnInit {
  validateForm: FormGroup;
  userName: any = "";
  osTypeOption: Array<any> = [];
  proxyOption: Array<any> = [];
  listOfData: ItemData[] = [];
  passwordType: Array<string> = [];
  eyeType: Array<string> = [];
  changeEyeType(i: any) {
    if (this.passwordType[i] == "password") {
      this.passwordType[i] = "text";
      this.eyeType[i] = "anticon anticon-eye-o";
    } else {
      this.passwordType[i] = "password";
      this.eyeType[i] = "anticon anticon-eye";
    }
  }
  addRow(): void {
    this.passwordType.push("password");
    this.eyeType.push("anticon anticon-eye");
    this.aliases.push(
      this.fb.group({
        localIp: ["", [Validators.required], [this.userNameAsyncValidator]],
        remotePort: ["", [Validators.required], [this.userNameAsyncValidator]],
        serverAccount: [
          "",
          [Validators.required],
          [this.userNameAsyncValidator],
        ],
        serverPassword: [
          "",
          [Validators.required],
          [this.userNameAsyncValidator],
        ],
        osType: [null, [Validators.required]],
        proxyInfo: [null, [Validators.required]],
      })
    );
  }
  submitData() {
    for (const i in this.validateForm.controls) {
      if (this.validateForm.controls.hasOwnProperty(i)) {
        this.validateForm.controls[i].markAsDirty();
        this.validateForm.controls[i].updateValueAndValidity();
      }
    }
    if (!this.validateForm.valid) {
      toastr["warning"]("请补全信息");
    }
    if (this.validateForm.valid) {
      let params = this.validateForm.value.aliases;
      params.forEach((temp: any) => {
        temp.updator = this.userName;
        temp.creator = this.userName;
        let temp_ip = this.proxyOption.filter((item) => {
          return item.proxyInfo === temp.proxyInfo;
        })[0].proxyIp;
        temp.proxyIp = temp_ip;
      });
      this.CmdbService.postDataByFullUrl(
        "no_agent/hostList",
        params,
        "application/json"
      ).subscribe((data) => {
        if (data["code"] == "000000") {
          this.configService.setIsMultiple(false);
          toastr["success"](data.message);
        } else {
          toastr["warning"](data.message);
        }
      });
    }
  }
  setPort(val: any, i: any) {
    let temp_port = this.osTypeOption.filter((temp) => {
      return temp.osType === val;
    })[0].remotePort;
    this.aliases.controls[i].patchValue({ remotePort: temp_port });
  }
  deleteRow(index: any): void {
    this.removeFormArrayItem(index);
    this.passwordType.splice(index, 1);
    this.eyeType.splice(index, 1);
  }
  get aliases() {
    return this.validateForm.get("aliases") as FormArray;
  }
  //删除表单组
  removeFormArrayItem(index: any) {
    this.aliases.removeAt(index);
  }
  constructor(
    private fb: FormBuilder,
    private CmdbService: CmdbService,
    private configService: ConfigService
  ) {}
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
  ngOnInit(): void {
    this.userName = new cookie().getCookieValue("userName");
    this.validateForm = this.fb.group({
      aliases: this.fb.array([]),
    });
    this.getOsType();
    this.getProxy();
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

  resetForm(): void {
    this.configService.setIsMultiple(false);
  }
}
