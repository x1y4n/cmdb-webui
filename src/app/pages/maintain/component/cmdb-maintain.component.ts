import {
    Component,
    OnInit,
    OnChanges,
    AfterViewInit,
    Input,
} from "@angular/core";
import { CmdbService } from "../../../core/service/cmdb-service.service";
import { Router } from "@angular/router";


declare var swal: any;
declare var $: any;
declare var toastr: any;
declare var config: any;
@Component({
    selector: "cmdb-maintain",
    templateUrl: "./../view/cmdb-maintain.component.html",
    styleUrls: ["./style.css"]
})
export class CmdbMaintainComponent implements OnInit, OnChanges, AfterViewInit {
    isInit: boolean = false;
    constructor(private CmdbService: CmdbService, private router: Router) { }

    //页面高度
    @Input()
    pageHeight: number;
    //搜索维护组关键字
    keyword: string = "";
    //导航栏内容
    navTabs: Array<string> = [
        "维护组",
        "我的资源",
        "待审批实例",
        "维护动态",
        "自动发现"
    ];
    // navTabs: Array<string> = ['维护组', '我的资源', '待审批实例', '维护动态'];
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
    maintainGroupID: any = 0;

    //组织树的ID
    organizationID: any = 0;
    //是否维护组成员
    isGroupMember: boolean = false;
    //编辑或新增维护组标识
    isEditGroup: string;

    //组织管理数据
    selectOrgID: string = "";

    //选中树节点信息
    treeSelNode: any = {};
    //提醒树刷新
    treeChange: number = 0;

    //整理组织树
    TreeListData: Array<any> = [];
    //用户列表
    wholeUserList: any = [];
    //除了管理员之外的
    userList: any = [];
    //除了维护组其他成员之外的管理员可选人员列表
    userListWithoutMember: any = [];
    //已选管理员
    selectManagerList: any = [];
    //已选用户
    selectUserList: any = [];
    //所有成员
    allGroupMemberList: any = [];
    //已选配置审核人员
    selectReviewerList: any = [];
    //标签列表
    labelList: any = [];
    //已选标签
    selectLabelList: any = [];

    //组织树列表
    treeList: any = [];
    //已选组织树
    selectTreeList: any = [];
    //是否通知
    newCINotice: boolean;
    cIChangeNotice: boolean;
    newCIReviewed: boolean;
    cIChangeReviewed: boolean;
    AutofindReviewed: boolean;
    //是否点击关闭维护组
    isClickCloseGroup: boolean = false;
    //维护组所有信息对象
    maintainGroupInfo: any = {};
    //维护组详情切换判断
    isDetail: boolean;
    //是否当前维护组管理员
    isMaintainGroupManager: boolean;
    //是否具有超级管理员角色
    isAdmin: boolean;

    treeData: any = [];

    //导航内容
    tabs: Array<any>;
    //导航keyword
    tabKeyword: string = "";
    //选中第一层分组id
    selectParID: string = "";
    //选中第二层分组id
    selectCateID: string = "";
    //选中第三层id
    selectModelID: string = "";
    //收缩nav flag 第一层1 第二层2 1展开 0关闭
    ulShowF1: number = 0;
    ulShowF2: number = 0;
    //传选中模型id给子
    tabInfos: string = "";
    maintainGroupString: string = "";

    searchwidth: any;

    sel: number = 1;

    delayShow: boolean = false;

    loadingList: number = 0;
    userName = this.CmdbService.getUserTrueName();
    isNewMaintainGroup: boolean = false;
    // currentList: any = [{id:0,name:'零零零'}]
    // currentList2: any = [{id:0,name:'零零零'},{id:1,name:'一一一'},{id:2,name:'二二二'}]
    // totalList: any = [{id:0,name:'零零零'},{id:1,name:'一一一'},{id:2,name:'二二二'},{id:3,name:'三三三'},{id:4,name:'四四四'},{id:5,name:'五五五'},{id:6,name:'六六六'}]
    ngOnInit() {
        toastr.options = {
            closeButton: true,
            debug: true,
            positionClass: "toast-bottom-right",
            onclick: null,
            showDuration: "1000",
            hideDuration: "1000",
            timeOut: "5000",
            extendedTimeOut: "1000",
            showEasing: "swing",
            hideEasing: "linear",
            showMethod: "fadeIn",
            hideMethod: "fadeOut"
        };

        this.selected = 0;
        this.isDetail = false;
        this.getMaintainGroupList("private_init");
        this.showTree();
        this.getUserList();
        this.getLabelList();
        this.checkAdmin();
        this.getSystemList();
        // this.CmdbService.treeFresh.subscribe((value: any) => {
        //     if(value) {
        //         // alert("hehe")
        //         this.getTree("", "fresh")
        //     }
        // })
    }

