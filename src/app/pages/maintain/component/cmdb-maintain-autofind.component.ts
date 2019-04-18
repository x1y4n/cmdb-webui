import {
  Component,
  OnInit,
  Input,
  Injectable,
  OnChanges,
  ViewChild,
  EventEmitter,
  Output
} from "@angular/core";
import { CmdbService } from "../../../core/service/cmdb-service.service";
import { jsonParse } from "../cmdb-JSONparse.pipe";
declare let toastr: any;
declare let swal: any;
declare let $: any;

@Injectable()
@Component({
  selector: "cmdb-maintain-autofind",
  templateUrl: "../view/cmdb-maintain-autofind.component.html",
  styles: [
    `
      botton:focus {
        outline: none;
      }
      .high-search {
        background-color: white;
        border: none;
        outline: none;
      }
      .high-search .word {
        color: rgba(0, 0, 0, 0.6);
      }
      .label {
        padding: 3px 4px;
        background-color: #2d7aff;
        border-radius: 9px !important;
        color: white;
        font-size: 12px;
      }
      table tbody tr td,
      table thead tr th {
        text-align: center;
      }
      .input-control {
        padding-left: 10px;
        width: 180px;
        height: 34px;
        border-radius: 4px !important;
        border: 1px solid rgba(0, 0, 0, 0.2);
      }
      .auto-find-instance-name:hover {
        text-decoration: none;
      }
      .b-sel-opt {
        height: 43px;
        line-height: 43px;
        text-align: center;
        padding: 0 49px;
        background-color: transparent;
        float: left;
        outline: none;
        margin-top: 2px;
        cursor: pointer;
      }

      .active-sel {
        color: black;
        border: 1px solid #ccc;
        border-bottom: 1px solid #fff;
      }
    `
  ]
})
export class CmdbMaintainAutofindComponent implements OnInit, OnChanges {
  @Input() maintainGroups: any;

  detail: number;

  sign: boolean = true;
  constructor(private CmdbService: CmdbService) {}

  tableTop: Array<string> = [
    "序号",
    "模型名称",
    "实例名称",
    "所属维护组",
    "状态",
    "时间",
    "操作",
    "发现详情"
  ];

  getAutoFindList: Array<any>;

  groupList: Array<any>;

  pageLength: number = 1;

  isAutoList: boolean = true;
  totalNumber: number = 0;

  currentPage: number = 1;

  showSel: boolean = false;

  selData: object = {};

  keyWord: string = "";

  selName: Array<any> = [];

  pageSize: number = 10;

  endPage: number;

  maintainGroupID: number = -999;
  //全选按钮
  selectAll: number;
  paramId: Array<any> = [];
  findForm: any = {
    insert: "增",
    delete: "删",
    update: "改"
  };
  @ViewChild('pages') pageComponent: any

  ngOnChanges() {}

  ngOnInit() {
    this.currentPage = 1;
    this.getGroupList();
    // this.maintainGroupID = this.groupList[0].maintainGroupID;
    // if(this.isAutoList) {
    //     this.getAutoList()
    // }else {
    //     this.getFindList()
    // }
  }

