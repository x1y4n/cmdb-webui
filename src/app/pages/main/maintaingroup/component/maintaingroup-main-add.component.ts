import { Component, OnInit, AfterViewInit, SimpleChanges } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs/Observable";
import { CmdbService } from "../../../../core/service/cmdb-service.service";

import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
} from "@angular/forms";

declare var toastr: any;
@Component({
  selector: "maintaingroup-main-add",
  templateUrl: "./../view/maintaingroup-main-add.component.html",
  styleUrls: ["./style.css"],
})
export class MaintaingroupMainAddComponent implements OnInit {
  validateForm: FormGroup;
  maintainGroupID: any;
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
      url: "moduleAttributes/getAttributesReference.do?attributesID=3152",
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
    this.getOptions();
    this.validateForm = this.fb.group({
      groupName: ["", [Validators.required]],
      systemCode: ["", [Validators.required]],
      organizationName: ["", [Validators.required]],
      organizationID: [""],
      maintainState: ["", [Validators.required]],
      isDefault: [0, [Validators.required]],
      groupManagerIDs: [[], [Validators.required]], //主岗
      reviewer: [""],
      appSystem: [""], // 前端用
      appSystemID: [""],
      label: [""],
      appSystemLevel: [""],
      appSystemState: [""],
      groupMemberIDs: [[]], //备岗
      maintainGroupMember: [""], // 备岗前端展示用
      groupManagerPerson: [""], // 主岗前端展示用
      groupManagerRole: [""],
      isFormalEnv: [0],
      competencyCenter: [""],
    });
    this.route.queryParams.subscribe((item: any) => {
      this.maintainGroupID = item.maintainGroupID;
      if (item.maintainGroupID != -1) {
        this.getMaintainGroupById(item.maintainGroupID);
      } else {
        this.firstRequest = false;
        this.groupManage = false;
      }
    });
  }
  compareFn = (o1: any, o2: any) => (o1 && o2 ? o1.ID === o2.ID : o1 === o2);
  // 详情
  getMaintainGroupById(id: any) {
    this.CmdbService.getDataByFullUrl(
      `maintainGroup/getMaintainGroupById.do?maintainGroupID=${id}`
    ).subscribe(({ code, data }) => {
      if (code === "000000") {
        // this.ModifyTime = new Date();
        this.ModifyTime = data.createTime;
        this.validateForm.patchValue({
          groupName: data.groupName,
          systemCode: data.systemCode,
          organizationName: data.organizationName,
          organizationID: data.organizationID,
          maintainState: data.maintainState,
          isDefault: data.isDefault,
          groupManagerIDs: data.groupManagerPerson
            ? data.groupManagerPerson.map((res: { id: any }) => res.id)
            : [],
          reviewer: data.reviewUserID
            ? data.reviewUserID.split(",").map((res: string | number) => +res)
            : [],
          appSystem: data.appSystemID
            ? { ID: data.appSystemID, Name: data.label }
            : "",
          appSystemID: data.appSystemID,
          label: data.label,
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
        console.log(this.validateForm.value);
      }
    });
  }
  // 自动带出维护组名称 编辑时不修改
  setGroupName(organization: any, sys: any) {
    if (this.maintainGroupID == -1) {
      this.validateForm
        .get("groupName")
        .setValue(`${organization ? organization : ""}-${sys ? sys : ""}`);
    }
  }
  //  根据主岗人员带出行政组
  groupManagerChange(value: any) {
    if (this.groupManage) {
      this.groupManage = false;
      return;
    }
    this.validateForm.get("organizationName").setValue("");
    this.validateForm.get("organizationID").setValue("");
    this.setGroupName("", "");
    if (!value.length) return;
    this.CmdbService.getDataByFullUrl(
      `maintainGroup/getOrganizationByGroupManagerID.do?groupManagerID=${value[0]}`
    ).subscribe(({ code, data }) => {
      if (code === "000000" && data.length) {
        this.setGroupName(data[0]["Name"], "");
        this.validateForm.get("organizationName").setValue(data[0]["Name"]);
        this.validateForm.get("organizationID").setValue(data[0]["ID"]);
      }
    });
  }
  // 选中系统清空
  changeAppSystem(value: any) {
    console.log(value);
    let list = [
      "appSystemLevel",
      "appSystemState",
      "groupManagerRole",
      "groupManagerPerson",
      "isFormalEnv",
      "competencyCenter",
    ];
    if (value) {
      list.forEach((key) => {
        this.validateForm.get(key).setValidators(Validators.required);
        this.validateForm.get(key).markAsDirty();
        this.validateForm.get(key).updateValueAndValidity();
      });
    } else {
      list.forEach((key) => {
        this.validateForm.get(key).clearValidators();
        this.validateForm.get(key).markAsPristine();
        this.validateForm.get(key).updateValueAndValidity();
      });
    }

    // this.validateForm.get("appSystemID").setValue(value ? value.ID : null);
    // this.validateForm.get("label").setValue(value ? value.Name : null);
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
      let groupManagerRole = this.validateForm.get("groupManagerRole").value;
      if (!appSystem || !groupManagerRole) {
        this.validateForm.patchValue({
          appSystemLevel: "",
          appSystemState: "",
          // isFormalEnv: 0,
          groupManagerPerson: [],
          maintainGroupMember: [],
          competencyCenter: "",
          organizationName: "",
          organizationID: "",
        });

        this.setGroupName("", "");
        return;
      }
      this.CmdbService.getDataByFullUrl(
        `maintainGroup/getArchSystemInfoByAppSystemId.do?appSystemId=${appSystem.ID}&groupManagerRole=${groupManagerRole}`
      ).subscribe(({ code, data }) => {
        if (code === "000000") {
          this.ModifyTime = new Date();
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
          this.setGroupName(data.organizationName, appSystem.Name);
          console.log(this.validateForm);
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
    params = {
      ...params,
      appSystemID: params.appSystem ? params.appSystem.ID : "",
      label: params.appSystem ? params.appSystem.Name : "",
      groupManagerIDs: params.groupManagerIDs
        ? params.groupManagerIDs.join()
        : "",
      groupMemberIDs: params.groupMemberIDs ? params.groupMemberIDs.join() : "",
      reviewer: params.reviewer ? params.reviewer.join() : "",
      competencyCenter: params.competencyCenter
        ? params.competencyCenter.join()
        : "",
    };
    delete params.appSystem;
    delete params.groupManagerPerson;
    delete params.maintainGroupMember;
    console.log(this.validateForm.value, params);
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
    console.log(this.validateForm);
    if (this.validateForm.valid) {
      this.save();
    }
  }
}
