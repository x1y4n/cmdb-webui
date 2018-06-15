import { Component, OnInit, Input, Injectable, OnChanges, EventEmitter, Output } from '@angular/core';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { jsonParse } from "../cmdb-JSONparse.pipe"
declare let toastr: any;
declare let swal: any;
declare let $: any;

@Injectable()
@Component({
    selector: "cmdb-maintain-autofind",
    templateUrl: '../view/cmdb-maintain-autofind.component.html',
    styles: [`
        botton:focus{
            outline:none;
        }
        .high-search{
            background-color:white;
            border:none;
            outline:none;
        }
        .high-search .word{
            color: rgba(0,0,0,0.60);
        }
        .label{
            padding:3px 4px;
            background-color:#2D7AFF;
            border-radius:9px!important;
            color:white;
            font-size:12px;
        }
        table tbody tr td, table thead tr th{
            text-align:center;
        }
        .input-control{
            padding-left:10px;
            width:180px;
            height:32px;
            border-radius:4px!important;
            border:1px solid rgba(0,0,0,.2);
        }
        .auto-find-instance-name:hover{
            text-decoration: none;
        }
    `]
})

export class CmdbMaintainAutofindComponent  implements OnInit, OnChanges {

    @Input() maintainGroups: any;

    detail: number;

    sign: boolean = true;
    constructor(private CmdbService: CmdbService) {}

    tableTop: Array<string> = ['序号', '模型名称', '实例名称', '所属维护组', '状态', '时间', '操作', '发现详情']

    getAutoFindList: Array<any>;

    groupList: Array<any>;

    pageLength: number = 1;

    totalNumber: number = 0;

    currentPage: number = 1;

    endPage: number;

    maintainGroupID: number = -999;

    findForm: any = {
        insert: "增",
        delete: "删",
        update: "改"
    }
    
    ngOnChanges() {
        
    }

    ngOnInit() {
        this.currentPage = 1;
        this.getGroupList();
        // this.maintainGroupID = this.groupList[0].maintainGroupID;
        this.getFindList();
        console.log(this.maintainGroups)
    }

    getGroupList() {
        if(this.maintainGroups) {
            this.groupList = this.maintainGroups.filter( (v:any) => {
                return v.inThisGroup == true;
            })
        }
    }

    pageChange(event: any) {
        console.log(event)
        this.currentPage = event;
    }

    getFindList() {
        let idStr;
        if(this.maintainGroupID == -999) {
            idStr = this.getIDString().toString();
        }else {
            idStr = this.maintainGroupID;
        }
        let url = "autoFindConfirm/getList.do?maintainGroupID=" + idStr + "&pageSize=10&currentPage=" + this.currentPage;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.getAutoFindList = data.data.resultSet;
                this.totalNumber = data.data.resultCount;
                this.endPage = this.pageLength = data.data.pageNum;
            } else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }

    getIDString() {
        let stringID = [];
        if(Array.isArray(this.groupList)) {
            stringID = this.groupList.map((v: any) => {
                return v.maintainGroupID
            })
        }
        return stringID
        
    }

    changeJson: any

    showChange(index: number, item: any) {
        this.detail = index;
        this.changeJson = JSON.parse(item.changeJson)
    }

    bodyMask(index: number) {
        this.detail = -1
    }

    selectedMaintainGroup(event: any) {
        if(event == -999) {
            this.maintainGroupID = -999;
        }else {
            this.maintainGroupID = event.maintainGroupID
        }
        console.log(this.maintainGroupID)
        this.getFindList()
    }

    comfirmClo(num: number, id: number) {
        console.log(num)
        let url = "autoFindConfirm/confirm.do?confirm=" + num + "&id=" + id + "&description=";
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                
                if(num == 0) {
                    swal("已拒绝", "请继续操作", "success")
                }
                if(num == 1) {
                    swal("确认成功", "请继续操作", "success")
                }
                this.getFindList()
            } else {
                // toastr["error"](data['message'], "维护组管理")
               
            }
        })
    }
    
}