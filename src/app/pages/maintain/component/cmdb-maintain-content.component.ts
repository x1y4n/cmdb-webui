import { Component, OnInit, Input, Injectable, OnChanges, EventEmitter, Output } from '@angular/core';
import { CmdbService } from '../../../core/service/cmdb-service.service';
// import {trigger, state, style, animate, transition } from '@angular/animations';
declare let toastr: any;
declare let swal: any;
declare let $: any;

@Injectable()
@Component({
    selector: "cmdb-maintain-content",
    templateUrl: '../view/cmdb-maintain-content.component.html',

    styles: [
        `
        a:hover,a:focus{
            text-decoration: none;
        }
        
        li:hover{
            background-color: rgba(0,0,0,0.2)
        }
        li{
            padding-top: 5px;
            padding-bottom: 5px;
            list-style: none;
        }
        td{
            text-align: center;
        }
        .blue-btn{
            border: none;
            border-radius: 2px !important;
            height: 25px;
            line-height: 25px;
            background: #2D7AFF;
            font-size: 12px;
            color: #FFFFFF;
        }
        .active{
            background-color: rgba(0,0,0,0.2);
        }
        .tl-right-title{  
            text-indent: 4px;
            font-size: medium;
            font-weight: 600;
            color: #0077D2;
        
        }
        .table-content>thead>tr>th,.table-content>tbody>tr>td{
            font-size:12px;
        }
        .no-show-all{
            overflow:hidden;
            white-space:nowrap;
            text-overflow:ellipsis;
        }
        `
    ],

    // animations: [
    //     trigger('heroState', [
    //         state('inactive', style({
    //             backgroundColor: '#eee',
    //             transform: 'scale(1)'
    //         })),
    //         state('active',   style({
    //             backgroundColor: '#cfd8dc',
    //             transform: 'scale(1.1)'
    //         })),
    //         transition('inactive => active', animate('100ms ease-in')),
    //         transition('active => inactive', animate('100ms ease-out'))
    //     ])
    // ]
})

export class CmdbMaintainContentComponent implements OnInit, OnChanges {

    @Input()
    selected: number;
    @Input()
    isDetail: boolean;
    @Input()
    maintainGroups: any;

    @Input()
    currentPage: number;
    @Input()
    endPage: number;
    @Input()
    pageLength: number;
    @Input()
    pageHeight: number;

    @Output() changeMaintainGroupID = new EventEmitter<any>()

    changeMaintainGroupIDed() {
        this.changeMaintainGroupID.emit(this.maintainGroupID);
    }
    //控制拒绝按钮弹出框的变量
    reject: number;
    //待审批的下拉内容
    chooseTitle: string;
    //实例动态的下拉内容
    activeTitle: string;
    //
    displayList: boolean;
    //全选按钮
    selectAll: number;

    sGroupName: number;
    instanceList: Array<any> = [];

    //存放请求地址
    urlList: Array<any>;

    detail: number;

    showOrNot: number;

    groupList: Array<any>;

    paramId: Array<any> = [];
    searchShow: boolean = false;

    detailList: Array<any>;

    timelineData: Array<any> = [];

    //总数据数
    totalNumber: number;
    @Input()
    sel: number;

    stateList: Array<any>;
    @Input()
    groupID: number;
    maintainGroupID: any;

    description: any = "";

    detailDescription: number;
    reason: string = "";

    num: number;
    boxPositionY: number = 0;

    flag: boolean = false;

    keyWord: string = "";

    pageSize: number;
    constructor(private CmdbService: CmdbService) { }


    //高级搜索
    highSeach() {
        this.searchShow = !this.searchShow;
    }
    //初始化界面数据
    ngOnInit() {
        this.displayList = false;
        this.selectAll = 0;
        this.currentPage = 1;
        
        // console.log("我是维护组的列表", this.maintainGroups)
        // this.getActiveGroup()
        console.log("ngOnInit")
    }

