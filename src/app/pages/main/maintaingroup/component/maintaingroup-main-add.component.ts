import { Component, OnInit, AfterViewInit, SimpleChanges } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs/Observable";
import { CmdbService } from "../../../../core/service/cmdb-service.service";

import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";

declare var toastr: any;
function requiredWhenDisabled(
  control: AbstractControl
): { [key: string]: any } | null {
  const isDisabled = control.disabled;
  const isEmpty = !control.value;

  return isDisabled && isEmpty ? { required: true } : null;
}
@Component({
  selector: "maintaingroup-main-add",
  templateUrl: "./../view/maintaingroup-main-add.component.html",
  styleUrls: ["./style.css"],
})
export class MaintaingroupMainAddComponent implements OnInit {
  validateForm: FormGroup;
  maintainGroupID: any;
  type: any; //0 新增 1编辑 2查看
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private CmdbService: CmdbService
  ) {}

  userName: String = this.CmdbService.getUserName();

  firstRequest: boolean = true;
  groupManage: boolean = true;
  //页面的高度自适应
  pageHeight: number;
  pageWeight: Number;

  options: any = {
    所属应用系统: {
      url: "maintainGroup/getAllAppSystemBykey.do?keyword=",
      dic: [],
      props: { value: "ID", label: "Name" },
    },
    人员: {
      url: "user/getAllUserBykey.do?keyword=",
      props: { value: "id", label: "username" },
    },
    主岗: {
      url: "user/getAllUserWithOrganization.do",
      props: { value: "id", label: "username" },
    },
    系统级别: {
      dic: [],
      url: "maintainGroup/getAppSystemLevel.do",
    },
    系统状态: {
      dic: [],
      url: "maintainGroup/getAppSystemState.do",
    },
    维护组状态: {
      dic: [],
      url: "maintainGroup/getMaintainState.do",
    },
    角色: {
      dic: [],
      url: "maintainGroup/getGroupManagerRole.do",
    },
    所属能力中心: {
      dic: [],
      url: "maintainGroup/getCompetencyCenter.do",
    },
  };
  ngOnInit() {
    // 获取维护组数据
    this.pageHeight = document.documentElement.clientHeight - 110;
    this.pageWeight = document.documentElement.clientWidth - 226;
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        this.pageWeight = document.documentElement.clientWidth - 226;
      });

    let routeParams = this.route.snapshot.params;
    this.type = routeParams.type;
    //0 新增 1编辑 2查看
    this.getOptions();
    this.validateForm = this.fb.group({
      groupName: [
        { value: null, disabled: this.type == 2 },
        [Validators.required],
      ],
      systemCode: [
        { value: null, disabled: this.type == 2 },
        [Validators.required],
      ],
      organizationName: [
        { value: null, disabled: this.type == 2 },
        [Validators.required],
      ],
      organizationID: [{ value: null, disabled: this.type == 2 }],
      maintainState: [
        { value: "使用中", disabled: this.type == 2 },
        [Validators.required],
      ],
      isDefault: [{ value: false, disabled: this.type == 2 }],
      groupManagerIDs: [
        { value: [], disabled: this.type == 2 },
        [Validators.required],
      ], //主岗
      reviewer: [{ value: null, disabled: this.type == 2 }],
      appSystem: [{ value: null, disabled: this.type == 2 }], // 前端用
      appSystemID: [{ value: null, disabled: this.type == 2 }],
      label: [{ value: null, disabled: this.type == 2 }],
      appSystemLevel: [{ value: null, disabled: this.type == 2 }],
      appSystemState: [{ value: null, disabled: this.type == 2 }],
      groupMemberIDs: [{ value: [], disabled: this.type == 2 }], // 备岗
      maintainGroupMember: [{ value: null, disabled: this.type == 2 }], // 备岗前端展示用
      groupManagerPerson: [{ value: null, disabled: this.type == 2 }], // 主岗前端展示用
      groupManagerRole: [
        { value: null, disabled: this.type == 2 },
        [Validators.required],
      ],
      isFormalEnv: [{ value: null, disabled: this.type == 2 }],
      competencyCenter: [{ value: null, disabled: this.type == 2 }],
    });
    // console.log(this.validateForm.get("isFormalEnv").status=='DISABLED');
    // this.validateForm.get("organizationName").disable();

    if (this.userName == "cmdbadmin") {
      this.validateForm.get("isDefault").disable();
    }
    this.maintainGroupID = routeParams.id;
    if (routeParams.id != -1) {
      this.getMaintainGroupById(routeParams.id);
    } else {
      this.firstRequest = false;
      this.groupManage = false;
    }
  }
  compareFn = (o1: any, o2: any) => (o1 && o2 ? o1.ID === o2.ID : o1 === o2);

  // 白名单
  isInWhitelist = false;
  // 详情
  getMaintainGroupById(id: any) {
    this.CmdbService.getDataByFullUrl(
      `maintainGroup/getMaintainGroupById.do?maintainGroupID=${id}`
    ).subscribe(({ code, data }) => {
      if (code === "000000") {
        this.isInWhitelist = data.isInWhitelist;
        // this.ModifyTime = new Date();
        this.ModifyTime = data.lastModifyTime;
        this.validateForm.patchValue({
          groupName: data.groupName,
          systemCode: data.systemCode,
          organizationName: data.organizationName,
          organizationID: data.organizationID,
          maintainState: data.maintainState,
          isDefault: data.isDefault == 0 ? false : true,
          groupManagerIDs: data.groupManagerPerson
            ? data.groupManagerPerson.map((res: { id: any }) => res.id)
            : [],
          reviewer: data.reviewUserID
            ? data.reviewUserID.split(",").map((res: string | number) => +res)
            : [],
          appSystem: !data.isInWhitelist
            ? data.appSystemID
            : data.appSystemID
            ? data.appSystemID.split(",").map((res: string | number) => +res)
            : [],
          // appSystemID: data.appSystemID,
          // label: data.label,
          appSystemLevel: data.appSystemLevel,
          appSystemState: data.appSystemState,
          groupMemberIDs: data.maintainGroupMember
            ? data.maintainGroupMember.map((res: { id: any }) => res.id)
            : [],
          maintainGroupMember: data.maintainGroupMember, // 备岗前端展示用
          groupManagerPerson: data.groupManagerPerson, // 主岗前端展示用
          groupManagerRole: data.groupManagerRole,
          isFormalEnv: data.isFormalEnv,
          competencyCenter: data.competencyCenter
            ? data.competencyCenter.split(",")
            : [],
        });

        if (
          this.validateForm.get("appSystem").value &&
          this.userName !== "cmdbadmin"
        ) {
          this.validateForm.get("appSystem").disable(); // 禁用输入框
        }
        // if (this.userName !== "cmdbadmin") {
        //   this.validateForm.get("groupManagerRole").disable();
        //   this.validateForm.get("systemCode").disable();
        //   this.validateForm.get("maintainState").disable();
        // }
      }
    });
  }
  // 自动带出维护组名称 编辑时不修改
  // setGroupName(organization: any, sys: any) {
  //   // 编辑
  //   if (this.validateForm.get("groupManagerRole").value) {
  //     this.validateForm
  //       .get("groupName")
  //       .setValue(`${organization ? organization : ""}${sys ? "-" + sys : ""}`);
  //   }
  // }
  //  根据主岗人员带出行政组
  groupManagerChange(value: any) {
    if (this.groupManage) {
      this.groupManage = false;
      return;
    }
    this.validateForm.get("organizationName").setValue(null);
    this.validateForm.get("organizationID").setValue(null);
    if (!value.length) return;
    this.CmdbService.getDataByFullUrl(
      `maintainGroup/getOrganizationByGroupManagerID.do?groupManagerID=${value[0]}`
    ).subscribe(({ code, data }) => {
      if (code === "000000" && data.length) {
        this.validateForm.get("organizationName").setValue(data[0]["Name"]);
        this.validateForm.get("organizationID").setValue(data[0]["ID"]);

        // this.setGroupName(data[0]["Name"], null);
      }
    });
  }
  clickSwitch() {
    let data = this.validateForm.get("isDefault").value;
    this.validateForm.get("isDefault").setValue(data == 0 ? 1 : 0);
  }
  // 选中系统清空
  changeAppSystem(value: any) {
    if (this.isInWhitelist) {
      this.validateForm.get("appSystem").setValidators([Validators.required]);
      this.validateForm.get("appSystem").markAsDirty();
      this.validateForm.get("appSystem").updateValueAndValidity();
      this.validateForm.get("groupManagerRole").clearValidators();
      this.validateForm.get("groupManagerRole").disable();
      this.validateForm.get("groupManagerRole").markAsDirty();
      this.validateForm.get("groupManagerRole").updateValueAndValidity();
    }
    let list = [
      "appSystemLevel",
      "appSystemState",
      // "groupManagerRole",
      "groupManagerPerson",
      "isFormalEnv",
      // "competencyCenter",
    ];
    if (!this.isInWhitelist) {
      if (value) {
        // this.validateForm.get("groupName").disable();
        list.forEach((key) => {
          this.validateForm.get(key).setValidators([Validators.required]);
          this.validateForm.get(key).markAsDirty();
          this.validateForm.get(key).updateValueAndValidity();
        });
      } else {
        // this.validateForm.get("groupName").enable();
        list.forEach((key) => {
          this.validateForm.get(key).clearValidators();
          this.validateForm.get(key).markAsPristine();
          this.validateForm.get(key).updateValueAndValidity();
        });
      }
    }

    this.getSystemInformation();
  }
  ModifyTime: any = "";
  // 选择所属应用系统带出系统信息
  getSystemInformation() {
    if (this.firstRequest) {
      this.firstRequest = false;
      return;
    }
    setTimeout(() => {
      let appSystem = this.validateForm.get("appSystem").value;
      let groupManagerRole = this.isInWhitelist
        ? "运维"
        : this.validateForm.get("groupManagerRole").value;

      if ((!appSystem || !groupManagerRole) && !this.isInWhitelist) {
        this.validateForm.patchValue({
          appSystemLevel: null,
          appSystemState: null,
          // isFormalEnv: 0,
          groupManagerPerson: [],
          maintainGroupMember: [],
          competencyCenter: null,
          organizationName: null,
          organizationID: null,
        });

        // this.setGroupName(null, null);
        return;
      }
      this.CmdbService.getDataByFullUrl(
        `maintainGroup/getArchSystemInfoByAppSystemId.do?appSystemId=${appSystem}&groupManagerRole=${groupManagerRole}`
      ).subscribe(({ code, data }) => {
        if (code === "000000") {
          this.ModifyTime = new Date();
          if (this.isInWhitelist) {
            this.validateForm.patchValue({
              appSystemLevel: data.appSystemLevel,
              appSystemState: data.appSystemState,
            });
          } else {
            this.validateForm.patchValue({
              appSystemLevel: data.appSystemLevel,
              appSystemState: data.appSystemState,
              // isFormalEnv: data.isFormalEnv,
              groupManagerPerson: data.groupManagerPerson
                ? data.groupManagerPerson
                : [],
              maintainGroupMember: data.maintainGroupMember
                ? data.maintainGroupMember
                : [],
              groupManagerIDs: data.groupManagerPerson
                ? data.groupManagerPerson.map((res: { id: any }) => res.id)
                : [],
              groupMemberIDs: data.maintainGroupMember
                ? data.maintainGroupMember.map((res: { id: any }) => res.id)
                : [],
              competencyCenter: data.competencyCenter
                ? data.competencyCenter.split(",")
                : [],
              organizationName: data.organizationName,
              organizationID: data.organizationID,
            });
          }

          // this.setGroupName(data.organizationName, appSystem.Name);
        }
      });
    }, 0);
  }
  // 获取下拉框值
  getOptions() {
    Object.keys(this.options).forEach((res) => {
      let column = this.options[res];
      if (column.url) {
        this.CmdbService.getDataByFullUrl(column.url).subscribe(
          ({ code, data }) => {
            if (code === "000000") {
              column["dic"] = data.resultSet || data;
            }
          }
        );
      }
    });
  }
  close() {
    this.router.navigate(["/main/maintaingroup-main"]);
  }
  save() {
    let params = JSON.parse(JSON.stringify(this.validateForm.value));
    let appSystem = this.validateForm.get("appSystem").value;
    let isDefault = this.validateForm.get("isDefault").value;
    // find 找到系统最新名称
    let sysColumn = this.options["所属应用系统"];
    let appSystemID = "";
    let label = "";
    if (this.isInWhitelist) {
      appSystem = appSystem;
      sysColumn.dic.forEach((res: any) => {
        if (appSystem.includes(res.ID)) {
          appSystemID = `${appSystemID ? appSystemID + "," + res.ID : res.ID}`;
          label = `${label ? label + "," + res.Name : res.Name}`;
        }
      });
    } else {
      let system = appSystem
        ? sysColumn.dic.find((res: any) => res.ID == appSystem)
        : null;
      appSystemID = system ? system.ID : null;
      label = system ? system.Name : null;
    }
    params = {
      ...params,
      appSystemID: appSystemID,
      label: label,
      groupManagerIDs: params.groupManagerIDs
        ? params.groupManagerIDs.join()
        : null,
      groupMemberIDs: params.groupMemberIDs ? params.groupMemberIDs.join() : "",
      reviewer: params.reviewer ? params.reviewer.join() : null,
      competencyCenter: params.competencyCenter
        ? params.competencyCenter.join()
        : null,
      isDefault: isDefault ? 1 : 0,
      organizationName: this.validateForm.get("organizationName").value,
      groupName: this.validateForm.get("groupName").value,
      groupManagerRole: this.validateForm.get("groupManagerRole").value,
      systemCode: this.validateForm.get("systemCode").value,
      maintainState: this.validateForm.get("maintainState").value,
    };
    delete params.appSystem;
    delete params.groupManagerPerson;
    delete params.maintainGroupMember;
    let paramsStr = "";
    Object.keys(params).forEach((res) => {
      if (!paramsStr) {
        paramsStr += `${res}=${params[res]}`;
      } else {
        paramsStr += `&${res}=${params[res]}`;
      }
    });
    let url = "maintainGroup/newAddMaintainGroup2.do";
    if (this.maintainGroupID != -1) {
      url = "maintainGroup/newModifyMaintainGroup2.do";
      paramsStr += `&maintainGroupID=${this.maintainGroupID}`;
    }

    this.CmdbService.getDataByFullUrl(`${url}?${paramsStr}`).subscribe(
      ({ code, data, message }) => {
        if (code === "000000") {
          toastr["success"](message);
          this.close();
        } else {
          toastr["error"](message);
        }
      }
    );
  }
  submitForm(): void {
    for (const i in this.validateForm.controls) {
      this.validateForm.controls[i].markAsDirty();
      this.validateForm.controls[i].updateValueAndValidity();
    }
    if (this.validateForm.valid) {
      this.save();
    }
  }
}
