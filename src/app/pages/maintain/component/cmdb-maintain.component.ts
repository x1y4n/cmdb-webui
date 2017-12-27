import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, enableProdMode } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import { CmdbMaintainTableComponent } from '../../../core/table/component/cmdb-maintain-table.component'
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

    //用户列表
    userList: any = [];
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

     //表格数据
    data: Array<any> = []
    //选中rowid name
    selRowID: string = ''
    selRowName: string = ''

    //所有表头字段
    allRow: Array<any> = []


    //认领flag
    maintian: string = '0'
    //table关键字搜索
    keywords: string = ''
    //高级搜索
    advancedSearch: any = {}

    //属性分组
    attrGroup: Array<any> = []
    //属性数据
    attrData: Array<any> = []
    //模型关系
    relaData: Array<any> = []
    //实例属性名称和值
    insAttrData: Array<any> = []
    //detial显示rela 或 attr
    attrOrRela: number = 0
    //实例关系
    InsRela: Array<any> = []

    //时间轴数据
    timelineData: Array<any> = []


    //所有关系分组
    allRelaGroup: Array<any> = []
    //选中的row跳转实例详情
    selModuleID: string = ''
    insData: Array<any>[]
    insOrder: Array<any> = []//记顺序
    ind: number = 0
    selTableInfo: any = {}
    allTh: any = []
    newModuleInsRela: object = {}
    //新建模型实例tab页
    newModInsFlag: number = 1


    //页面宽度变化传给子
    width: number

    //分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1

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
        this.labelList = [{"name":"集中交易系统","id":1},{"name":"易阳指","id":2},{"name":"恒生PB","id":3},{"name":"迅投PB","id":4}];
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
        this.selected = index;
    }

    getMaintainGroupList() {
        let ngthis = this;
        let url = 'maintainGroup/getMaintainGroupList.do?';
        let param = "keyword=" + this.keyword + "&pageSize=" + 9999;
        this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
            if (data['code'] == '000000') {
                ngthis.maintainGroups =  data['data'].resultSet;
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }
    getUserList() {
        let url =  'authorityRole/getUserByRoleID.do?'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.userList = data.data
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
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
            this.groupManagerID = selectData[0].id;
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
        this.selectUserList = $("#select2-multiple1").select2("data");
        this.selectLabelList = $("#select2-multiple2").select2("data");
        let groupMember = "", label="";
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
        //拼接对象
        this.maintainGroupInfo["groupName"] = this.groupName;
        this.maintainGroupInfo["groupManagerID"] = this.groupManagerID;
        this.maintainGroupInfo["groupDescription"] = this.groupDescription;
        this.maintainGroupInfo["groupMember"] = groupMember;
        this.maintainGroupInfo["label"] = label;
        this.maintainGroupInfo["newCINotice"] = this.newCINotice ? 1 : 0;
        this.maintainGroupInfo["cIChangeNotice"] = this.cIChangeNotice ? 1 : 0;
        this.maintainGroupInfo["newCIReviewed"] = this.newCIReviewed ? 1 : 0;
        this.maintainGroupInfo["cIChangeReviewed"] = this.cIChangeReviewed ? 1 : 0;
        if(this.isSubmit == 0){
            let url = 'maintainGroup/addMaintainGroup.do?';
            let param = "maintainGroupInfo="+JSON.stringify(this.maintainGroupInfo);
            this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("新建维护组成功", "维护组管理");
                }else {
                    toastr["error"](data['message'], "维护组管理")
                }
            })
        }
    }
    //显示维护组实例明细
    showGroupDetail(groupID: number) {
        if(this.isDetail){
            this.isDetail = false;
        }else{
            this.isDetail = true;
        }
        this.getTree();
    }


    //分页
    pageChange(selectPage: any) {
        if (selectPage == undefined) {
            this.selectPage = 1
        } else {
            this.selectPage = Number(selectPage);
        }
    }
    //取得表格数据 params:moduleID maintain  keyword advancedSearch
    getData() {
        if (this.selectPage == undefined) {
            this.selectPage = 1
        }
        if (this.tabInfos && this.tabInfos != '') {
            let url = 'warehouse/getWarehouseInstance.do?moduleID=' + this.tabInfos + '&maintain=' + this.maintian + '&pageNum=' + Number(this.selectPage)
            let params = 'keyword=' + this.keywords + '&advancedSearch=' + this.advancedSearch
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    this.keywords = ''
                    this.totalPage = data['data'].pageCount
                    this.curPage = data['data'].pageNum
                    this.selectPage = data['data'].pageNum
                    this.data = data['data']['resultSet']
                } else {
                    toastr["error"](data['message'], '提示：');
                }
            });
        }
    }
    //取得所有表头给子组件
    getAllRow() {
        let url = 'warehouse/getWarehouseInstanceAttributes.do?moduleID=' + this.tabInfos

        this.allRow = [{ attributesName: "标签" }, { attributesName: "配置类型" }, { attributesName: "所属维护组" }, { attributesName: "更新时间" }]
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                for (let i = 0; i < data['data'].length; i++) {
                    this.allRow.push(data['data'][i])
                }
            } else {
                toastr["error"](data['message'], '提示：');
            }
        });
    }

    //取得资源管理树数据
    //获取模型组列表/根据关键字搜索    
    getTree(tabKeyword?: string) {
        (tabKeyword == '' || tabKeyword == undefined) ? this.tabKeyword = '' : this.tabKeyword = tabKeyword;
        let url = 'module/getModuleLsit.do?keyword=' + this.tabKeyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            console.log(JSON.stringify(data))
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
                                this.getAllRow()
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
        this.selectParID = index
        if (this.ulShowF1 == 0) {
            this.ulShowF1 = 1
        } else {
            this.ulShowF1 = 0
        }
    }

    //第二层tab收缩手撸方法 改变选中样式
    toggleTab(id2: any, id1: any) {
        this.selectParID = id1
        this.selectCateID = id2
        this.ulShowF1 = 1
        if (this.ulShowF2 == 0) {
            this.ulShowF2 = 1
        } else {
            this.ulShowF2 = 0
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
        this.selectPage = 1
        this.curPage = 1
        this.maintian = '0'
        this.keywords = ''
        this.getAllRow()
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

//子发送来的双击row的id
    showDetail(row: any) {
        this.selRowID = row.ModuleInstanceID
        this.selRowName = row.ModuleName
        console.log(this.selRowID)
        this.attrOrRela = 0
        this.getAttrData()
        this.getAttrGroup()
        this.findInsById()
        this.getInsRela()
        this.getTimeLineData()
        $('#rowDetail').modal('show')

    }
    //搜索关键字
    keyChange(keyChange: string) {
        this.keywords = keyChange
        this.selectPage = 1
        this.curPage = 1
        this.getData()
    }
    //获取table选中表头
    selTitChange(params: any) {
        this.curPage = 1
        this.selectPage = 1
        if (params.flag == 0) {
            let obj = {}
            for (let tit of params.datas) {
                obj[tit] = ''
            }
            this.advancedSearch = JSON.stringify(obj)
        } else {
            this.advancedSearch = JSON.stringify(params.datas)
        }
        this.getData()
    }

    //获取认领过滤选择
    maintChange(maintain: string) {
        this.maintian = maintain
        this.selectPage = 1
        this.curPage = 1
        this.getData()
    }

    //获取模型下数据
    getAttrData() {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.attrData = data['data'];

            } else {
                toastr["error"](data['message'], '提示：');
            }

        });
        // this.data = data['data'];
    }

    //获取模型属性分组
    getAttrGroup() {
        let url = 'attributesGroup/getAttributesGroup.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.attrGroup = data['data']
            } else {
                toastr["error"](data['message'], '提示：');
            }
        })
    }

    //获取实例关系
    getInsRela() {
        let url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + this.selRowID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.InsRela = data['data']

            } else {
                toastr["error"](data['message'], '提示：');

            }
        })

    }

    //根据模型id查实例
    findInsById() {
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + this.selRowID + '&pageSize=99999&pageNum=1'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.insAttrData = data['data']['resultSet'][0]

            } else {
                toastr["error"](data['message'], '提示：');
            }
        })
        // console.log(this.relaIns)
    }

    uploadFlag(flag: any) {
        this.selectPage = 1
        this.curPage = 1
        this.getData()
    }

    //获取时间轴数据
    getTimeLineData() {
        let url = 'warehouse/getRecord.do?moduleID=' + this.tabInfos + '&instanceID=' + this.selRowID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.timelineData = data['data']

            } else {
                toastr["error"](data['message'], '提示：');
            }
        })
    }




    //双击进去
    //获取所有关系分组
    getAllRelaGroup(moduleID?: string) {
        let url = ''
        if (moduleID && moduleID != undefined) {
            url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID
        } else {
            url = 'ralationshipGroup/getRalationshipGroupList.do'
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaGroup = data['data']
            }
        })
    }

    //获取实例信息 双击后调用
    getSelIns(data: any) {
        this.newModInsFlag = 1
        this.ind = 0
        console.log(data)
        this.insAttrData = data.data
        this.getAttrDatas(data.moduleID)
        this.getAllRelaGroup(data.moduleID)
        let param = {
            ID: data.data.ID,
            名称: data.name,
            moduleID: data.moduleID
        }
        this.getInsInfo(param)
        this.insOrder.push(param)
        this.ind += 1
        $('#showInstance').modal('show')
    }
    //子发送来的双击row的id
    clickInsInfo(data: any) {
        let param = {
            ID: data.ID,
            名称: data['名称'],
            moduleID: data.moduleID
        }
        this.insOrder.push(param)
        this.ind += 1
        this.getInsInfo(param)
        this.getAllRelaGroup(data.moduleID)

    }
    //得到点进去的实例信息
    getInsInfo(data: any) {
        console.log(data)
        this.selRowID = data.ID
        this.selRowName = data['名称']
        this.selModuleID = data.moduleID
        console.log(this.selRowID)
        this.getAttrGroup()
        this.getInsRelas(this.selModuleID, this.selRowID)
    }

    //获取实例关系
    getInsRelas(moduleID: string, insID: string) {
        let curThis = this
        let url = 'instance/getRelationshipedInstance.do?moduleID=' + moduleID + '&instanceID=' + insID
        curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                curThis.InsRela = data['data']
                for (let arr of curThis.InsRela) {
                    if (arr['instance'].length > 0) {
                        for (let insArr of arr['instance']) {
                            let param1 = curThis.findInsByIds(arr['ralationshipedRelaModuleID'], insArr['id'], arr.ralationshipID)
                            let param2 = curThis.getAttrDatas(arr['ralationshipedRelaModuleID'], arr.ralationshipID)
                        }
                    }
                }

            } else {
                toastr["error"](data['message'], '提示：');

            }
        })

    }

    //获取模型下数据 获取th
    getAttrDatas(moduleID: string, relaID?: string) {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.attrData = data['data'];
                if (relaID != undefined) {

                    let obj = {}
                    this.allTh[relaID] = data['data']
                }

            } else {
                toastr["error"](data['message'], '提示：');
            }

        });
        // this.data = data['data'];
    }



    //根据模型id查实例
    findInsByIds(moduleID: string, insID: string, relaID: string) {
        let url = 'instance/queryInstance.do?moduleID=' + moduleID + '&instanceID=' + insID + '&pageSize=99999&pageNum=1'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.selTableInfo[relaID] = data['data']['resultSet']
            } else {
                toastr["error"](data['message'], '提示：');
            }
        })
        // console.log(this.relaIns)
    }


    //返回记住顺序
    backIns() {
        if (this.ind < 0) {
            return
        }
        //判断顺序变量长度

        if (this.ind == 0) {
            this.getAllRelaGroup(this.tabInfos)
            $('#showInstance').modal('hide')
            this.newModInsFlag = 1
            this.ind = 0

        } else {
            this.ind = this.ind - 1
            this.getInsInfo(this.insOrder[this.ind - 1])
            this.getAllRelaGroup(this.insOrder[this.ind - 1]['moduleID'])
            this.insOrder.splice(this.ind - 1, 2)
        }

    }


}