    ngAfterViewInit() {
        if (!this.isInit) {
            $('.selectpicker').selectpicker();
            this.isInit = true;
        }

    }
    ngOnChanges() {
        this.delayShow = false;
    }

    getUserInOrg(id: string) {
        this.organizationID = id;
        if (this.organizationID == 252) {
            let url = "maintainGroup/getMaintainGroupList.do?";
            let param = "pageSize=" + 9999;
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data.code == "000000") {
                    this.maintainGroups = data["data"].resultSet;
                    this.getReviewMemberCount();
                }
            });
            // this.getMaintainGroupList("private_init")
        } else {
            let url = "maintainGroup/getMaintainGroupList.do?organizationID=" + id + "&pageSize=9999";
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data.code == "000000") {
                    this.maintainGroups = data["data"].resultSet;
                    this.getReviewMemberCount();
                }
            });
        }
    }

    //获取树选中节点
    getTreeSelNode(datas: any) {
        this.treeSelNode = datas;
        console.log("new happy");
        console.log(this.treeSelNode);
        console.log(datas);
    }

    showOrNot(index: number) {
        this.maintainGroupID = -999;
        if (index == 0 || index == 1) {
            if (index == 0) {
                this.getTree();
                this.isMaintainGroupManager = false;
                this.checkAdmin();
                this.getMaintainGroupList("private_init");
            }
        }
        this.selected = index;
        if (this.selected == 1) {
            this.getTree();
            this.maintainGroupID =
                this.maintainGroups.length > 0
                    ? this.maintainGroups[0].maintainGroupID
                    : -999;
            this.isMaintainGroupManager = false;
            this.checkAdmin();
            this.isDetail = true;
        } else {
            this.checkGroupMember();
            this.isDetail = false;
        }
    }
    getMaintainGroupString() {
        this.maintainGroupString = "";
        for (let maintainGroup of this.maintainGroups) {
            if (maintainGroup.inThisGroup) {
                this.maintainGroupString += maintainGroup.maintainGroupID + ",";
            }
        }
        this.maintainGroupString.substring(
            0,
            this.maintainGroupString.lastIndexOf(",") - 1
        );
    }
    getMaintainGroupList(keyword?: string) {
        let ngthis = this;
        let maintainList = keyword ? "private_init" : this.keyword;
        if (keyword) {
            if (this.keyword == "") {
                maintainList = "private_init";
            } else {
                maintainList = this.keyword;
            }
        } else {
            maintainList = this.keyword;
        }
        this.loadingList = 0;
        let url = "maintainGroup/getMaintainGroupList.do?";
        let param = "keyword=" + maintainList + "&pageSize=" + 9999;
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data["code"] == "000000") {
                ngthis.maintainGroups = data["data"].resultSet;
                ngthis.selected = 0;
                ngthis.isDetail = false;
                this.getMaintainGroupString();
                this.getReviewMemberCount();
                this.delayShow = true;
                this.loadingList = 1;
                // this.keyword = '';
            } else {
                toastr["error"](data["message"], "维护组管理");
            }
        });
    }

    reviewMemberCount: Array<number> = [];
    getReviewMemberCount() {
        let url = "maintainGroup/getMemberReviewList.do";
        for (let item of this.maintainGroups) {
            if (item.inThisGroup) {
                let param = "maintainGroupID=" + item.maintainGroupID;
                this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                    if (data["code"] == "000000") {
                        var num = data.data.resultSet.filter((v: any) => {
                            return v.state == "待审批";
                        });
                        item["reviewMember"] = num.length;
                    }
                });
            } else {
                item["reviewMember"] = 0;
            }
        }
    }

    getUserList() {
        let url = "authorityRole/getUserByRoleID.do?";
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.wholeUserList = data.data;
            } else {
                toastr["error"](data["message"], "维护组管理");
            }
        });
    }
    getMemberList() {
        this.userList = [];
        let tempUserList = [...this.wholeUserList];
        if (this.selectManagerList.length > 0) {
            for (let i in tempUserList) {
                for (let j in this.selectManagerList) {
                    if (
                        tempUserList[i].id == this.selectManagerList[j].id ||
                        tempUserList[i].id == this.selectManagerList[0].id
                    ) {
                        tempUserList.splice(Number(i), 1, { id: null, name: null });
                    }
                }
            }
        }
        for (let obj of tempUserList) {
            if (obj.id != null) {
                this.userList.push({ id: obj.id, name: obj.username });
            }
        }
    }
    getManagerList() {
        this.userListWithoutMember = [];
        let tempUserList = [...this.wholeUserList];
        if (this.selectUserList.length > 0) {
            for (let i in tempUserList) {
                for (let j in this.selectUserList) {
                    if (
                        tempUserList[i].id == this.selectUserList[j].id ||
                        (this.selectManagerList.length > 0 &&
                            tempUserList[i].id == this.selectManagerList[0].id)
                    ) {
                        tempUserList.splice(Number(i), 1, { id: null, name: null });
                    }
                }
            }
        }
        for (let obj of tempUserList) {
            if (obj.id != null) {
                this.userListWithoutMember.push({ id: obj.id, name: obj.username });
            }
        }

        console.log(this.userListWithoutMember);
        if (this.isNewMaintainGroup) {
            for (let i of this.userListWithoutMember) {
                if (i.name == this.userName && this.selectManagerList.length == 0) {
                    this.selectManagerList.push(i);
                }
            }
        }
    }

    getGroupMemberList() {
        this.allGroupMemberList = [];
        if (this.selectManagerList.length > 0) {
            this.allGroupMemberList.push(this.selectManagerList[0]);
        }
        for (let obj of this.selectUserList) {
            this.allGroupMemberList.push(obj);
        }
        for (let i = 0; i < this.selectReviewerList.length; i++) {
            let k = 0;
            for (let obj of this.allGroupMemberList) {
                if (this.selectReviewerList[i].id != obj.id) {
                    k++;
                }
            }
            if (k == this.allGroupMemberList.length) {
                this.selectReviewerList.splice(i, 1);
                i--;
            }
        }
    }
    getLabelList() {
        let tempList: Array<any> = [];
        let url = "authorityLabel/getLabelByLabelGroupID.do";
        let param = "labelKind=系统标签";
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data["code"] == "000000") {
                for (let obj of data["data"]) {
                    tempList.push(obj);
                }
                param = "labelKind=应用标签";
                this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                    if (data["code"] == "000000") {
                        for (let obj of data["data"]) {
                            tempList.push(obj);
                        }
                        this.labelList = [];
                        for (let j in tempList) {
                            this.labelList.push({
                                id: tempList[j].labelID,
                                name: tempList[j].labelName
                            });
                        }
                    } else {
                        // toastr["error"](data['message'], "维护组管理")
                    }
                });
            } else {
                // toastr["error"](data['message'], "维护组管理")
            }
        });
        console.log("kkkkkkkk=====kkkkkkk");
        console.log(this.labelList);
    }

    getTreeList() {
        this.treeList = [];
        for (let j in this.TreeListData) {
            this.treeList.push({
                id: this.TreeListData[j].organizationID,
                name: this.TreeListData[j].text
            });
        }
    }
    showTree() {
        var curThis = this;
        curThis.TreeListData = [];

        let url = "authorityOrg/getDCAndITOrganizationTree.do";
        this.CmdbService.getDataByFullUrl(url).subscribe(response => {
            if (response["code"] == "000000") {
                curThis.treeData = response["data"];
                curThis.traverse(response["data"]);
                curThis.organizationID = curThis.TreeListData[0].organizationID;
            }
        });
    }
    traverse(data: any) {
        let curThis = this;
        data.forEach((value: any) => {
            let node = {};
            node["organizationID"] = value["OrganizationID"];
            node["text"] = value["OrganizationName"];
            node["parent"] = value["ParentID"];
            node["organizationKind"] = value["OrganizationKind"];
            node["organizationCode"] = value["OrganizationCode"];
            node["comment"] = value["Comment"];
            if (node["id"] == "#") {
                node["state"] = '{ "opened" : true }';
                node["state"] = '{ "selected" : true }';
                node["state"] = '{ "disabled" : false }';
            }
            curThis.TreeListData.push(node);
            if (value["Children"] && value["Children"].length > 0) {
                this.traverse(value["Children"]);
            }
        });
    }

    refreshUserList(index: number) {
        this.getManagerList();
        this.getMemberList();
        this.getGroupMemberList();
        this.getTreeList();
        if (index != 0) {
            this.getLabelList();
        }
    }
    resertAdding(index: number) {
        // this.downOptions = [];
        if(index == 1 && (this.organizationID == 252 || !this.organizationID)) {
            toastr["warning"]("请选择左侧行政组", "维护组管理");
            return
        }
        this.isEditGroup = "维护组管理";
        this.selectManagerList = [];
        this.selectUserList = [];
        this.selectLabelList = [];
        this.selectTreeList = [];
        this.selectReviewerList = [];
        for (let i in this.maintainGroups) {
            if (this.maintainGroups[i].maintainGroupID == this.maintainGroupID) {
                console.log(this.maintainGroups[i]);
                this.isSubmit = 0;
                //恢复初始值
                this.selectManagerList = [
                    {
                        id: this.maintainGroups[i].groupManagerID,
                        name: this.maintainGroups[i].groupManagerTrueName
                    }
                ];
                this.selectTreeList = [
                    {
                        id: this.maintainGroups[i].organizationID,
                        name: this.maintainGroups[i].organizationName || '未分配'
                    }
                ];

                for (let obj of this.maintainGroups[i].userList) {
                    this.selectUserList.push({ id: obj.id, name: obj.username });
                }
                let tempNum = 0;
                let tempIsRemovable = true;
                if (this.maintainGroups[i].labelList) {
                    for (let j in this.maintainGroups[i].labelList) {
                        if (
                            this.maintainGroups[i].groupName ==
                            this.maintainGroups[i].labelList[j].labelName
                        ) {
                            tempNum = Number(j);
                            tempIsRemovable = false;
                        } else {
                            tempIsRemovable = true;
                        }
                        this.selectLabelList.push({
                            id: this.maintainGroups[i].labelList[j].labelID,
                            name: this.maintainGroups[i].labelList[j].labelName,
                            isRemovable: tempIsRemovable
                        });
                    }
                    let tempLableList = [...this.selectLabelList];
                    this.selectLabelList.splice(tempNum, 1, tempLableList[0]);
                    this.selectLabelList.splice(0, 1, tempLableList[tempNum]);
                }

                for (let obj of this.maintainGroups[i].reviewerList) {
                    this.selectReviewerList.push({ id: obj.id, name: obj.username });
                }
                this.groupName = this.maintainGroups[i].groupName;
                this.groupManagerID = this.maintainGroups[i].groupManagerID;
                this.groupDescription = this.maintainGroups[i].groupDescription;
                this.newCINotice = this.maintainGroups[i].newCINotice;
                this.cIChangeNotice = this.maintainGroups[i].cIChangeNotice;
                this.newCIReviewed = this.maintainGroups[i].newCIReviewed;
                this.cIChangeReviewed = this.maintainGroups[i].cIChangeReviewed;
                this.AutofindReviewed = this.maintainGroups[i].AutofindReviewed;
            }
        }
        // fix维护组管理所属组织bug
        // if (this.treeSelNode.id) {
        //   console.log("yeyeyeyyeyeye");
        //   this.selectTreeList = [
        //     { id: this.treeSelNode.id, name: this.treeSelNode.text }
        //   ];
        //   this.organizationID = this.treeSelNode.id;
        //   console.log(this.selectTreeList)
        //   console.log(this.organizationID)
        // }
        if (index == 1) {
            this.isNewMaintainGroup = true;
            this.selectManagerList = [];
            this.selectUserList = [];
            this.selectLabelList = [];
            this.selectReviewerList = [];
            this.isEditGroup = "新建维护组";
            this.isSubmit = 0;
            this.groupName = "";
            this.groupManagerID = "-1";
            this.groupDescription = "";
            this.newCINotice = true;
            this.cIChangeNotice = false;
            this.newCIReviewed = false;
            this.cIChangeReviewed = false;
            this.AutofindReviewed = false;
        } else {
            this.isNewMaintainGroup = false;
        }
        this.refreshUserList(-1);
        this.refreshMultiSelect(0);
        $('.selectpicker').selectpicker('val',this.groupName);
        if (index == 1) {
            $("#addMaintainGroupModal").modal("show");
        } else if (index == 2) {
            $("#MaintainGroupModal").modal("show");
        }
        // this.downOption = this.downOptions.filter((v: any) => {
        //     return v.name.indexOf(this.groupName) > -1;
        // });
    }

    //刷新多选框
    refreshMultiSelect(index: number) {
        if (
            (!this.newCIReviewed && this.cIChangeReviewed && index == 2) ||
            (this.newCIReviewed && !this.cIChangeReviewed && index == 1) ||
            (!this.newCIReviewed && !this.cIChangeReviewed && index == 0)
        ) {
            $("#reviewerDiv").css("display", "none");
            $("#reviewerDiv1").css("display", "none");
        } else {
            $("#reviewerDiv").show();
            $("#reviewerDiv1").show();
        }
    }
    addMaintainGroup() {
        // if (this.isEditGroup == "新建维护组") {
        //     this.organizationID = 0;
        // }
        if (this.selectManagerList.length > 0) {
            this.groupManagerID = this.selectManagerList[0].id;
        }
        if (this.selectTreeList.length > 0) {
            this.organizationID = this.selectTreeList[0].id;
        }
        if (this.groupName && this.groupManagerID) {
            this.isSubmit = 0;
        }
        if (!this.groupName && this.groupManagerID) {
            this.isSubmit = 1;
            toastr["warning"]("维护组名称不能为空", "维护组管理");
            return;
        }
        if (this.groupName && !this.groupManagerID) {
            this.isSubmit = 2;
            toastr["warning"]("维护组管理员不能为空", "维护组管理");
            return;
        }
        if (!this.groupName && !this.groupManagerID) {
            this.isSubmit = 3;
            toastr["warning"]("维护组名称和管理员不能为空", "维护组管理");
            return;
        }
        let groupMember = "",
            label = "",
            reviewer = "";
        if (this.selectUserList.length > 0) {
            for (let i = 0; i < this.selectUserList.length - 1; i++) {
                groupMember += this.selectUserList[i].id + ",";
            }
            groupMember += this.selectUserList[this.selectUserList.length - 1].id;
        }
        if (this.selectLabelList.length > 0) {
            let index = 0;
            for (let i = 0; i < this.selectLabelList.length - 1; i++) {
                label += this.selectLabelList[i].name + ",";
            }
            label += this.selectLabelList[this.selectLabelList.length - 1].name;
        }
        if (
            this.selectReviewerList.length > 0 &&
            (this.newCIReviewed || this.cIChangeReviewed || this.AutofindReviewed)
        ) {
            for (let i = 0; i < this.selectReviewerList.length - 1; i++) {
                reviewer += this.selectReviewerList[i].id + ",";
            }
            reviewer += this.selectReviewerList[this.selectReviewerList.length - 1]
                .id;
        }
        //拼接对象
        this.maintainGroupInfo["groupName"] = this.groupName;
        this.maintainGroupInfo["groupManagerID"] = this.groupManagerID;
        this.maintainGroupInfo["organizationID"] = this.organizationID;
        this.maintainGroupInfo["groupDescription"] = this.groupDescription;
        this.maintainGroupInfo["groupMember"] = groupMember;
        this.maintainGroupInfo["label"] = label;
        this.maintainGroupInfo["reviewer"] = reviewer;
        this.maintainGroupInfo["newCINotice"] = this.newCINotice ? 1 : 0;
        this.maintainGroupInfo["cIChangeNotice"] = this.cIChangeNotice ? 1 : 0;
        this.maintainGroupInfo["newCIReviewed"] = this.newCIReviewed ? 1 : 0;
        this.maintainGroupInfo["cIChangeReviewed"] = this.cIChangeReviewed ? 1 : 0;
        this.maintainGroupInfo["AutofindReviewed"] = this.AutofindReviewed ? 1 : 0;
        if (this.isSubmit == 0) {
            if (this.isEditGroup == "新建维护组") {
                let url = "maintainGroup/addMaintainGroup.do?";
                let param =
                    "maintainGroupInfo=" + JSON.stringify(this.maintainGroupInfo);
                this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                    if (data["code"] == "000000") {
                        console.log("new maintaingroup:" + data["data"]["maintainGroupID"]);
                        // this.getMaintainGroupList("private_init");
                        let url = "authorityOrg/associateMaintainGroup.do?";
                        let param =
                            "maintainGroupID=" +
                            data["data"]["maintainGroupID"] +
                            "&organizationID=" +
                            this.organizationID;
                        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                            if (data["code"] == "000000") {
                                this.treeChange = this.organizationID
                                let url =
                                    "maintainGroup/getMaintainGroupList.do?organizationID=" +
                                    this.organizationID + "&pageSize=9999";
                                this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                                    if (data.code == "000000") {
                                        if (data["data"]) {
                                            this.maintainGroups = data["data"].resultSet;
                                            this.getReviewMemberCount();
                                        }
                                    }
                                });
                            }
                        });
                        swal("保存成功", "", "success");
                    } else {
                        swal("保存失败", data.message, "error");
                    }
                });
            }
            if (this.isEditGroup == "维护组管理") {
                this.maintainGroupInfo["maintainGroupID"] = this.maintainGroupID;
                let url = "maintainGroup/modifyMaintainGroup.do?";
                let param =
                    "maintainGroupInfo=" + JSON.stringify(this.maintainGroupInfo);
                this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                    if (data["code"] == "000000") {
                        let url = "authorityOrg/associateMaintainGroup.do?";
                        let param =
                            "maintainGroupID=" +
                            this.maintainGroupID +
                            "&organizationID=" +
                            this.organizationID;
                        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                            if (data["code"] == "000000") {
                            }
                        });
                        // this.getMaintainGroupList("private_init");

                        swal("保存成功", "", "success");
                        this.goBack(false);
                    } else {
                        swal("保存失败", data.message, "error");
                    }
                });
            }
        }
    }
    //进入维护组详情页面
    showGroupDetail(groupID: number, isGroupManager: boolean) {
        this.maintainGroupID = groupID;
        this.isMaintainGroupManager = isGroupManager;
        this.getTree();
        this.checkGroupMember();
        this.checkAdmin();
        if (this.isDetail) {
            this.isDetail = false;
        } else {
            this.isDetail = true;
        }
    }
    //进入对应维护组待审实例列表页面
    showReviewList(groupID: number, isGroupManager: boolean) {
        this.maintainGroupID = groupID;
        this.isMaintainGroupManager = isGroupManager;
        this.selected = 2;
        this.isDetail = false;
    }

    memberRecordCount(groupID: number, isGroupManager: boolean) {
        this.maintainGroupID = groupID;
        this.selected = 3;
        this.sel = 3;
    }
    //进入维护组实例动态详情页面
    showConfigRecordList(groupID: number, isGroupManager: boolean) {
        // this.selected = 3;
        this.showOrNot(3);
        this.isDetail = false;
        this.maintainGroupID = groupID;
        // this.isMaintainGroupManager = isGroupManager;
    }
    //判断当前用户是否超级管理员
    checkAdmin() {
        let url = "maintainGroup/checkAdmin.do?";
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                if (data.data["isAdmin"] == 30 || data.data["isAdmin"] == 20) {
                    this.isAdmin = true;
                } else {
                    this.isAdmin = false;
                }
            } else {
                toastr["error"](data["message"], "维护组管理");
            }
        });
    }
    //判断当前用户是否属于所选维护组成员
    checkGroupMember() {
        let url =
            "maintainGroup/checkGroupMember.do?maintainGroupID=" +
            this.maintainGroupID;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.isGroupMember = data.data;
            } else {
                toastr["error"](data["message"], "维护组管理");
            }
        });
    }

    reMoveInstance() {
        this.getTree(this.tabKeyword, "fresh");
    }

    //取得资源管理树数据
    //获取模型组列表/根据关键字搜索
    getTree(tabKeyword?: string, value?: string) {
        tabKeyword == "" || tabKeyword == undefined
            ? (this.tabKeyword = "")
            : (this.tabKeyword = tabKeyword);

        let maintainGrouoID = "";
        if (this.selected == 0) {
            maintainGrouoID = this.maintainGroupID + "";
        }
        if (this.selected == 1) {
            maintainGrouoID = this.maintainGroupString;
        }
        let url =
            "module/getModuleLsit.do?keyword=" +
            this.tabKeyword +
            "&maintainGroupID=" +
            maintainGrouoID;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];
                if (value !== "fresh") this.openTree(this.tabs);
            }
        });
    }

    openTree(info: any) {
        for (let group of info) {
            var str = group.ParentCategoryName;
            var count = str.substr(str.indexOf("(") + 1, 1);
            if (group["Children"] != [] && Number(count) > 0) {
                for (let modgroup of group["Children"]) {
                    var str1 = modgroup.CategoryName;
                    var count1 = str1.substr(str1.indexOf("(") + 1, 1);
                    if (modgroup["Children"] != [] && Number(count1) > 0) {
                        this.tabInfos = modgroup["Children"][0]["moduleID"];
                        this.isUseable = modgroup["Children"][0]["isUsable"];
                        this.selectModelID = this.tabInfos;
                        this.ulShowF1 = 1;
                        this.ulShowF2 = 1;
                        this.selectCateID = modgroup.CategoryID;
                        this.selectParID = group.ParentCategoryID;
                        return;
                    }
                }
            }
        }
        for (let group of info) {
            if (group["Children"] != []) {
                //获取第一个组下的第一个模型id 第一组下没就找第二组
                for (let modgroup of group["Children"]) {
                    if (modgroup["Children"] != []) {
                        this.tabInfos = modgroup["Children"][0]["moduleID"];
                        this.isUseable = modgroup["Children"][0]["isUsable"];
                        this.selectModelID = this.tabInfos;
                        this.ulShowF1 = 1;
                        this.ulShowF2 = 1;
                        this.selectCateID = modgroup.CategoryID;
                        this.selectParID = group.ParentCategoryID;
                        return;
                    }
                }
            }
        }
        this.ulShowF1 = 0;
        this.ulShowF2 = 0;
        this.tabInfos = "";
        this.selectParID = "";
        this.selectCateID = "";
        this.selectModelID = "";
        this.keyword = "";
    }

    //第一层par收缩手撸方法 改变选中样式
    togglePar(index: any) {
        if (index == this.selectParID && this.ulShowF1 == 1) {
            this.ulShowF1 = 0;
        } else {
            this.selectParID = index;
            this.ulShowF1 = 1;
        }
    }

    //第二层tab收缩手撸方法 改变选中样式
    toggleTab(id2: any, id1: any) {
        this.selectParID = id1;
        if (this.selectCateID == id2 && this.ulShowF2 == 1) {
            this.ulShowF2 = 0;
        } else {
            this.selectCateID = id2;
            this.ulShowF2 = 1;
        }
        for (let i in this.tabs) {
            if (this.tabs[i].ParentCategoryID == id1) {
                this.selectParID = id1;
                for (let j in this.tabs[i]["Children"]) {
                    if (this.tabs[i]["Children"][j]["CategoryID"] == id2) {
                        this.selectCateID = id2;
                    }
                }
            }
        }
    }

    isUseable: boolean;

    //第三层tab收缩手撸方法 id发送给父 改变选中样式
    tabClick(tabInfos: any, id2: any, useable: any) {
        this.isUseable = useable;
        this.tabInfos = tabInfos;
        this.selectCateID = id2;
        for (let i in this.tabs) {
            if (this.tabs[i].ParentCategoryID == this.selectParID) {
                for (let j in this.tabs[i]["Children"]) {
                    if (this.tabs[i]["Children"][j]["CategoryID"] == id2) {
                        for (let k in this.tabs[i]["Children"][j]["Children"]) {
                            if (
                                this.tabs[i]["Children"][j]["Children"][k]["moduleID"] ==
                                tabInfos
                            ) {
                                this.selectModelID = tabInfos;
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
        // let maintainList: any;
        this.selected = 0;
        // if (this.keyword == "") {
        //     maintainList = "private_init";
        // } else {
        //     maintainList = this.keyword;
        // }
        if (this.organizationID == 252) {
            let url = "maintainGroup/getMaintainGroupList.do?";
            let param = "pageSize=" + 9999;
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data.code == "000000") {
                    this.maintainGroups = data["data"].resultSet;
                    this.getReviewMemberCount();
                }
            });
            // this.getMaintainGroupList("private_init")
        } else {
            let url = "maintainGroup/getMaintainGroupList.do?organizationID=" + this.organizationID + "&pageSize=9999";
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data.code == "000000") {
                    this.maintainGroups = data["data"].resultSet;
                    this.getReviewMemberCount();
                }
            });
        }
        console.log("goback");
        // this.getMaintainGroupList("private_init");
    }
    getSelectManagerList(currentList: any) {
        this.selectManagerList = currentList;
        this.refreshUserList(0);
    }
    getSelectUserList(currentList: any) {
        this.selectUserList = currentList;
        this.refreshUserList(0);
    }
    getSelectLabelList(currentList: any) {
        this.selectLabelList = currentList;
    }
    getSelectTreeList(currentList: any) {
        this.selectTreeList = currentList;
        // this.refreshUserList(0);
    }
    getSelectReviewerList(currentList: any) {
        this.selectReviewerList = currentList;
        this.refreshUserList(0);
    }

    addItem(addItem: string) {
        // let tempList = [...this.totalList];
        // let tempCurList = [...this.currentList];
        // tempCurList.push({id:this.currentList.length,name:addItem});
        // tempList.push({id:this.totalList.length,name:addItem});
        // this.totalList = tempList;
        // this.currentList = tempCurList;
    }

    closeMaintainGroup() {
        this.addWindowMask();
        if (!this.isClickCloseGroup) {
            this.isClickCloseGroup = true;
        } else {
            this.isClickCloseGroup = false;
        }
    }
    confirmCloseGroup() {
        let url =
            "maintainGroup/closeMaintainGroup.do?maintainGroupID=" +
            this.maintainGroupID;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            this.cancelCloseGroup();
            if (data["code"] == "000000") {
                swal("关闭成功", "", "success");
            } else {
                swal("关闭失败", data.message, "error");
            }
        });
        this.getMaintainGroupList("private_init");
    }
    cancelCloseGroup() {
        this.isClickCloseGroup = false;
        $("#windowMask").remove();
    }

    changeMaintainGroupIDed(id: any) {
        this.maintainGroupID = id;
    }
    //添加遮罩层
    addWindowMask() {
        let ngthis = this;
        let mask =
            '<div id="windowMask" unselectable="on" style="display:display;background:#000;filter:alpha(opacity=10);opacity:0.3;left:0px;top:0px;position:fixed;height:100%;width:100%;overflow:hidden;z-index:10000;"></div>';
        $("body").append(mask);
        $("#windowMask").on("click", function () {
            ngthis.cancelCloseGroup();
        });
    }

    //添加新建维护组的维护组名称下拉了选项
    isShowDownList: boolean = false;
    downOption: Array<string>;
    downOptions: Array<string> = [];
    showDownList(bool: boolean) {
        this.isShowDownList = !this.isShowDownList;
        if (bool) {
            this.downOption = this.downOptions.filter((v: any) => {
                return v.name.indexOf(this.groupName) > -1;
            });
        } else {
            this.isShowDownList = bool;
        }
    }

    //获取应用系统的实例数据，这里将所有的实例名称放到数组里面了

    getSystemList() {
        let ngthis = this;
        //http://192.168.30.13:8080/instance/getInstanceByModuleName.do?moduleName=应用系统
        let url = "instance/getInstanceByModuleName.do?moduleName=应用子系统";
        // let params = "moduleName=应用系统";
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == "000000") {
                // for(let item of data.data) {
                //     this.downOptions.push(item)
                // }
                this.downOptions = data.data;
                for (var i = 0; i < this.downOptions.length; i++) {
                    $('.selectpicker').append('<option value="' + this.downOptions[i]['name'] + '">' + this.downOptions[i]['name'] + '</option>');
                }
                $('.selectpicker').selectpicker('refresh');
        
                $('.selectpicker').on('changed.bs.select', function (e: any, clickedIndex: number, isSelected: any, previousValue: any) {
                    if(ngthis.downOptions[clickedIndex-1]){
                        ngthis.selectedItem(ngthis.downOptions[clickedIndex-1])
                    }
                    
                });
            }
        });
    }
    selectedItem(item: any) {
        let systemName = [];
        let url =
            "instance/getRelationshipedInstance.do?moduleID=" +
            item.moduleID +
            "&instanceID=" +
            item.moduleInstanceID;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                systemName = data.data.filter((v: any) => {
                    return v.ralationshipModule == "应用系统";
                });
                if (systemName.length > 0 && systemName[0].instance.length > 0) {
                    this.groupName = systemName[0].instance[0]["名称"] + "_" + item.name;
                    this.selectLabelList[0] = { name: systemName[0].instance[0]["名称"] };
                    this.selectLabelList[1] = { name: item.name };
                } else {
                    this.groupName = item.name;
                    this.selectLabelList[0] = { name: item.name };
                }
            }
        });
        this.isShowDownList = false;
    }

    filterList() {
        this.isShowDownList = true;
        this.downOption = this.downOptions.filter((v: any) => {
            return v.name.indexOf(this.groupName) > -1;
        });
        this.selectLabelList[0] = { name: this.groupName };
    }
}
