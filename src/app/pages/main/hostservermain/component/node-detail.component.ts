import {
  Component,
  OnInit,
  EventEmitter,
  Input,
  OnChanges,
  SimpleChange,
  SimpleChanges,
  Output,
} from "@angular/core";
import { FormBuilder, FormGroup, FormControl } from "@angular/forms";
import { Observable } from "rxjs/Observable";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { couldStartTrivia } from "typescript";

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({
  selector: "node-detail",
  templateUrl: "./../view/node-detail.component.html",
  styleUrls: ["node-detail.css"],
})
export class NodeDetailComponent implements OnChanges, OnInit {
  constructor(private fb: FormBuilder, private CmdbService: CmdbService) {}

  validateForm: FormGroup;
  userName: String = this.CmdbService.getUserName();
  controlArrayEdit: any = [
    { name: "维护组名称", key: "maintainGroupID", lists: [] },
    { name: "所属应用系统", key: "label" },
    { name: "所属行政组", key: "OrganizationName" },
    { name: "管理员", key: "groupManagerID" },
    { name: "成员", key: "groupMemberIDs", lists: [], nzMode: "multiple" },
    { name: "业务简称", key: "systemCode" },
  ];
  @Input() nodeInfo: Object = {
    Label: "",
    GroupManagerID: "",
    groupMemberIDs: "",
    OrganizationName: "",
    SystemCode: "",
  };
  // 是否是四层
  @Input() isArch4Level: boolean = false;
  @Input() canOperateTopo: boolean = false;
  @Output() getTopo = new EventEmitter();
  @Output() editNode = new EventEmitter();
  @Output() getMember = new EventEmitter();
  ngOnInit() {
    this.validateForm = this.fb.group({});
    for (let i of this.controlArrayEdit) {
      this.validateForm.addControl(i.key, new FormControl());
    }
    if (this.userName !== "cmdbadmin") {
      this.validateForm.get("groupManagerID").disable();
      this.validateForm.get("systemCode").disable();
    }
    this.validateForm.get("maintainGroupID").disable();
    this.validateForm.get("label").disable();
    this.validateForm.get("OrganizationName").disable();
  }
  ngOnChanges(changes: SimpleChanges) {
    const nodeInfoChange: SimpleChange = changes["nodeInfo"];
  }