    ngOnChanges() {
        console.log("ngOnChanges")
        this.getActiveGroup()
        
    }

    selectedMaintainGroup(event: any) {
        console.log(event)
        if(event == -999) {
            // this.chooseTitle = "全部"
            this.getChooseList(event)
        }else {
            this.getChooseList(event.maintainGroupID, event.groupName)
        }
       
    }


    getActiveGroup() {
        this.currentPage = 1;
        this.getDropDownList()
        
        if (this.selected == 3) {
            this.chooseActive(this.sel);
        }
    }

    pageChange(event: any) {
        if (this.currentPage != event) {
            this.currentPage = event;
            if (this.selected == 2) {
                this.getGroupList(this.maintainGroupID);
            } else {
                this.getActiveList();
            }

        }
    }

    getDropDownList() {
        if(this.selected && this.maintainGroups) {
            let arr = this.maintainGroups;
            if(this.selected == 2) {
                
                this.groupList = arr.filter(function (v: any, i: number) {
                    return v.isReviewer == true;
                })
                this.maintainGroupID = this.allgroupListID(this.groupList);
                console.log(this.maintainGroupID)
                this.getGroupList(this.maintainGroupID);
            }
            if(this.selected == 3) {
                if (this.sel == 1 || this.sel == 2) {
                    this.groupList = arr.filter(function (v: any, i: number) {
                        return v.inThisGroup == true;
                    })
                } else if (this.sel == 3) {
                    this.groupList = arr.filter(function (v: any, i: number) {
                        return v.isReviewer == true;
                    })
                }
                this.maintainGroupID = this.allgroupListID(this.groupList);
                this.getActiveList();
            }
            if (this.groupID != -999) {
                for (let item of this.groupList) {
                    if (this.groupID == item.maintainGroupID) {
                        this.getChooseList(this.groupID, item.groupName);
                        if (this.selected == 2) {
                            this.getGroupList([this.groupID]);
                        }
                        if (this.selected == 3) {
                            // this.sel = 2;
                            this.getActiveList();
                        }
                    }
                }
            }
        }
    }

    // getDropDownList() {
    //     let url = "maintainGroup/getMaintainGroupList.do?pageSize=9999"
    //     if (this.selected) {
    //         this.CmdbService.getDataByFullUrl(url).subscribe(data => {
    //             if (data['code'] == '000000') {
    //                 if (this.selected == 2) {
    //                     let arr = data.data.resultSet
    //                     this.groupList = arr.filter(function (v: any, i: number) {
    //                         return v.isReviewer == true;
    //                     })
    //                     this.maintainGroupID = this.allgroupListID(this.groupList);
    //                     console.log(this.maintainGroupID)
    //                     this.getGroupList(this.maintainGroupID);
    //                 }
    //                 if (this.selected == 3) {
    //                     let arr = data.data.resultSet
    //                     if (this.sel == 1 || this.sel == 2) {
    //                         this.groupList = arr.filter(function (v: any, i: number) {
    //                             return v.inThisGroup == true;
    //                         })
    //                     } else if (this.sel == 3) {
    //                         this.groupList = arr.filter(function (v: any, i: number) {
    //                             return v.isReviewer == true;
    //                         })
    //                     }


    //                     this.maintainGroupID = this.allgroupListID(this.groupList);
    //                     this.getActiveList();
    //                 }
    //                 if (this.groupID != -999) {
    //                     for (let item of this.groupList) {
    //                         if (this.groupID == item.maintainGroupID) {
    //                             this.getChooseList(this.groupID, item.groupName);
    //                             if (this.selected == 2) {
    //                                 this.getGroupList([this.groupID]);
    //                             }
    //                             if (this.selected == 3) {
    //                                 // this.sel = 2;
    //                                 this.getActiveList();
    //                             }
    //                         }
    //                     }
    //                 }
    //             } else {
    //                 toastr["error"](data['message'], "维护组管理")
    //             }
    //         })
    //     }

