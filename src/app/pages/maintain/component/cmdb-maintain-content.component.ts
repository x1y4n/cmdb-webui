import { Component, OnInit, Input, Injectable, OnChanges } from '@angular/core';
import { CmdbService } from '../../../core/service/cmdb-service.service';
declare let toastr: any;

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
        `
    ]
    
})

export class CmdbMaintainContentComponent implements OnInit {

    @Input()
    selected: number;
    @Input()
    isDetail: boolean;
    @Input()
    maintainGroups:any;

    @Input()
    currentPage: number;
    @Input()
    endPage: number;
    @Input()
    pageLength: number;

    reject: number;
    
    chooseTitle: string;
    activeTitle: string;
    displayList: boolean;
    selectAll: number;

    sGroupName: number;
    instanceList:Array<any> = [];

    //存放请求地址
    urlList: Array<any>;

    detail: number;

    showOrNot: number;

    sourceName: string;

    groupList: Array<any>;

    paramId:Array<any> = [];
    searchShow: boolean = false;

    detailList:Array<any> ;

    timelineData: Array<any> = [];

    sel: number = 1;

    stateList: Array<any>;

    maintainGroupID: number = 1;

    description: any = "";

    detailDescription: number;
    reason: string;

    allgroupID: string;
    constructor(private CmdbService: CmdbService) {}

    
    //高级搜索
    highSeach() {
        this.searchShow = !this.searchShow;
    }
    //初始化界面数据
    ngOnInit( ) {
        
        this.chooseTitle = "按照维护组进行筛选";
        this.displayList = false;
        this.selectAll = 0;
        this.currentPage = 1;
        this.endPage = 5;
        this.pageLength = 7;
        // this.getGroupList("1,2,3,4,5,6,7")
    }

    ngOnChanges() {
        if(this.selected == 3) {
            this.activeTitle = "按照维护组进行筛选";
            // this.currentPage = 1;
            this.relationship(1)
            // console.log("hehe")
        }
        this.getDropDownList()
        if(this.selected == 2) {
            // this.getGroupList(this.allgroupID);
            console.log(this.allgroupID)
        }
        
    }

    pageChange(event:any){
        if(this.currentPage!=event){
            this.currentPage = event;
            if(this.selected == 2) {
                this.getGroupList(this.maintainGroupID);
            }else {
                
                if(this.sel == 1) {
                    this.relationship(1)
                }else if(this.sel == 2) {
                    this.instance(2)
                }else {
                    this.member(3)
                }
                
            }
            
        }
        console.log(this.currentPage)
    }

    getDropDownList() {
        let url = "maintainGroup//getMaintainGroupList.do"
        if(this.selected) {
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    if(this.selected == 2) {
                        let arr = data.data.resultSet
                        this.groupList = arr.filter(function(v:any, i: number) {
                            return v.isReviewer == true;
                        })
                        this.allgroupID = this.allgroupListID(this.groupList);
                        console.log(data.data)
                    }
                    if(this.selected == 3) {
                        let arr = data.data.resultSet
                        this.groupList = arr.filter(function(v:any, i: number) {
                            return v.inThisGroup == true;
                        })
                        this.allgroupID = this.allgroupListID(this.groupList);
                       console.log(this.groupList)
                    }
                }else { 
                    toastr["error"](data['message'], "维护组管理")
                }
            })
        }

    }

    allgroupListID(arr: Array<any>) {
        let arrlist: Array<any> = [];
        arr.forEach(function(v, i) {
            arrlist.push(v.maintainGroupID)
        })
        return arrlist.toString();
    }

    //
    getGroupList(id:any) {
        let url = "maintainGroup/getConfigReviewList.do";
        let param = "maintainGroupID=" + id + "&pageSize=" + this.pageLength +"&pageNum=" + this.currentPage;
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.instanceList = data.data.resultSet;
                // console.log(data)
                this.endPage = data.data.pageCount;
            }else { 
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
        if(this.selectAll == 1) {
            for(let i = 0, len = this.instanceList.length; i < len; i++) {
                this.paramId.push(this.instanceList[i].instanceId)
            }
        }else {
            this.paramId = [];
        }
        console.log(this.paramId);
    }

    //选中表格某行
    selItem(id:number, sele: number) {
            if(this.paramId.indexOf(id) !== -1) {
                let n = this.paramId.indexOf(id);
                this.paramId.splice(n, 1)
            }else{
                this.paramId.push(id);
            }
        console.log(this.paramId);
    }

    //单行同意和拒绝按钮
    ifAgree(agree:number, id: number, i:number) {
        // alert(agree)
        let url = "maintainGroup/reviewConfig.do";
        let param;
        if(agree == 1) {
            console.log(id)
            param = "configReviewedID=" + id + "&agree=" + agree ;
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"](data['message'], "维护组管理")
                    this.getGroupList("1,2,3,4,5,6,7");
                }else { 
                    toastr["error"](data['message'], "维护组管理")
                }
            })
        }else {
            this.reject = 1;
            this.listID = id;
            this.reason = "";
            console.log(id)
        }
         
        
    
    
        
        //请求的数据放这里
        // this.CmdbService.postDataByFullUrl(url, param)
        // alert("同意了" + id);
    }

    listID: number;
    disAgree(str: string, id:number) {
        // if(str == '') {
        //     alert(str)
        //     return;
        // }
        let url = "maintainGroup/reviewConfig.do";
        let param = "configReviewedID=" + this.listID + "&agree=0&description=" + str;
        console.log(this.listID)
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                // alert(data.data)
                toastr["success"](data['message'], "维护组管理")
                this.getGroupList(this.allgroupID);
            }else { 
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }

    //单行拒绝按钮
    disagreeItem(id: number) {
        alert("拒绝了" + id);
    }

    //多选同意按钮
    mulAgree(idString: Array<any>) {
        if(idString.length === 0) {
            alert("请选择实例！")
        }else {
            idString = this.arrayUnique(idString)
            //todo 这里写请求的数据代码
            
            alert("同意了" + idString.join(","))
        }
        
    }

    //多选拒绝按钮
    mulDisagree(idString: Array<any>) {
        
        if(idString.length === 0) {
            alert("请选择实例！")
        }else {
            //todo 这里写请求的数据代码
            alert("拒绝了" + idString.join(","))
        }
    }

    //去掉数组中的重复元素
    arrayUnique(arr: Array<any>) {
        let newArr: Array<any> = [];
        for(let i = 0, len = arr.length; i < len; i++) {
            if(newArr.indexOf(arr[i]) === -1) {
                newArr.push(arr[i])
            }
        }
        return newArr;
    }

    //显示表格单行详情
    showDetail(info: any, num: number) {
        this.showOrNot = num;
        this.detail = num;
        // console.log(info)
        let arr = info.split("，")
        for(let i = 0, len = arr.length; i < len; i++) {
            if(arr[i].indexOf("由") > -1) {
                arr[i] = arr[i].split("由");
            }else {
                arr[i] = arr[i].split("：");
            }
            
        }
        this.detailList = arr;
        console.log(this.detailList)
    }

    //出现遮罩层
    bodyMask(num: number) {
        this.showOrNot = -1;
        if(this.selected == 3) {
            this.detailDescription = -1;
            console.log( this.detailDescription)
        }else {
            this.detail = -1;
        }
        
        
    }

    //显示遮罩层
    windowMask() {
        this.displayList = false;
    }
    
    getChooseList(id: number, name: string) {
        this.displayList = false;
        this.sourceName = name;
        
        if(this.selected == 2) {
            this.chooseTitle = name;
            this.maintainGroupID = id
            if(id == -1) {
                this.getGroupList(this.allgroupID);
            }else {
                this.getGroupList(id); 
            }
            
        }else if(this.selected == 3) {
            this.activeTitle = name;
            this.maintainGroupID = id
            if(this.sel == 1) {
                this.relationship(1);
            }
            if(this.sel == 2) {
                this.instance(2);
            }
            if(this.sel == 3) {
                this.member(3);
            }
        }
    }  

    relationship(tab:number) {
       
        // console.log(maintainid)
        this.sel = tab;
        let url = "maintainGroup/getRelationshpRecordList.do";
        let param = "maintainGroupID=" + this.maintainGroupID + "&pageSize=5&pageNum=" + this.currentPage ;
        this.getdata(url, param)
    }

    instance(tab:number) {
        this.sel = tab;
        let url = "maintainGroup/getConfigRecordList.do";
        let param = "maintainGroupID=" + this.maintainGroupID + "&pageSize=5&pageNum=" + this.currentPage;
        this.getdata(url, param)
    }

    member(tab:number) {
        this.sel = tab;
        let url = "maintainGroup/getMemberReviewList.do";
        let param = "maintainGroupID=" + this.maintainGroupID + "&pageSize=5&pageNum=" + this.currentPage;
        this.getdata(url, param)
    }

    getDescription(id:number, num: number, moduleID: number) {
        this.showOrNot = num;
        this.detailDescription = num;
        console.log(moduleID, id)
        let url;
        if(this.sel == 1) {
            url = "maintainGroup/getRelationshipRecordByID.do"
        }
        if(this.sel == 2) {
             url = "maintainGroup/getConfigRecordByID.do";
        }
        
        let param = "moduleID="+ moduleID +"&moduleInstanceID=" + id;
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.timelineData = data.data.resultSet;
                // for(let i = 0, len = this.timelineData.length; i < len; i++) {
                //     this.detailList = this.timelineData[i].description;
                //     console.log(this.detailList)
                // }
                
                
                console.log(this.timelineData)
            }else { 
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }

    getdata(url:string, param: any) {
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.stateList = data.data.resultSet;

            }else { 
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }

}