import { Component, OnInit, ViewChild, ElementRef } from "@angular/core";
import { Observable } from "rxjs";
import { registerLocaleData } from "@angular/common";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import zh from "@angular/common/locales/zh";
import { NzTreeNode, NzModalService } from "ng-zorro-antd";
registerLocaleData(zh);
declare var toastr: any;
declare let swal: any;
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
@Component({
  selector: "atom",
  templateUrl: "./../view/atom.component.html",
  styleUrls: ["./style.css"],
})
export class AtomComponent implements OnInit {
  constructor(
    private elementRef: ElementRef,
    private fb: FormBuilder,
    private CmdbService: CmdbService,
    private modalService: NzModalService
  ) {}
  // 模板范围选择
  moduleSelectModal: Object = {
    visible: false,
    templateId: null,
    nodes: [],
    checkarr: [], // 选中的数据的
    expandKeys: [],
    checkedKeys: [],
    selectedKeys: [],
    isSpinning: false,
  };
  // 新增和编辑的drawer
  drawer: Object = {
    visible: false,
    title: "编辑",
    id: null,
    dom: document.getElementById("#atom-component-main"),
  };
  validateForm: FormGroup;
  // 新增和编辑的基础信息
  formdata: Array<any> = [
    {
      key: "name",
      label: "模板名称",
      value: "",
      type: "input",
      placeholder: "名称",
    },
    {
      key: "catalogId",
      label: "模板分类",
      value: null,
      type: "select",
      options: [
        {
          label: "a",
          value: 1,
        },
        {
          label: "b",
          value: 2,
        },
      ],
      placeholder: "请选择",
    },
    // {
    //   key: "prefixName",
    //   label: "业务属性标签",
    //   value: "",
    //   type: "input",
    //   placeholder: "请输入业务属性标签",
    // },
    {
      key: "remark",
      label: "备注",
      value: "",
      type: "input",
      placeholder: "请输入备注",
    },
  ];
  // 新增和编辑的特征信息
  tztabledata: Array<any> = [
    {
      characteristicKey: "进程名称",
      characteristicValue: null, // 特征值
      comparator: "包含", //比较器
    },
  ];
  // 新增和编辑的特征信息的select
  txoptions: Array<any> = [
    {
      label: "进程参数",
      value: "进程参数",
    },
    {
      label: "端口",
      value: "端口",
    },
    {
      label: "安装路径",
      value: "安装路径",
    },
    {
      label: "可执行程序名称",
      value: "可执行程序名称",
    },
  ];
  // 搜索关键词
  keyword: string = "";
  // 展示的几个原子组件
  atomData: Array<any> = [];
  atomDataCopy: Array<any> = [];
  //页面的高度自适应
  pageHeight: number;
  pageWeight: number;
  userName: string;
  ngOnInit() {
    this.userName = this.CmdbService.getUserName();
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

    this.validateForm = this.fb.group({
      name: [null, [Validators.required]],
      catalogId: [null, [Validators.required]],
      prefixName: [null],
      remark: [null],
    });
    // for (let i of this.formdata) {
    //   this.validateForm.addControl(i.key, new FormControl());
    // }
    this.getList();
    this.getMaintainGroupByUser();
  }
  // 搜索框失去焦点
  searchInput() {
    this.atomData = [...JSON.parse(JSON.stringify(this.atomDataCopy))];
    var brr: Array<any> = [];
    var keyword = this.keyword;
    if (this.keyword.trim() != "") {
      this.atomData.map((item: Object) => {
        let tempItem = item;
        if (
          item["processTemplateList"] &&
          item["processTemplateList"].length > 0
        ) {
          let tempProcessList = item["processTemplateList"].filter(
            (obj: Object) => {
              return (
                obj["name"]
                  .toLowerCase()
                  .indexOf(keyword.trim().toLowerCase()) > -1
              );
            }
          );
          tempItem["processTemplateList"] = tempProcessList;
          brr.push(tempItem);
        }
      });
      let crr: Set<any> = new Set(brr);
      this.atomData = [...Array.from(crr)];
    } else {
      this.atomData = [...JSON.parse(JSON.stringify(this.atomDataCopy))];
    }
  }
  // 清空搜索关键字
  clearKeyword() {
    this.keyword = "";
    this.atomData = [...JSON.parse(JSON.stringify(this.atomDataCopy))];
  }
  // 分类和模板 鼠标移入、移出
  objBoxmouseover(e: Object) {
    e["editbtn"] = true;
  }
  objBoxmouseleave(e: Object) {
    e["editbtn"] = false;
  }
  // 分类点击
  // 当前点击哪个模块
  currentModuleName: number = null;
  objClick(e: Object, index: number) {
    this.currentModuleName = index;
  }
  spinLoading: Boolean = true;
  // 查询分类
  getList() {
    let url = "processTemplateCatalog/getList.do";
    let params = {};
    this.spinLoading = true;
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        data["data"].length > 0 &&
          data["data"].map((item: Object) => {
            item["namecopy"] = item["name"];
          });
        this.atomData = [...data.data];
        this.atomDataCopy = [...data.data];
        this.spinLoading = false;
        // swal("删除成功", "", "success");
        // toastr["success"](data.message || '删除成功');
      } else {
        toastr["error"](data.message || "查询失败");
        this.spinLoading = false;
        // swal("删除失败", data.message, "error");
      }
    });
  }
  // 删除分类
  delAtom(e: Object) {
    // swal("删除成功", "", "success");
    // toastr["warning"]('删除成功');
    if (e["isBuiltIn"] == 1) {
      toastr["warning"]("内置的不允许删除");
      return;
    }
    swal(
      {
        title: "删除分类",
        text: `你确定要删除${e["name"]}分类！`,
        type: "warning",
        showCancelButton: true,
        confirmButtonClass: "btn-danger",
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        closeOnConfirm: false,
        closeOnCancel: true,
      },
      (isConfirm: any) => {
        if (isConfirm) {
          let url = "processTemplateCatalog/delete.do";
          let params = {
            id: e["id"],
          };
          this.CmdbService.postDataByFullUrl(
            url,
            params,
            "application/json"
          ).subscribe((data) => {
            if (data["code"] == "000000") {
              this.getList();
              swal("删除成功", "", "success");
              // toastr["success"](data.message || '删除成功');
            } else {
              // toastr["error"](data.message || '删除失败');
              swal("删除失败", data.message, "error");
            }
          });
        } else {
          return;
        }
      }
    );
  }
  // 新增的名称
  addCatlogbtn: Boolean = false;
  addTemplateName: string = "";
  // 新增分类确定 按钮
  addTemplateOk() {
    let url = "processTemplateCatalog/add.do";
    let params = {
      name: this.addTemplateName,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        toastr["success"](data.message || "新增成功");
        this.addTemplateName = "";
        this.addCatlogbtn = false;
        this.getList();
      } else {
        toastr["error"](data.message || "新增失败");
      }
    });
  }
  editInputTemplate(e: Object, index: number) {
    // 内置的不允许编辑
    if (e["isBuiltIn"] == 1) return;
    this.currentModuleName = index;
    setTimeout(() => {
      this.elementRef.nativeElement.querySelector(".inputTemplate").focus();
    }, 100);
  }
  // 更新分类
  updateTemplateOk(e: Object) {
    this.time && clearTimeout(this.time);
    let url = "processTemplateCatalog/update.do";
    let params = e;
    if (e["name"].trim() == e["namecopy"].trim()) {
      toastr["warning"]("你还没有输入新的名称");
      return;
    }
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        toastr["success"](data.message || "更新成功");
        e["namecopy"] = e["name"];
        this.currentModuleName = null;
      } else {
        toastr["error"](data.message || "更新失败");
      }
    });
  }
  // 取消更新
  cancelUpdateTemplateOk(e: Object) {
    e["name"] = e["namecopy"];
    this.currentModuleName = null;
  }
  time: any = null;
  // 失去焦点
  blurInputTemplate(e: Object) {
    this.time && clearTimeout(this.time);
    this.time = setTimeout(() => {
      this.cancelUpdateTemplateOk(e);
    }, 150);
  }
  /**
   * 获取模板应用范围 业务下拉数据
   */
  maintainGroupId: number = 0;
  maintaingrouplist: Array<any> = [];
  maintaingroupobject: Object = {};
  getMaintainGroupByUser() {
    let url = "maintainGroupMember/getMaintainGroupByUser.do";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        if (!data.data || data.data.length === 0) {
          let userName = this.CmdbService.getUserName();
          toastr["warning"](
            `${userName}名下在CMDB中未找到任何维护组，如需维护主机服务器信息，请联系CMDB管理员创建维护组`
          );
          return;
        }
        let arr: Array<any> = [];
        data.data.map((obj: Object) => {
          this.maintaingroupobject[obj["maintainGroupID"]] = obj["groupName"];
          arr.push({
            label: obj["groupName"],
            value: obj["maintainGroupID"],
          });
        });
        this.maintaingrouplist = [...arr];
        this.maintainGroupId = arr[0]["value"];
        // this.getBusinessTopoBySystemID()
      }
    });
  }
  /**
   * 获取当前系统的拓扑树结构
   */
  getBusinessTopoBySystemID() {
    console.log(2);
    // this.treeLoading = true;
    this.moduleSelectModal["nodes"] = [];
    this.moduleSelectModal["isSpinning"] = true;
    return new Promise((resolve) => {
      let url = `businessTopo/getBusinessTopoBySystemID.do?bizId=${this.maintainGroupId}&moduleId=83`;
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        this.moduleSelectModal["isSpinning"] = false;
        if (data.code == "000000") {
          this.dealTeeList(data.data);
        } else {
          toastr["error"](data.message || "数据获取失败");
        }
        resolve(true);
      });
    });
  }
  /**
   * 处理树状节点相关数据
   */
  dealTeeList(data: Array<any>) {
    if (data.length == 0) {
      this.moduleSelectModal["nodes"] = [];
      return;
    }
    data.map((item: Object) => {
      let obj: any = {};
      obj["title"] = item["name"];
      obj["key"] = item["id"];
      obj["id"] = item["id"];
      obj["children"] = [];
      obj["isLeaf"] =
        item["componentAndCountHostList"].length == 0 ||
        !item["componentAndCountHostList"]
          ? true
          : false;
      item["componentAndCountHostList"].map((comobj: Object) => {
        let obj2: Object = {};
        obj2["title"] = comobj["name"];
        obj2["key"] = comobj["id"];
        obj2["id"] = comobj["id"];
        obj2["isLeaf"] = true;
        obj["children"].push(obj2);
      });
      this.moduleSelectModal["nodes"] = [
        ...this.moduleSelectModal["nodes"],
        new NzTreeNode(obj),
      ];
    });
  }
  async maintainGroupChange(ngModel: any) {
    // 切换业务，清空勾选的
    this.moduleSelectModal["checkarr"] = [];
    this.moduleSelectModal["checkedKeys"] = [];
    this.moduleSelectModal["expandKeys"] = [];
    await this.getBusinessTopoBySystemID();
    this.getRelation(
      this.moduleSelectModal["templateId"],
      (data: Array<any>) => {
        if (data.length <= 0) {
          return;
        }
        let indexData: Array<any> = [];
        data.map((obj: Object) => {
          indexData.push(obj["componentId"]);
        });
        this.moduleSelectModal["checkedKeys"] = [...indexData];
        let expadnedData: Array<any> = [];
        this.moduleSelectModal["nodes"].map((item: Object) => {
          if (item["children"] && item["children"].length > 0) {
            item["children"].map((obj: Object) => {
              if (indexData.indexOf(obj["key"]) > -1) {
                expadnedData.push(item["key"]);
                this.moduleSelectModal["checkarr"].push(obj);
              }
            });
          }
        });
        this.moduleSelectModal["expandKeys"] = [...expadnedData];
        this.moduleSelectModal["nodes"] = [...this.moduleSelectModal["nodes"]];
      }
    );
  }
  // 点击模板范围选择
  async selectModule(e: Object) {
    this.moduleSelectModal["checkarr"] = [];
    this.moduleSelectModal["checkedKeys"] = [];
    this.moduleSelectModal["expandKeys"] = [];
    this.moduleSelectModal["nodes"] = [];
    this.moduleSelectModal["templateId"] = e["id"];
    this.moduleSelectModal["visible"] = true;
    this.maintainGroupId = this.maintaingrouplist[0]["value"];
    console.log(1);
    await this.getBusinessTopoBySystemID();
    console.log(3);
    this.getRelation(e["id"], (data: Array<any>) => {
      if (data.length <= 0) {
        return;
      }
      let indexData: Array<any> = [];
      data.map((obj: Object) => {
        indexData.push(obj["componentId"]);
      });
      this.moduleSelectModal["checkedKeys"] = [...indexData];
      let expadnedData: Array<any> = [];
      this.moduleSelectModal["nodes"].map((item: Object) => {
        if (item["children"] && item["children"].length > 0) {
          item["children"].map((obj: Object) => {
            if (indexData.indexOf(obj["key"]) > -1) {
              expadnedData.push(item["key"]);
              this.moduleSelectModal["checkarr"].push(obj);
            }
          });
        }
      });
      this.moduleSelectModal["expandKeys"] = [...expadnedData];
      this.moduleSelectModal["nodes"] = [...this.moduleSelectModal["nodes"]];
    });
    // let obj = {
    //   title: '0-1',
    //   key: UUID.UUID(),
    //   id: 2,
    //   children: [
    //     { title: '0-1-0-0', key: '0-1-0-0', isLeaf: true },
    //     { title: '0-1-0-1', key: '0-1-0-1', isLeaf: true },
    //     { title: '0-1-0-2', key: '0-1-0-2', isLeaf: true },
    //   ],
    // }
    // let obj2 = {
    //   title: '0-0',
    //   key: UUID.UUID(),
    //   id: 3,
    //   expanded: true,
    //   children: [
    //     {
    //       title: '0-0-1',
    //       key: '0-0-1',
    //       isLeaf: true
    //     },
    //     {
    //       title: '0-0-2',
    //       key: '0-0-2',
    //       checked: false,
    //       isLeaf: true
    //     },
    //   ],
    // }
    // this.moduleSelectModal['nodes'] = [
    //   new NzTreeNode(obj),
    //   new NzTreeNode(obj2)
    // ]
  }
  // 模板范围树形数据选中
  handleCheckBoxChange(e: Object) {
    this.moduleSelectModal["checkarr"] = [];
    e["checkedKeys"] &&
      e["checkedKeys"].length > 0 &&
      e["checkedKeys"].map((item: Object) => {
        if (item["children"] && item["children"].length > 0) {
          this.moduleSelectModal["checkarr"] = this.moduleSelectModal[
            "checkarr"
          ].concat(item["children"]);
        } else {
          this.moduleSelectModal["checkarr"].push(item);
        }
      });
    // 数据展示的状态
    this.moduleSelectModal["nodes"].map((item: Object) => {
      if (item["children"] && item["children"].length > 0) {
        let itemChildCheck: Array<any> = [];
        item["children"].map((obj: Object) => {
          if (obj["key"] == e["key"]) {
            obj["isChecked"] = false;
          }
          itemChildCheck.push(obj["isChecked"]);
        });
        // 是否全部取消
        if (itemChildCheck.indexOf(true) < 0) {
          // 全部取消
          item["isChecked"] = false;
          item["isHalfChecked"] = false;
        } else {
          // 是否全部选中
          if (itemChildCheck.indexOf(false) > -1) {
            // 部分选中
            item["isChecked"] = false;
            item["isHalfChecked"] = true;
          } else {
            item["isChecked"] = true;
          }
        }
      }
      if (item["key"] == e["key"]) {
        item["isChecked"] = false;
      }
    });
  }
  // 模范范围树 删除
  handleSelectModuleDel(e: Object) {
    // 选中的数据
    let num = -1;
    this.moduleSelectModal["checkarr"].map((obj: Object, index: number) => {
      if (obj["key"] == e["key"]) {
        num = index;
        return;
      }
    });
    this.moduleSelectModal["checkarr"].splice(num, 1);
    // 数据展示的状态
    this.moduleSelectModal["nodes"].map((item: Object) => {
      if (item["children"] && item["children"].length > 0) {
        let itemChildCheck: Array<any> = [];
        item["children"].map((obj: Object) => {
          if (obj["key"] == e["key"]) {
            obj["isChecked"] = false;
          }
          itemChildCheck.push(obj["isChecked"]);
        });
        // 是否全部取消
        if (itemChildCheck.indexOf(true) < 0) {
          // 全部取消
          item["isChecked"] = false;
          item["isHalfChecked"] = false;
        } else {
          // 是否全部选中
          if (itemChildCheck.indexOf(false) > -1) {
            // 部分选中
            item["isChecked"] = false;
            item["isHalfChecked"] = true;
          } else {
            item["isChecked"] = true;
            item["isHalfChecked"] = true;
          }
        }
      }
      if (item["key"] == e["key"]) {
        item["isChecked"] = false;
      }
    });
  }
  // 获取模板在指定业务下的作用范围
  getRelation(id: string, callback: Function) {
    let url = "processTemplate/getRelation.do";
    let params = {
      templateId: id,
      maintainGroupId: this.maintainGroupId,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        callback && callback(data.data);
      } else {
        toastr["error"](data.message || "获取模板作用范围信息失败");
      }
    });
  }
  // 保存按钮的状态
  moduleisOkLoading: Boolean = false;
  // 模板应用范围确定
  handleModuleOk() {
    let params: Object = {
      templateId: this.moduleSelectModal["templateId"],
      maintainGroupId: this.maintainGroupId,
      componentIds: [],
    };

    this.moduleSelectModal["checkarr"].map((obj: Object) => {
      params["componentIds"].push(obj["origin"]["id"]);
    });
    let url = "processTemplate/relation.do";
    this.moduleisOkLoading = true;
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      this.moduleisOkLoading = false;
      if (data["code"] == "000000") {
        this.moduleSelectModal["visible"] = false;
        toastr["success"](data.message || "更新模板作用范围成功");
      } else {
        toastr["error"](data.message || "更新模板作用范围失败");
      }
    });
  }
  // 重置基础信息表单和特征信息table
  resetFormTable() {
    this.formdata.map((item: Object) => {
      item["value"] = null;
      item["options"] && (item["options"] = []);
    });
    this.validateForm.reset();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsPristine();
      this.validateForm.controls[key].updateValueAndValidity();
    }
    this.drawer["id"] = null;
    this.tztabledata = [
      {
        characteristicKey: "进程名称",
        characteristicValue: null, // 特征值
        comparator: "and", //比较器
      },
    ];
  }
  // 新增模板
  addAtom(e: Object) {
    this.resetFormTable();
    setTimeout(() => {
      this.drawer["visible"] = true;
      this.drawer["title"] = "新增";
      this.formdata[1]["value"] = e["id"];
      this.formdata[1]["options"] = [
        {
          label: e["name"],
          value: e["id"],
        },
      ];
    }, 0);
  }
  // 获取特征信息
  getTzDetailInfo(id: string, callback: Function) {
    let url = "processTemplate/detail.do";
    let params = {
      id: id,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        callback && callback(data.data);
      } else {
        toastr["error"](data.message || "获取特征信息失败");
      }
    });
  }
  // 编辑模板
  editModule(e: Object, parent: Object) {
    this.resetFormTable();
    setTimeout(() => {
      this.formdata.map((obj: Object) => {
        if (e[obj["key"]]) {
          obj["value"] = e[obj["key"]];
        }
      });
      this.formdata[1]["options"] = [
        {
          label: parent["name"],
          value: parent["id"],
        },
      ];
      // 获取特征信息
      this.getTzDetailInfo(e["id"], (data: Object) => {
        this.tztabledata = data["characteristicList"];
        this.drawer["visible"] = true;
        this.drawer["id"] = e["id"];
        this.drawer["title"] = "编辑";
      });
    }, 0);
  }
  // 删除模板
  deleteModule(e: Object) {
    if (e["isBuiltIn"] == 1) {
      toastr["warning"]("内置模板的不允许删除");
      return;
    }
    // this.modalService.warning({
    //   nzTitle: '删除模板',
    //   nzContent: `你确定要删${e['name']}除模板`,
    //   nzOnOk: () => console.log('Info OK')
    // });
    // this.modalService.confirm({
    //   nzTitle: '<i>Do you Want to delete these items?</i>',
    //   nzContent: '<b>Some descriptions</b>',
    //   nzOnOk: () => console.log('OK')
    // });
    swal(
      {
        title: "删除模板\n请注意该操作将删除绑定的发现规则！",
        type: "warning",
        showCancelButton: true,
        confirmButtonClass: "btn-danger",
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        closeOnConfirm: false,
        closeOnCancel: true,
      },
      (isConfirm: any) => {
        if (isConfirm) {
          let url = "processTemplate/delete.do";
          let params = {
            id: e["id"],
          };
          this.CmdbService.postDataByFullUrl(
            url,
            params,
            "application/json"
          ).subscribe((data: Object) => {
            if (data["code"] == "000000") {
              this.getList();
              swal("删除成功", "", "success");
            } else {
              swal("删除失败", data["message"], "error");
            }
          });
        } else {
          return;
        }
      }
    );
  }
  // 保存按钮的状态
  isOkLoading: Boolean = false;
  // 保存
  handleOk(value: any) {
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsDirty();
      this.validateForm.controls[key].updateValueAndValidity();
    }
    if (!this.validateForm.valid) {
      toastr["warning"]("请补全信息");
    } else {
      // 处理数据
      this.tztabledata.map((item: Object) => {});
      let validDataBtn = true;
      for (let i = 0; i < this.tztabledata.length; i++) {
        if (
          this.tztabledata[i]["characteristicKey"] &&
          this.tztabledata[i]["characteristicValue"] &&
          this.tztabledata[i]["characteristicValue"].trim() != ""
        ) {
        } else {
          validDataBtn = false;
          toastr["warning"](`特征信息的第${i + 1}条需要补全信息`);
          break;
        }
      }
      if (validDataBtn) {
        let params = {
          ...this.validateForm.value,
        };
        params["characteristicList"] = this.tztabledata;
        var url = "processTemplate/add.do";
        if (this.drawer["title"] == "编辑") {
          params["id"] = this.drawer["id"];
          url = "processTemplate/update.do";
        }
        this.isOkLoading = true;
        this.CmdbService.postDataByFullUrl(
          url,
          params,
          "application/json"
        ).subscribe((data) => {
          this.isOkLoading = false;
          if (data["code"] == "000000") {
            toastr["success"](data.message || "新增成功");
            this.drawer["visible"] = false;
            this.getList();
          } else {
            toastr["error"](data.message || "新增失败");
          }
        });
      }
    }
  }
  // 特征信息新增
  tzadd(i: number, e: Object) {
    var arr = JSON.parse(JSON.stringify(this.tztabledata));
    arr.splice(i + 1, 0, {
      characteristicKey: null,
      characteristicValue: null, // 特征值
      comparator: "包含", //比较器
    });
    this.tztabledata = [...arr];
  }
  // 特征信息删除
  tzdel(i: number, e: Object) {
    this.tztabledata = this.tztabledata.filter((d, n) => n != i);
  }
}