    // }

    allgroupListID(arr: Array<any>) {
        let arrlist: Array<any> = [];
        if (arr.length !== 0) {
            arr.forEach(function (v, i) {
                arrlist.push(v.maintainGroupID)
            })
            return arrlist.toString();
        } else {
            return -1;
        }
    }

    //
    getGroupList(id: any) {
        console.log("调用几次")
        let url = "maintainGroup/getConfigReviewList.do";
        let param = "maintainGroupID=" + id + "&pageSize=10&pageNum=" + this.currentPage;
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.instanceList = data.data.resultSet;
                var pageNum = data.data.pageCount == 0 ? 1 : data.data.pageCount;
                this.endPage = this.pageLength = pageNum;
                this.totalNumber = data.data.resultCount;
            } else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }

    //打开筛选框下拉列表
    openList() {
        this.displayList = !this.displayList;
    }

    //全选和取消全选
    selectedCol(v: boolean) {
        this.selectAll = +!this.selectAll;
        if (this.selectAll == 1) {
            for (let i = 0, len = this.instanceList.length; i < len; i++) {
                this.paramId.push(this.instanceList[i].configReviewedID)
            }
        } else {
            this.paramId = [];
        }
    }

    //选中表格某行
    selItem(id: number, sele: number) {
        if (this.paramId.indexOf(id) !== -1) {
            let n = this.paramId.indexOf(id);
            this.paramId.splice(n, 1)
        } else {
            this.paramId.push(id);
        }
    }

    //单行同意和拒绝按钮
    ifAgree(agree: number, id: any) {
        // alert(agree)
        let url = "maintainGroup/reviewConfig.do";
        let param;
        if (agree == 1) {
            param = "configReviewedID=" + id.toString() + "&agree=" + agree;
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("操作成功", "", "success");
                    this.paramId = []
                    this.getGroupList(this.maintainGroupID);
                } else {
                    swal("操作失败", data.message, "error")
                }
            })
        } else {
            if (typeof id !== "number") {
                this.listID = id.toString();
            } else {
                this.reject = 1;
                this.listID = id;
            }
            this.reason = "";
        }
    }

    listID: any;
    disAgree(str: string, id: any) {
        let url = "maintainGroup/reviewConfig.do";
        let param = "configReviewedID=" + this.listID + "&agree=0&description=" + str;
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                // alert(data.data)
                swal("操作成功", "", "success");
                this.getGroupList(this.maintainGroupID);
            } else {
                swal("操作失败", data.message, "error")
            }
        })
    }

    //去掉数组中的重复元素
    arrayUnique(arr: Array<any>) {
        let newArr: Array<any> = [];
        for (let i = 0, len = arr.length; i < len; i++) {
            if (newArr.indexOf(arr[i]) === -1) {
                newArr.push(arr[i])
            }
        }
        return newArr;
    }

    //显示表格单行详情
    showDetail(info: any, num: number) {
        this.showOrNot = num;
        this.detail = num;
        this.flag = true;
        let arr = info.split("，")
        for (let i = 0, len = arr.length; i < len; i++) {
            if (arr[i].indexOf("由") > -1) {
                arr[i] = arr[i].split("由");
            } else {
                arr[i] = arr[i].split("：");
            }
        }
        this.detailList = arr;
    }

    //出现遮罩层
    bodyMask(num: number) {
        this.showOrNot = -1;
        this.flag = false;
        if (this.selected == 3) {
            this.detailDescription = -1;
        } else {
            this.detail = -1;
        }
    }

    //显示遮罩层
    windowMask() {
        this.displayList = false;
    }

    getChooseList(id?: any, name?: string) {
        this.displayList = false;
        this.currentPage = 1;
        
        if (this.selected == 2) {
            if (id == -999) {
                //todo 存在bug, 待解决
                this.getDropDownList();
            } else {
                this.maintainGroupID = id
                this.getGroupList(id);
                this.chooseTitle = name;
            }
        } else if (this.selected == 3) {
            if (id == -999) {
                //todo 存在bug, 待解决
                this.getDropDownList()
                this.getActiveList();
            } else {
                this.maintainGroupID = id
                this.getActiveList();
                this.getGroupList(id);
                this.chooseTitle = name;
                
            }

        }
    }

    chooseActive(order: number) {
        this.sel = order;
        this.currentPage = 1;
        if(!this.maintainGroupID) {
            this.getDropDownList()
        }else {
            this.getActiveList()
        }
        

    }

    getActiveList() {
        let url: string;
        if (this.sel == 1) {
            url = "maintainGroup/getRelationshpRecordList.do";
        }
        if (this.sel == 2) {
            url = "maintainGroup/getConfigRecordList.do";
        }
        if (this.sel == 3) {
            url = "maintainGroup/getMemberReviewList.do";
        }
        let param = "maintainGroupID=" + this.maintainGroupID + "&pageSize=10&pageNum=" + this.currentPage + "&keyword=" + this.keyWord;
        this.getdata(url, param)
    }

    getDescription(id: any, num: number, moduleID: any) {
        if (id == null || moduleID == null) {

            return false;
        }
        this.showOrNot = num;
        this.detailDescription = num;
        this.flag = true;
        let url;
        if (this.sel == 1) {
            url = "maintainGroup/getRelationshipRecordByID.do"
        }
        if (this.sel == 2) {
            url = "maintainGroup/getConfigRecordByID.do";

        }
        let param = "moduleID=" + moduleID + "&moduleInstanceID=" + id;
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.timelineData = data.data.resultSet;
            } else {
                // toastr["error"](data['message'], "维护组管理")
            }
        })
    }

    getdata(url: string, param: any) {
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.stateList = data.data.resultSet;
                if(this.sel == 3) {
                    this.getMaintainGroupName(this.stateList);
                }
                var pageNum = data.data.pageCount == 0 ? 1 : data.data.pageCount;
                this.endPage = this.pageLength = pageNum;
                this.pageSize = data.pageSize
                this.totalNumber = data.data.resultCount;
            } else {
                // toastr["error"](data['message'], "维护组管理")
            }
        })
    }

    getMaintainGroupName(data: Array<any>) {
        let url = "maintainGroup/getMaintainGroupList.do?"
        let param = ""
        data.forEach(v => {
            param = "maintainGroupID=" + v.maintainGroupID
            this.CmdbService.postDataByFullUrl(url, param).subscribe(info => {
                v['maintainGroupName'] = info.data.resultSet[0].groupName
            })
        })
    }

    memberAgree(sign: number, id: number) {
        let url = "maintainGroupMember/reviewJoinGroup.do";
        let param;
        if (sign == 1) {
            param = "memberRecordID=" + id + "&agree=" + sign
        }

        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                swal("操作成功", "", "success");
                this.chooseActive(3)
            } else {
                swal("操作失败", data.message, "error")
            }
        })
    }
    n: number;
    memReject(i: number) {
        this.n = i;
    }

    memberDisAgree(agr: number, memberRecordID: number, reason: string) {
        let url = "maintainGroupMember/reviewJoinGroup.do";
        let param;
        if (agr == 0) {
            param = "memberRecordID=" + memberRecordID + "&agree=" + agr + "&description=" + reason;
        }

        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                swal("操作成功", "", "success");
                this.chooseActive(3)
            } else {
                swal("操作失败", data.message, "error")
            }
        })
    }

   
    searchKeyWord() {
        this.getActiveList()
        // this.keyWord = "";
    }


    boxPosition(e: any) {
        if (this.flag) {
            if (this.detail !== -1 || this.detailDescription !== -1) {
                this.boxPositionY = e.clientY;
            }
        }
    }
}