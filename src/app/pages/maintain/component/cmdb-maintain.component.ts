import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, enableProdMode } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import { CmdbMaintainTableComponent } from '../../../core/table/component/cmdb-maintain-table.component'
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
import { TimelineComponent } from '../../../core/timeline/component/timeline.component'
import { ZorkPagingComponent } from '../../../core/paging/component/zork-paging.component'
import { CmdbMaintainContentComponent } from './cmdb-maintain-content.component'
enableProdMode();

declare var $: any;
declare var toastr: any;
declare var ComponentsSelect2: any;
declare var config: any;
@Component({
    selector: 'cmdb-maintain',
    templateUrl: './../view/cmdb-maintain.component.html',
    styleUrls: ['./style.css']
})
export class CmdbMaintainComponent implements OnInit, OnChanges {
    constructor(private CmdbService: CmdbService, private router: Router) { }

    //页面高度
    @Input()
    pageHeight: number;
    //搜索维护组关键字
    keyword: string = '';
    //导航栏内容
    navTabs: Array<string> = ['维护组', '我的资源', '待审批实例', '维护动态', '自动发现'];
    //维护组列表
    maintainGroups: any = [];
    //navTabs选中序号
    selected: number;
    //是否可提交保存维护组
    isSubmit: number;
    //维护组名称
    groupName: string;
    //维护组管理员
    groupManagerID: string;
    //维护组描述
    groupDescription: string;
    //维护组ID
    maintainGroupID : number = 0;
    //是否维护组成员
    isGroupMember: boolean = false;
    //编辑或新增维护组标识
    isEditGroup: string;

    //用户列表
    wholeUserList: any = [];
    //除了管理员之外的
    userList: any = [];
    //除了维护组其他成员之外的管理员可选人员列表
    userListWithoutMember: any = [];
    //已选用户
    selectUserList: any;
    //已选配置审核人员
    allGroupMemberList: any = [];
    //已选配置审核人员
    selectReviewerList: any = [];
    //标签列表
    labelList: any;
    //已选标签
    selectLabelList: any;
    //是否通知
    newCINotice: boolean;
    cIChangeNotice: boolean;
    newCIReviewed: boolean;
    cIChangeReviewed: boolean;
    //维护组所有信息对象
    maintainGroupInfo: any = {};
    //维护组详情切换判断
    isDetail: boolean;

    //导航内容
    tabs: Array<any>
    //导航keyword
    tabKeyword: string = ''
    //选中第一层分组id
    selectParID: string = ''
    //选中第二层分组id
    selectCateID: string = ''
    //选中第三层id
    selectModelID: string = ''
    //收缩nav flag 第一层1 第二层2 1展开 0关闭
    ulShowF1: number = 0
    ulShowF2: number = 0
    //传选中模型id给子
    tabInfos: string = ''

    ngOnInit() {
        toastr.options = {
            "closeButton": true,
            "debug": true,
            "positionClass": "toast-bottom-right",
            "onclick": null,
            "showDuration": "1000",
            "hideDuration": "1000",
            "timeOut": "5000",
            "extendedTimeOut": "1000",
            "showEasing": "swing",
            "hideEasing": "linear",
            "showMethod": "fadeIn",
            "hideMethod": "fadeOut"
        }
        this.selectUserList = [];
        this.labelList = [];
        this.selectLabelList = [];
        this.selected = 0;
        this.isDetail = false;
        this.getMaintainGroupList();
        this.getUserList();
        this.getLabelList();
    }


    ngOnChanges() {
       
    }

    showOrNot(index: number) {
        if(index == 0 || index == 1){
            this.getTree();
            if(index == 0) {
                this.getMaintainGroupList();
            }
        }
        this.selected = index;
        if(this.selected == 1){
            this.maintainGroupID = this.maintainGroups[0].maintainGroupID;
            this.isDetail = true;
        }else {
            this.checkGroupMember();
            this.isDetail = false;
        }
    }