  getGroupList() {
    if (this.maintainGroups) {
      this.groupList = this.maintainGroups.filter((v: any) => {
        return v.inThisGroup == true;
      });
    }
  }
  //全选和取消全选
  selectedCol(v: boolean) {
    this.selectAll = +!this.selectAll;
    if (this.selectAll == 1) {
      for (let i = 0, len = this.getAutoFindList.length; i < len; i++) {
        this.paramId.push(this.getAutoFindList[i].id);
      }
    } else {
      this.paramId = [];
    }
  }
  //选中表格某行
  selItem(id: number, sele: number) {
    if (this.paramId.indexOf(id) !== -1) {
      let n = this.paramId.indexOf(id);
      this.paramId.splice(n, 1);
    } else {
      this.paramId.push(id);
    }
  }
  revokeInstanceList(bool: boolean) {
    this.isAutoList = bool;
    this.searchData();
  }
  getData() {
    if (this.isAutoList) {
      this.getAutoList();
    } else {
      this.getFindList();
    }
  }
  searchData() {
    this.paramId = [];
    this.selectAll = 0;
    this.currentPage = 1;
    this.getData();
  }
  getAutoList() {
    let idStr;
    if (this.maintainGroupID == -999) {
      idStr = this.getIDString().toString();
    } else {
      idStr = this.maintainGroupID;
    }
    let url =
      "/autoFindConfirm/getListChecked.do?maintainGroupID=" +
      idStr +
      "&pageSize=" +
      this.pageSize +
      "&pageNum=" +
      this.currentPage +
      "&keyword=" +
      this.keyWord;
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data["code"] == "000000") {
        this.getAutoFindList = data.data.resultSet;
        this.totalNumber = data.data.resultCount;
        this.endPage = this.pageLength = data.data.pageCount;
      } else {
        toastr["error"](data["message"], "维护组管理");
      }
    });
  }
  pageChanged(event: any) {
    let curthis =this;
    let curp = curthis.currentPage;
    if (curthis.paramId.length > 0) {
      swal(
        {
          title: "翻页会清空本页勾选项",
          text: "是否确定翻页？",
          type: "warning",
          showCancelButton: true,
          confirmButtonClass: "btn-danger",
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          closeOnConfirm: true,
          closeOnCancel: true
        },
        function(isConfirm: any) {
          if (isConfirm) {
            if (event == undefined) {
              curthis.currentPage = 1;
            } else {
              curthis.currentPage = Number(event);
            }
            curthis.paramId = [];
            curthis.selectAll = 0;
            curthis.getData();
          } else {
            curthis.currentPage = curp;
            curthis.pageComponent.currPage = curp;
          }
        }
      );
    }else{
      curthis.currentPage = Number(event);
      curthis.getData();
    }

    // console.log("event:", event)
  }

  getFindList() {
    let idStr;
    if (this.maintainGroupID == -999) {
      idStr = this.getIDString().toString();
    } else {
      idStr = this.maintainGroupID;
    }
    let url =
      "autoFindConfirm/getList.do?maintainGroupID=" +
      idStr +
      "&pageSize=" +
      this.pageSize +
      "&pageNum=" +
      this.currentPage +
      "&keyword=" +
      this.keyWord;
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data["code"] == "000000") {
        this.getAutoFindList = data.data.resultSet;
        this.totalNumber = data.data.resultCount;
        this.endPage = this.pageLength = data.data.pageCount;
      } else {
        toastr["error"](data["message"], "维护组管理");
      }
    });
  }

  //高级搜索
  multiSelect() {
    this.selData = {};
    if (!this.showSel) {
      this.showSel = true;
    } else {
      this.showSel = false;
    }
  }

  getIDString() {
    let stringID = [];
    if (Array.isArray(this.groupList)) {
      stringID = this.groupList.map((v: any) => {
        return v.maintainGroupID;
      });
    }
    return stringID;
  }

  changeJson: any;

  showChange(index: number, item: any) {
    this.detail = index;
    this.changeJson = JSON.parse(item.changeJson);
  }

  bodyMask(index: number) {
    this.detail = -1;
  }

  selectedMaintainGroup(event: any) {
    this.selectAll = 0;
    this.paramId = [];
    this.currentPage = 1;
    if (event == -999) {
      this.maintainGroupID = -999;
    } else {
      this.maintainGroupID = event.maintainGroupID;
    }
    this.getData();
  }

  comfirmClo(num: number) {
    let url =
      "autoFindConfirm/confirm.do?confirm=" +
      num +
      "&id=" +
      this.paramId +
      "&description=";
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data["code"] == "000000") {
        if (num == 0) {
          swal("已拒绝", "请继续操作", "success");
        }
        if (num == 1) {
          swal("确认成功", "请继续操作", "success");
        }
        this.getFindList();
      } else {
        // toastr["error"](data['message'], "维护组管理")
      }
    });
  }
}