  /**
   * 编辑节点
   */
  toEditNode() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    this.editNode.emit(this.nodeInfo);
  }
  // 获取所有用户  管理员 成员
  getAllUser(keyword: String): void {
    let url = `user/getAllUser.do?keyword=${keyword}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        let listArr: Array<any> = [];
        data.data.forEach((ele: Object) => {
          listArr.push({
            label: `${ele["username"]}`,
            value: ele["id"],
          });
        });
        this.controlArrayEdit[3].listsAll = listArr;
        this.controlArrayEdit[3].lists = listArr;
        this.controlArrayEdit[4].listsAll = listArr;
        this.controlArrayEdit[4].lists = listArr;

        this.getMaintainMember(this.nodeInfo["id"]);
      }
    });
  } // 获取当前用户维护组信息
  getAllMaintainGroup(): void {
    let url = `maintainGroupMember/getMaintainGroupByUser.do`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        let listArr: Array<any> = [];
        data.data.forEach((ele: Object) => {
          listArr.push({
            label: `${ele["groupName"]}`,
            value: ele["maintainGroupID"],
          });
        });
        this.controlArrayEdit[0].listsAll = listArr;
        this.controlArrayEdit[0].lists = listArr;
      }
    });
  }
  /**
   * 获取所有行政组
   * @param keyword
   */
  queryInstance(): void {
    let url = `instance/queryInstance.do?moduleID=172&pageSize=100&pageNum=1`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        let listArr: Array<any> = [];
        data.data.resultSet.forEach((ele: Object) => {
          listArr.push({
            label: `${ele["名称"]}`,
            value: ele["ID"],
          });
        });
        this.controlArrayEdit[2].listsAll = listArr;
        this.controlArrayEdit[2].lists = listArr;
      }
    });
  }
  /**
   * 关键字查找
   * @param val 关键词
   * @param arrObj 源对象
   */
  onvalueSearch(val: string, index: Number, form: Number) {
    if (index === 0) this.userSearch(val, this.controlArrayEdit[0]);
    if (index === 3) this.userSearch(val, this.controlArrayEdit[3]);
  }
  userSearch(keyword: string, arrObj: Object) {
    arrObj["lists"] = arrObj["listsAll"].filter((list: Object, i: number) => {
      return (
        list["label"] &&
        list["label"]
          .toLocaleLowerCase()
          .indexOf(keyword.toLocaleLowerCase()) !== -1
      );
    });
  }
  // 获取某个维护组详细信息
  getMaintainMember(id: Number): void {
    let url = `maintainGroupMember/getMaintainMember.do?maintainGroupID=${id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        let arr: Array<any> = data.data.maintainGroupMemberID
          ? data.data.maintainGroupMemberID.split(",")
          : [];
        let ids: Array<any> = [];
        arr.forEach((ele) => {
          ids.push(+ele);
        });
        this.validateForm.patchValue({
          maintainGroupID: this.nodeInfo["id"],
          label: data.data.Label,
          groupManagerID: data.data.GroupManagerID,
          OrganizationName: data.data.OrganizationName,
          systemCode: data.data.SystemCode,
          groupMemberIDs: ids,
        });
        this.isShowEditSystemNode = true;
      } else {
        toastr["warning"](data.message);
      }
    });
  }
  /**
   * 编辑系统topo
   */
  isShowEditSystemNode = false;
  showEditSystemNode() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    this.getAllUser("");
    this.getAllMaintainGroup();
    this.queryInstance();
  }
  handleCancel() {
    this.resetValidateForm();
    this.isShowEditSystemNode = false;
  }
  handleOk() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    this.saveValidateForm();
  }
  resetValidateForm(): void {
    this.validateForm.reset();
  }
  saveValidateForm(): void {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    // 修改维护组名称的时候 获取当前维护组详情 （所属应用系统id，名称  管理员id 名称）
    let url = `maintainGroup/newModifyMaintainGroup.do`;
    const { maintainGroupID, groupManagerID, groupMemberIDs, systemCode } =
      this.validateForm.value;
    if (!maintainGroupID) return toastr["warning"]("请选择维护组");
    let groupMember = groupMemberIDs && groupMemberIDs.join(",");
    let params = `maintainGroupID=${maintainGroupID}&groupManagerID=${groupManagerID}&groupMemberIDs=${groupMember}&systemCode=${systemCode}`;
    this.CmdbService.getDataByFullUrl(`${url}?${params}`).subscribe((data) => {
      if (data.code == "000000") {
        toastr["success"]("修改维护组成功", "提示：");
        this.resetValidateForm();

        this.getMember.emit(this.nodeInfo);
        this.isShowEditSystemNode = false;
      } else {
        toastr["warning"](data.message);
      }
    });
  }
  /**
   * 删除节点
   */
  deleteNode() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    console.log(this.nodeInfo);
    let url =
      this.nodeInfo["objType"] === "cluster"
        ? `businessTopo/deleteCluster.do?id=${this.nodeInfo["id"]}&bizId=${this.nodeInfo["bizId"]}`
        : `businessTopo/deleteComponent.do?id=${this.nodeInfo["id"]}&clusterId=${this.nodeInfo["clusterId"]}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.getTopo.emit(true);
      } else {
        toastr["error"](data.message);
      }
    });
  }
  checkTopoOperationPermission() {
    if (this.canOperateTopo) {
      return true;
    }
    toastr["warning"]("自定义授权人员仅允许查看资源，不能执行拓扑操作");
    return false;
  }
}