    getMaintainGroupList() {
        let ngthis = this;
        let url = 'maintainGroup/getMaintainGroupList.do?';
        let param = "keyword=" + this.keyword + "&pageSize=" + 9999;
        this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
            if (data['code'] == '000000') {
                ngthis.maintainGroups =  data['data'].resultSet;
                ngthis.selected = 0;
                ngthis.isDetail = false;
                this.keyword = '';
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }
    getUserList() {
        let url =  'authorityRole/getUserByRoleID.do?'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.wholeUserList = [...data.data];
                this.userList = [...data.data];
                this.userListWithoutMember = [...data.data];
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }
    getMemberList() {
        this.userList = [...this.wholeUserList];
        let selectManager = $("#select2-multiple3").select2("data");
        if(selectManager.length>0){
            for(let i in  this.userList){
                if(selectManager[0].id == this.userList[i].id){
                    this.userList.splice(i,1);
                }
            }
        }
    }
    getManagerList() {
        this.userListWithoutMember = [...this.wholeUserList];
        let selectUserList = $("#select2-multiple1").select2("data");
        if(selectUserList.length>0){
            for(let i in this.userListWithoutMember) {
                for(let j in selectUserList) {
                    if(this.userListWithoutMember[i].id == selectUserList[j].id) {
                        this.userListWithoutMember.splice(i, 1, {id:null, name:null});
                    }
                }
            }
        }
    }
    //初始化成员
    initMemberList() {
        //初始化需要获取所有成员
        if(this.allGroupMemberList.length==0){
            let selectData = $("#select2-multiple3").select2("data");
            if(selectData.length>0){
                this.allGroupMemberList.push({id: selectData[0].id, name: selectData[0].text});
            }
            let selectUserList = $("#select2-multiple1").select2("data");
            if(selectUserList.length>0){
                for(let i = 0; i<selectUserList.length; i++){
                    this.allGroupMemberList.push({id: selectUserList[i].id, name: selectUserList[i].text});
                }
            }
        }
    }
    getGroupMemberList() {
        this.initMemberList();
        let selectData = $("#select2-multiple3").select2("data");
        let selectUserList = $("#select2-multiple1").select2("data");
        let tempList: any = [...this.allGroupMemberList];
        if(selectData.length > 0){
            selectUserList.push(selectData[0]);
        }
        if(selectUserList.length>0){
            for(let i = 0; i<selectUserList.length; i++){
                let k = -1;
                if(this.allGroupMemberList.length > 0) {
                    for(let j = 0; j < this.allGroupMemberList.length; j++){
                        if(this.allGroupMemberList[j].id == selectUserList[i].id) {
                            tempList.splice(j,1,null);
                            k = i;
                        }
                    }
                    if(k == -1) {
                        this.allGroupMemberList.push({id: selectUserList[i].id, name: selectUserList[i].text});
                    }
                }
            }
            for (let obj of tempList) {
                if(obj){
                    for(let j = 0; j < this.allGroupMemberList.length; j++){
                        if(this.allGroupMemberList[j].id == obj.id) {
                            this.allGroupMemberList.splice(j,1,{id:null,name:null});
                        }
                    }
                }
            }
        } 
    }
    getLabelList() {
        let url =  'authorityLabel/getLabelByLabelGroupID.do'
        let param = 'labelKind=系统标签';
        this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
            if (data['code'] == '000000') {
                this.labelList = data['data']
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
        param = 'labelKind=应用标签';
        this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
            if (data['code'] == '000000') {
                this.labelList.push.apply(this.labelList,data['data']); 
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }
    resertAdding(index: number) {
        let ngthis = this;
        if(index == 1){
            $("#select2-multiple3").val("").trigger('change')
            $("#select2-multiple1").val("").trigger('change')
            $("#select2-multiple2").val("").trigger('change')
            $("#select2-multiple4").val("").trigger('change')
            this.isEditGroup = '新建维护组';
            this.isSubmit = 0;
            ComponentsSelect2.init();
            this.groupName = '';
            this.groupManagerID = '-1';
            this.groupDescription = '';
            this.newCINotice = true;
            this.cIChangeNotice = false;
            this.newCIReviewed = false;
            this.cIChangeReviewed = false;
        }else {
            this.isEditGroup = '维护组管理';
            for(let i in this.maintainGroups){
                if(this.maintainGroups[i].maintainGroupID == this.maintainGroupID){
                    this.isSubmit = 0;
                    ComponentsSelect2.init();
                    //恢复初始值
                    $("#select2-multiple3").val(this.maintainGroups[i].groupManagerID).trigger('change');
                    let tempUserArray: Array<any> = [];
                    if(null != this.maintainGroups[i].userList && this.maintainGroups[i].userList.length>0){
                        this.maintainGroups[i].userList.forEach(function(e: any){
                            tempUserArray.push(e.id);
                        });
                    }
                    $("#select2-multiple1").val(tempUserArray).trigger('change');
                    let tempLabelArray: Array<any> = [];
                    if(null != this.maintainGroups[i].labelList && this.maintainGroups[i].labelList.length>0){
                        this.maintainGroups[i].labelList.forEach(function(e: any){
                            tempLabelArray.push(e.labelID);
                        });  
                    }
                    $("#select2-multiple2").val(tempLabelArray).trigger('change');
                    
                    let tempReviewerArray: Array<any> = [];
                    if(null != this.maintainGroups[i].reviewerList && this.maintainGroups[i].reviewerList.length>0){
                        this.maintainGroups[i].reviewerList.forEach(function(e: any){
                            tempReviewerArray.push(e.id);
                        });  
                    }
                    this.initMemberList();
                    setTimeout(function(){
                        $("#select2-multiple4").val(tempReviewerArray).trigger('change');
                    },50)
                    
                    this.groupName = this.maintainGroups[i].groupName;
                    this.groupManagerID = this.maintainGroups[i].groupManagerID;
                    this.groupDescription = this.maintainGroups[i].groupDescription;
                    this.newCINotice = this.maintainGroups[i].newCINotice;
                    this.cIChangeNotice = this.maintainGroups[i].cIChangeNotice;
                    this.newCIReviewed = this.maintainGroups[i].newCIReviewed;
                    this.cIChangeReviewed = this.maintainGroups[i].cIChangeReviewed;
                    this.selectUserList =   [];
                    this.selectLabelList = []; 
                    this.selectReviewerList = [];
                }
            }
        }
        this.refreshMultiSelect(0);
    }
    //刷新多选框
    refreshMultiSelect(index: number) {       
        if((!this.newCIReviewed && this.cIChangeReviewed && index == 2) || (this.newCIReviewed && !this.cIChangeReviewed && index == 1) || (!this.newCIReviewed && !this.cIChangeReviewed && index == 0)) {
            $("#reviewerDiv").css("display","none");
        } else {
            $("#reviewerDiv").show();
        }
    }
    addMaintainGroup() {
        let selectData = $("#select2-multiple3").select2("data");
        if(selectData.length > 0){
            this.groupManagerID = selectData[0].id;
        } 
        if(this.groupName && this.groupManagerID){
            this.isSubmit = 0;
        }
        if(!this.groupName && this.groupManagerID){
            this.isSubmit = 1;
            toastr["warning"]("维护组名称不能为空", "维护组管理");
            return;
        }
        if(this.groupName && !this.groupManagerID){
            this.isSubmit = 2;
            toastr["warning"]("维护组管理员不能为空", "维护组管理");
            return;
        }
        if(!this.groupName && !this.groupManagerID){
            this.isSubmit = 3;
            toastr["warning"]("维护组名称和管理员不能为空", "维护组管理");
            return;
        }
        this.selectUserList = $("#select2-multiple1").select2("data");
        this.selectLabelList = $("#select2-multiple2").select2("data"); 
        this.selectReviewerList = $("#select2-multiple4").select2("data");
        let groupMember = "", label="", reviewer = "";
        if(this.selectUserList.length>0){
            for(let i = 0; i<this.selectUserList.length-1; i++){
                groupMember += this.selectUserList[i].id + ",";
            }
            groupMember += this.selectUserList[this.selectUserList.length-1].id;
        }
        if(this.selectLabelList.length>0){
            let index = 0;
            for(let i = 0; i<this.selectLabelList.length-1; i++){
                index = this.selectLabelList[i].text.indexOf('('+'系统标签'+')')>0?this.selectLabelList[i].text.indexOf('('+'系统标签'+')'):this.selectLabelList[i].text.indexOf('('+'应用标签'+')');
                label += this.selectLabelList[i].text.substring(0,index) + ",";
            }
            index = this.selectLabelList[this.selectLabelList.length-1].text.indexOf('('+'系统标签'+')')>0?this.selectLabelList[this.selectLabelList.length-1].text.indexOf('('+'系统标签'+')'):this.selectLabelList[this.selectLabelList.length-1].text.indexOf('('+'应用标签'+')');
            label += this.selectLabelList[this.selectLabelList.length-1].text.substring(0,index);
        }
        if(this.selectReviewerList.length>0 && (this.newCIReviewed || this.cIChangeReviewed)){
            for(let i = 0; i<this.selectReviewerList.length-1; i++){
                reviewer += this.selectReviewerList[i].id + ",";
            }
            reviewer += this.selectReviewerList[this.selectReviewerList.length-1].id;
        }
        //拼接对象
        this.maintainGroupInfo["groupName"] = this.groupName;
        this.maintainGroupInfo["groupManagerID"] = this.groupManagerID;
        this.maintainGroupInfo["groupDescription"] = this.groupDescription;
        this.maintainGroupInfo["groupMember"] = groupMember;
        this.maintainGroupInfo["label"] = label;
        this.maintainGroupInfo["reviewer"] = reviewer;
        this.maintainGroupInfo["newCINotice"] = this.newCINotice ? 1 : 0;
        this.maintainGroupInfo["cIChangeNotice"] = this.cIChangeNotice ? 1 : 0;
        this.maintainGroupInfo["newCIReviewed"] = this.newCIReviewed ? 1 : 0;
        this.maintainGroupInfo["cIChangeReviewed"] = this.cIChangeReviewed ? 1 : 0;
        if(this.isSubmit == 0){
            if(this.isEditGroup == '新建维护组'){
                let url = 'maintainGroup/addMaintainGroup.do?';
                let param = "maintainGroupInfo="+JSON.stringify(this.maintainGroupInfo);
                this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
                    if (data['code'] == '000000') {
                        this.getMaintainGroupList();
                        toastr["success"]("新建维护组成功", "新建维护组");
                    }else {
                        toastr["error"](data['message'], "新建维护组")
                    }
                })
            }
            if(this.isEditGroup == '维护组管理'){
                this.maintainGroupInfo["maintainGroupID"] = this.maintainGroupID;
                let url = 'maintainGroup/modifyMaintainGroup.do?';
                let param = "maintainGroupInfo="+JSON.stringify(this.maintainGroupInfo);
                this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
                    if (data['code'] == '000000') {
                        this.getMaintainGroupList();
                        toastr["success"]("维护组修改成功", "维护组管理");
                    }else {
                        toastr["error"](data['message'], "维护组管理")
                    }
                })
            }
        }
    }
    //进入维护组详情页面
    showGroupDetail(groupID: number) {
        this.maintainGroupID = groupID;
        this.getTree();
        this.checkGroupMember();
        if(this.isDetail){
            this.isDetail = false;
        }else{
            this.isDetail = true;
        }
    }

    //判断当前用户是否属于所选维护组成员
    checkGroupMember() {
        let url =  'maintainGroup/checkGroupMember.do?maintainGroupID=' + this.maintainGroupID;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.isGroupMember = data.data;
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }
   

    //取得资源管理树数据
    //获取模型组列表/根据关键字搜索    
    getTree(tabKeyword?: string) {
        (tabKeyword == '' || tabKeyword == undefined) ? this.tabKeyword = '' : this.tabKeyword = tabKeyword;
        let url = 'module/getModuleLsit.do?keyword=' + this.tabKeyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];
                for (let group of this.tabs) {
                    if (group['Children'] != []) {
                        //获取第一个组下的第一个模型id 第一组下没就找第二组
                        for (let modgroup of group['Children']) {
                            if (modgroup['Children'] != []) {
                                this.tabInfos = modgroup['Children'][0]['moduleID']
                                this.selectModelID = this.tabInfos
                                this.ulShowF1 = 1
                                this.ulShowF2 = 1
                                this.selectCateID = modgroup.CategoryID
                                this.selectParID = group.ParentCategoryID
                                return
                            }
                        }
                    }
                }
                this.ulShowF1 = 0
                this.ulShowF2 = 0
                this.tabInfos = ''
                this.selectParID = ''
                this.selectCateID = ''
                this.selectModelID = ''
                this.keyword = ''
            } else {
                toastr["error"](data['message'], '提示：');
            }

        });
    }



