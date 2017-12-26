import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, enableProdMode } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import { CmdbTableComponent } from '../../../core/table/component/cmdb-table.component'
import { CmdbGuageComponent } from '../../../core/chart/component/cmdb-guage.component'
import { CmdbPieChartComponent } from '../../../core/chart/component/cmdb-pie-chart.component'
import { CmdbFullPieChartComponent } from '../../../core/chart/component/cmdb-fullpie-chart.component'
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
import { TimelineComponent } from '../../../core/timeline/component/timeline.component'
import { ZorkPagingComponent } from '../../../core/paging/component/zork-paging.component'
enableProdMode();

declare var $: any;
declare var toastr: any;
declare var ComponentsSelect2: any;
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
    keywords: string;
    //导航栏内容
    navTabs: Array<string> = ['维护组', '我的资源', '待审批实例', '维护动态', '自动发现'];
    //维护组列表
    maintainGroups: any;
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

    //用户列表
    userList: any;
    //已选用户
    selectUserList: any;
    //标签列表
    labelList: any;
    //已选标签
    selectLabelList: any;
    //是否通知
    newCINotice: boolean;
    cIChangeNotice: boolean;
    newCIReviewed: boolean;
    cIChangeReviewed: boolean;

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
        this.userList = [{
                        "id": "1",
                        "username":"aa"
                        },{
                            "id": "2",
                            "username":"bb"
                        },{
                            "id": "3",
                            "username":"cc"
                        },{
                            "id": "4",
                            "username":"dd"
                        },{
                            "id": "5",
                            "username":"ee"
                        },{
                            "id": "6",
                            "username":"ff"
                        },{
                            "id": "7",
                            "username":"gg"
                        }]
        this.selectUserList = [];
        this.labelList = [{"name":"集中交易系统","id":"1"},{"name":"易阳指","id":"2"},{"name":"恒生PB","id":"3"},{"name":"迅投PB","id":"4"}];
        this.selectLabelList = [];
        this.selected = 0;
        this.maintainGroups = [
            {"groupName":"111","countOfcheckedInstance":11,"countOfUncheckedInstance":1,"countOfChange":10,"groupLeader":"aaa"},
            {"groupName":"222","countOfcheckedInstance":22,"countOfUncheckedInstance":2,"countOfChange":20,"groupLeader":"bbb"},
            {"groupName":"333","countOfcheckedInstance":33,"countOfUncheckedInstance":3,"countOfChange":30,"groupLeader":"ccc"},
            {"groupName":"444","countOfcheckedInstance":44,"countOfUncheckedInstance":4,"countOfChange":40,"groupLeader":"ddd"},
            {"groupName":"555","countOfcheckedInstance":55,"countOfUncheckedInstance":5,"countOfChange":50,"groupLeader":"eee"},
            {"groupName":"666","countOfcheckedInstance":11,"countOfUncheckedInstance":1,"countOfChange":10,"groupLeader":"aaa"},
            {"groupName":"777","countOfcheckedInstance":22,"countOfUncheckedInstance":2,"countOfChange":20,"groupLeader":"bbb"},
            {"groupName":"888","countOfcheckedInstance":33,"countOfUncheckedInstance":3,"countOfChange":30,"groupLeader":"ccc"},
            {"groupName":"999","countOfcheckedInstance":44,"countOfUncheckedInstance":4,"countOfChange":40,"groupLeader":"ddd"},
            {"groupName":"101","countOfcheckedInstance":55,"countOfUncheckedInstance":5,"countOfChange":50,"groupLeader":"eee"}
        ]
    }


    ngOnChanges() {
       
    }

    showOrNot(index: number) {
        this.selected = index;
    }
    resertAdding(index: number) {
        if(index == 1){
            this.isSubmit = 0;
            ComponentsSelect2.init();
            this.groupName = '';
            this.groupManagerID = '';
            this.groupDescription = '';
            this.newCINotice = true;
            this.cIChangeNotice = false;
            this.newCIReviewed = false;
            this.cIChangeReviewed = false;
        }
    }
    addMaintainGroup() {
        let selectData = $("#select2-single").select2("data");
        if(selectData.length > 0){
            this.groupManagerID = selectData[0].text;
        } 
        if(this.groupName && this.groupManagerID){
            this.isSubmit = 0;
        }
        if(!this.groupName && this.groupManagerID){
            this.isSubmit = 1;
        }
        if(this.groupName && !this.groupManagerID){
            this.isSubmit = 2;
        }
        if(!this.groupName && !this.groupManagerID){
            this.isSubmit = 3;
        }
        let maintainGroupInfo = {
            groupName: this.groupName,
            groupManagerID: this.groupManagerID,
            groupDescription: this.groupDescription,
            // groupMember: this.selectUserList,
            label: this.selectLabelList,
            newCINotice: this.newCINotice,
            cIChangeNotice: this.cIChangeNotice,
            newCIReviewed: this.newCIReviewed,
            cIChangeReviewed: this.cIChangeReviewed
        }
        if(this.isSubmit == 0){
            let url = 'maintainGroup/addMaintainGroup.do?maintainGroupInfo=' + maintainGroupInfo;
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("新建维护组成功", "维护组管理");
                }else {
                    toastr["error"](data['message'], "维护组管理")
                }
            })
        }
    }

    /**
     * 获取被选中用户
     */
    getSelectedUser(): Array<any> {
        var selectedUserList: Array<any> = [];
        $("#select2-multiple option:selected").each(function () {
            let selectedUser: any = {};
            selectedUser.userID = $(this).attr("value");
            selectedUser.userName = $(this).text();
            selectedUser.phone = $(this).attr("phone");
            selectedUserList.push(selectedUser)
        });
        return selectedUserList;
    }



}