//第一层par收缩手撸方法 改变选中样式
    togglePar(index: any) {
        if (index == this.selectParID && this.ulShowF1 == 1) {
            this.ulShowF1 = 0
        } else {
            this.selectParID = index
            this.ulShowF1 = 1
        }
    }

    //第二层tab收缩手撸方法 改变选中样式
    toggleTab(id2: any, id1: any) {
        this.selectParID = id1
        if (this.selectCateID == id2 && this.ulShowF2 == 1) {
            this.ulShowF2 = 0
        } else {
            this.selectCateID = id2
            this.ulShowF2 = 1
        }
        for (let i in this.tabs) {
            if (this.tabs[i].ParentCategoryID == id1) {
                this.selectParID = id1
                for (let j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['CategoryID'] == id2) { this.selectCateID = id2 }
                }
            }
        }
    }

    //第三层tab收缩手撸方法 id发送给父 改变选中样式
    tabClick(tabInfos: any, id2: any) {
        this.tabInfos = tabInfos
        this.selectCateID = id2
        for (let i in this.tabs) {
            if (this.tabs[i].ParentCategoryID == this.selectParID) {
                for (let j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['CategoryID'] == id2) {
                        for (let k in this.tabs[i]['Children'][j]['Children']) {
                            if (this.tabs[i]['Children'][j]['Children'][k]['moduleID'] == tabInfos) {
                                this.selectModelID = tabInfos
                            }
                        }
                    }
                }
            }
        }
    }

    goBack(isDetail: boolean) {
        this.isDetail = isDetail;
        this.isGroupMember = false;
    }




}

