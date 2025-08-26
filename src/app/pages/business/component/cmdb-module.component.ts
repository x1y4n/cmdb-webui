import { Component, OnInit, Input, AfterViewInit, ComponentFactory, EventEmitter, Output, OnChanges, SimpleChanges, SimpleChange, ComponentRef, ViewChild, ViewContainerRef, AfterViewChecked } from '@angular/core';
import { Jsonp } from '@angular/http';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { ZorkPagingComponent } from '../../../core/paging/component/zork-paging.component';
import { ZorkTopoComponent } from '../../../core/topology/component/zork-topo.component'
import 'rxjs/Observable';

declare var $: any;
declare var jQuery: any;
declare var toastr: any;
declare var layer: any;
// require('jquery-ui')
import 'jquery-ui'
import { formArrayNameProvider } from '@angular/forms/src/directives/reactive_directives/form_group_name';
import { X_OK } from 'constants';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

// import { MultipleSearchComponent } from '../../../core/dropdown/component/multiple-search.component';
// import { SingleSearchComponent } from '../../../core/dropdown/component/single-search.component'

declare var toastr: any;
declare var config: any;
declare var swal: any
@Component({
    selector: 'cmdb-module',
    templateUrl: '../view/cmdb-module.component.html',
    styleUrls: ['./style.css']
})
export class CmdbModuleComponent implements OnInit, OnChanges {

    @Output() event = new EventEmitter();
    // @ViewChild('dynSel', { read: ViewContainerRef })
    // protected dynSel: ViewContainerRef;

    uploader: FileUploader = new FileUploader({
        url: "moduleAttributes/importAttribute.do",
        method: "POST",
        allowedFileType: ['xls'],
        allowedMimeType: ['xls/xlsx'],
        removeAfterUpload: true,
        isHTML5: false,
        autoUpload: false
    });
    wait: any
    fileList: FileList
    //初始化页面
    isOninit: number = 1;
    //切换tab页面
    show: number = 3; //初始化为ci页面
    isClickNode: boolean = false;
    //模型数据
    data: Array<any> = [{
        "attributesGroupID": 0,
        "attributesGroupName": '',
        "attributesID": 0,
        "attributesName": '',
        "attributesType": '',
        "createTime": 0,
        "createUser": '',
        "instanceColumnName": '',
        "isCode": false,
        "isRequired": false,
        "islabel": false,
        "issable": true,
        "length": '',
        "level": '',
        "moduleID": ''
    }]

    //全部模型数据包括不可用
    datas: Array<any> = [{
        "attributesGroupID": 0,
        "attributesGroupName": '',
        "attributesID": 0,
        "attributesName": '',
        "attributesType": '',
        "createTime": 0,
        "createUser": '',
        "instanceColumnName": '',
        "isCode": false,
        "isRequired": false,
        "islabel": false,
        "issable": true,
        "length": '',
        "level": '',
        "moduleID": '',
        "source": '',
        "maintainWey": '',
        "sourceAttrName": '',
    }]

    //CICode特殊处理
    CICodeData: any = {
        "attributesGroupID": 0,
        "attributesGroupName": '基础属性',
        "attributesID": -1,
        "attributesName": 'CICode',
        "attributesType": 'STRING',
        "createTime": 0,
        "createUser": '',
        "instanceColumnName": 'CICode',
        "isCode": false,
        "isRequired": false,
        "islabel": false,
        "issable": true,
        "length": '',
        "level": '',
        "moduleID": ''
    };


    //接父组件传来的tabid
    @Input()
    tabInfos: any;

    selectedModuleName:''
    clickInsInfoID: any = {}


    clickInsInfoIDs: any
    //当前模型名称
    curModuleName: ''

    @Input()
    isRefresh: boolean

    isCurrentInstance: boolean = false

    //属性列表为空时将编辑显示新建
    onlyNew: number = 1

    // 是否必填
    isrelaRequire = true
    // 是否展示到表格
    isShowAsList = false
    relaRequireOption = [{ label: '是', value: true }, { label: '否', value: false }]


    //模型属性分组
    attrGroup: Array<any> = []

    testDate: Array<any> = []
    @Input()
    selectedInstanceID: number = 0;

    layui: any
    //关系列表展现方式 1为表格 2为图形
    relaTabFlag: number = 1

    //模型关系数据
    relaData: Array<any> = []
    //所有模型关系
    allRelaData: Array<any> = []
    //所有模型
    allModule: Array<any> = []
    //选中编辑的row
    relaSelRow: string = ''
    //编辑关系类型和分组
    editRelaFlag: boolean = false
    //修改后的关系类型 和 关系分组 id
    ralationshipTypeID: string = ''
    ralationshipGroupID: string = ''


    //显示文件选择 1属性 2CI 3入库 4上架 5下架
    upFile1: boolean = false
    upFile2: boolean = false
    upFile3: boolean = false
    upFile4: boolean = false
    upFile5: boolean = false

    //创建模型关系
    newRelaData: Object = {}

    //模型CI数据
    moduleInst: Array<any> = []
    moduleInstance: any = []
    //模型CIName
    moduleInstanceName: Array<any> = []
    //这些没用
    //新建模型CI
    //newModuleIns: object = {}
    //新建模型CI关系
    //newModuleInsRela: object = {}
    //新建模型CItab页
    newModInsFlag: number = 1

    //CI编辑模型
    editModuleIns: Object = {}

    editModuleInsRole: Object = {}
    //验证CI输入
    validInsFlag: string = ''

    //模型CI分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1
    totalNumber: number = 1


    //页面的高度自适应
    pageHeight: string
    tabHeight: number

    //时间轴数据
    timelineData: Array<any> = []
    timelineDatas: Array<any> = []
    //关联模型CI
    relaIns: any[] = []
    //保存新建编辑CI
    saveInsArr: Object = {}
    //编辑属性CI关系
    editAttrInsRela: Array<any> = []
    //拼接数据传给子
    seled: Array<any> = []

    //保存属性分组对应role
    saveRole: any = {}

    //CI拓扑/模型拓扑区分字段
    moduleOrInstance: string;
    topoGraphSelected: any;
    indicator: string;
    type: string;

    //获取role
    allRole: Array<any> = []
    //获取已关联的role
    selRole: any = {}
    //新增属性分组showornot
    newAttrGroup: boolean = false
    //编辑属性分组showornot
    editAttrG: boolean = false
    //编辑属性组名
    editAGName: Object = {}
    //选中属性组
    selGp: string = ''

    //所有关系分组
    allRelaGroup: Array<any> = []
    //选择所选关系分组
    selRelaGroup: string = ''
    //新增关系分组showornot
    newRelaGroup: boolean = false
    //编辑关系分组showornot
    editRelaG: boolean = false
    //编辑关系组名
    editRGName: Object = {}
    //选中关系组
    selRelaGp: string = ''
    //获取关系role
    allRelaRole: Array<any> = []
    //获取已关联的role
    selRelaRole: any = {}

    secondList: any[] = [];
    //导出时是否选择关系
    haveRela: boolean = false;

    //显示浮动框
    showFloatTip: number
    //类型名称
    typeName: string = ''
    //选择为下拉菜单时浮动框
    showOption: boolean = false
    //下拉菜单写数据
    optionData: Object = {}
    optionEdit: Array<any> = []
    //所有下拉菜单数据数组 最终数据
    allOptionData: any = {}
    //属性名字 optionData的key
    optionName: string = ''
    //属性名称修改前的值
    attrPreName: string = ''

    //选择为引用时浮动框
    showReference: boolean = false
    //获取所有模型信息
    allModuleInfo: any = {}
    //用户选择module
    attrModuleSel: any = {}
    //引用最终数据
    refData: Array<any> = []
    //当为引用 下拉菜单时 行数
    rowInd: number = null

    doFlag: Number = Math.random()

    //CI下拉菜单最终数据
    selOptions: any = {}
    //CI引用数据
    insRefData: any = {}

    // CI搜索框
    relationshipModuleList: any = [];
    relashipModuleList: any = {}
    relationshipModule: string = "999999"
    relationshipModule2: string = "999999"

    //CI引用的最终数据
    selRef: any = {}

    //所有下拉菜单数据数组 最终数据
    allOptionDatas: Array<any> = [];

    //输入keyword传给父
    @Output()
    keyChange: EventEmitter<any> = new EventEmitter<any>()
    //关键字搜索
    relaKeyword: string = ''
    relaKeyword2: string = ''

    ralationshipID: string = ''
    @Output()
    relationID: EventEmitter<any> = new EventEmitter<any>()

    //拖动当前rowid
    curRowID: number

    exlName: string

    //选中的row跳转CI详情

    nextAttrData: Array<any> = []

    selModuleID: string = ''
    selRowID: string = ''
    selRowName: string = ''
    attrData: Array<any> = []
    insData: Array<any>[]
    InsRela: Array<any> = []
    insAttrData: Array<any> = []
    ind: number = 0
    selTableInfo: any = {}
    allTh: any = {}

    title: string = ''

    //是否可以拖动
    draggable: boolean = true

    options: string = ''
    //所有模型信息只用在引用
    allModuleDatas: Array<any> = []

    //当前模型所有信息
    allInfo: Array<any> = []

    //是否为超级管理员身份
    isSuperAdmin: string = 'false'

    //CI表前面的复选框 后期加的需求 在不改动原先稳定的情况下另想方式解决
    instanceCheckbox: Array<any> = []
    //全选复选框
    allInsCheck: boolean = false

    //查询CI关键字
    // insKeyword: string = ''

    //新增属性锚点id
    indID: string = ''

    loadingList: number = 0;

    //CI改变 左边要刷树
    @Output()
    instanceChange: EventEmitter<any> = new EventEmitter<any>()

    @ViewChild('pages') pageComponent: any


    exportLoading: number = 0;
    // loading flag
    // anchor
    loading: number = 0;
    loadingType: string = '';
    // row checked flag
    clickedNum: number;

    isReferenceAttr: any = false;
    showAsList: any = false;
    modalList: any[] = [];
    oldModalList: any[] = [];
    ids: any[] = [];

    checkRela:any = [];  // 导出时多选关系
    // 导出时关系多选
    allRelaChecked = false;
    RelaIndeterminate = false;
    isDeletable: any = false
    disabledSave: any = true
    initIdList: any = []
    changeObject:any = {}


    // ci上下架 弹窗
    upVisible: boolean = false;
    upSwitchValue: boolean = false;
    downVisible: boolean = false;
    downSwitchValue: boolean = false;

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) {
        this.isOninit = 1

    }

    ngOnInit() {
        this.isSuperAdmin = this.CmdbService.getIsAdmin()
        this.pageHeight = (document.documentElement.clientHeight - 100) + 'px'
        this.tabHeight = document.documentElement.clientHeight - 125

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = (document.documentElement.clientHeight - 100) + 'px'
                this.tabHeight = document.documentElement.clientHeight - 125
            });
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
        let url = 'module/getAllModuleList.do?selected=' + ''
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                // this.allModuleInfo = data['data']
                this.allModuleDatas = data.data
            } else {

            }
        })
        

        
    }
    isSelectOptionLoading:boolean = false
    selectOptionList:any = {}
    //引用选项太多时取前100
    onSearchOption(value: string,aid:number){
        this.isSelectOptionLoading = true
        let url = 'moduleAttributes/getAttributesReference2.do?attributesID=' + aid + "&keyword=" + value
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.selectOptionList[aid] = data.data
                this.isSelectOptionLoading = false
            }
        })
    }
    // 表格名称长度
    getStyle(th: string) {
        if (th === '名称' || th === '机柜编号') {
            return {
                'min-width': '50px',
                'max-width': 'fit-content',
                'text-align': 'center',
                'word-break': 'keep-all',
                'white-space': 'nowrap',
                'overflow': 'hidden',
                'text-overflow': 'ellipsis'
            }
        } else {
            return {
                'min-width': '50px',
                'max-width': '110px',
                'text-align': 'center',
                'word-break': 'keep-all',
                'white-space': 'nowrap',
                'overflow': 'hidden',
                'text-overflow': 'ellipsis'
            }
        }
    }
    //获取时间轴数据
    getTimeLineData(moduleID: string, instanceID: string) {
        let that = this;
        let url = 'warehouse/getRecord.do?moduleID=' + moduleID + '&instanceID=' + instanceID
        that.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                that.timelineDatas = data.data
                that.timelineData = []
                that.timelineDatas.forEach((item: any) => {
                    if (item.description == null) {
                        const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': '', 'oldData': '', 'newData': item.content.substring(item.content.indexOf(" "), item.content.length), 'time': item.time, 'changeFormNumber': item.changeFormNumber }
                        that.timelineData.push(T)
                    } else {
                        var fit = item.content.substring(item.content.indexOf(" "), item.content.indexOf("关")).trim()
                        if (fit == '删除' || fit == '新增' || fit == '新增-待审批') {
                            const L = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': ' ', 'oldData': item.content.substring(item.content.indexOf(" "), item.content.indexOf("系") + 1).trim(), 'newData': item.description.substring(item.description.indexOf("与"), item.description.indexOf("系") + 1), 'time': item.time,'changeFormNumber': item.changeFormNumber }
                            that.timelineData.push(L)
                        } else {
                            if (item.description.indexOf('[') != -1) {

                                for (let temp of item.description.split('，')) {
                                    if (temp.length > 0) {
                                        temp = temp + '，'
                                        const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': temp.substring(temp.indexOf("[") + 1, temp.indexOf("]由")), 'oldData': temp.substring(temp.indexOf("由[") + 2, temp.indexOf("]改")), 'newData': temp.substring(temp.indexOf("为[") + 2, temp.indexOf("]，")), 'time': item.time,'changeFormNumber': item.changeFormNumber }
                                        that.timelineData.push(T)
                                    }

                                }
                            } else {
                                const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': '', 'oldData': '', 'newData': item.description, 'time': item.time,'changeFormNumber': item.changeFormNumber }
                                that.timelineData.push(T)
                            }

                        }
                    }
                })
            }
          })
        return true;
    }

    judgeIsarray(temp:any){
        return Array.isArray(temp)
    }

    getTip(temp: any){
        let r = ''
        for(let i of temp){
            r = r + i['名称'] + ','
        }
        return r
    }

    showLayer(name: any, id: any, groupTest: any, dataTest: any, editModuleInsTest: any, moudleTest: any, selOptionsTest: any, selRefTest: any, CICode: any, type: any, allOptionData: any, insRefData: any) {
        var that = this;
        var mlength = that.modalList.length;
        that.ids.push(id);
        var tempmodal = {
            modalId: id,
            allRelaGroup: groupTest,
            data: dataTest,
            allInfo: moudleTest,
            editModuleIns: editModuleInsTest,
            selOptions: selOptionsTest,
            selRef: selRefTest,
            curIndex: 1,
            CICode: CICode,
            isLoadingFinish: false,
            type: type,
            allOptionData: allOptionData,
            insRefData: insRefData,
            isFade: true,
            timelineData: that.timelineData,
            showTime: false,
        };
        var tempmodal2 = JSON.parse(JSON.stringify(tempmodal));
        that.modalList.push(tempmodal);
        that.oldModalList.push(tempmodal2);
        setTimeout(() => {
            layer.open({
                type: 1,
                title: name + ' -- ' + editModuleInsTest.Name,
                content: $(`#${id}`),
                area: ['1150px', '650px'],
                shade: 0,
                maxmin: true,
                moveOut: true,
                offset: 'auto',
                zIndex: layer.zIndex,
                success: function (layero: any) {
                    layer.setTop(layero);
                    layer.close(that.wait);
                },
                cancel: function (index: any) {
                    let nowModal;
                    let oldModal;
                    for (let temp of that.modalList) {
                        if (temp.modalId == id) {
                            nowModal = temp;
                        }
                    }
                    for (let temp of that.oldModalList) {
                        if (temp.modalId == id) {
                            oldModal = temp;
                        }
                    }
                    if (JSON.stringify(oldModal.allInfo) == JSON.stringify(nowModal.allInfo) && JSON.stringify(oldModal.editModuleIns) == JSON.stringify(nowModal.editModuleIns) && JSON.stringify(oldModal.selOptions) == JSON.stringify(nowModal.selOptions) && JSON.stringify(oldModal.selRef) == JSON.stringify(nowModal.selRef)) {
                        layer.close(index);
                    } else {
                        layer.confirm('是否要保存', {
                            btn: ['保存', '取消'], //按钮
                            zIndex: layer.zIndex,
                            success: function (layero: any) {
                                layer.setTop(layero);
                            },
                        }, function (index: any) {
                            that.saveInstance(tempmodal, id);
                            layer.close(index);
                        }, function () {
                            layer.close(index);
                        });
                    }
                    return false;
                },
                end: function () {
                    //右上角关闭回调
                    that.modalList.splice(mlength, 1);
                    that.oldModalList.splice(mlength, 1);
                    that.ids.splice(that.ids.indexOf(id), 1);
                    // layero.css({display:'none'})
                    // layer.close(index); 
                    //return false 开启该代码可禁止点击该按钮关闭
                },
            });
        }, 500);

    }
    //nav改变传递moduleID显示相应模型数据
    ngOnChanges() {
        let self = this;
        if (this.tabInfos && this.tabInfos != undefined && this.tabInfos != '' || this.isRefresh) {
            this.selectPage = 1
            this.data = [{
                "attributesGroupID": 0,
                "attributesGroupName": '',
                "attributesID": 0,
                "attributesName": '',
                "attributesType": '',
                "createTime": 0,
                "createUser": '',
                "instanceColumnName": '',
                "isCode": false,
                "isRequired": false,
                "islabel": false,
                "issable": true,
                "length": '',
                "level": '',
                "moduleID": ''
            }]
            this.relaKeyword = ''
            this.relationshipModule = "999999"
            this.relationID.emit("999999")
            this.ralationshipID = "999999"
            this.isOninit = 2
            this.moduleInstance = []
            this.newModInsFlag = 1
            this.relaTabFlag = 0
            this.topoGraphSelected = null
            this.moduleOrInstance = 'module'
            this.type = 'viewModule'
            this.relaSelRow = ''
            this.editRelaFlag = false
            this.attrModuleSel = {}
            this.isReferenceAttr = false;
            this.showAsList = false
            this.showData()
            this.showDatas()
            this.cancelEdit()
            if (this.isClickNode) {
                this.show = 2
                this.isClickNode = false
            } else {
                this.show = 3; // anchor
            }
            this.getModuleRale()
            this.getmoduleInstance()  // 获取ci实例内容
            // this.sinSelectInstance()
            this.getAllModule()
            this.getAllRela()
            this.getAttrGroup()
            this.getAllRelaGroup()
            this.getModuleRalationshipList(this.tabInfos, true)
            // this.drog()
            // this.ready()
            this.upFile1 = false
            this.upFile2 = false
            this.upFile3 = false
            this.upFile4 = false
            this.upFile5 = false
            this.editRelaFlag = false
            this.isRefresh = false;
        } else if (this.tabInfos == '' || this.tabInfos == undefined || !this.tabInfos) {
            this.isOninit = 1
        }

    }

    getOptionData() {
        const that = this;
        for (let par of that.nextAttrData) {
            if (par.attributesType == 'OPTION') {
                let url = 'moduleAttributes/getAttributesOption.do?attributesID=' + par.attributesID
                that.CmdbService.getDataByFullUrl(url).subscribe(data => {
                    if (data["code"] == "000000") {
                        let str = data['data'][0]['Value'];
                        let arr1 = str.split(',');
                        that.allOptionData[par.attributesName] = arr1
                    }
                })
            } else if (par.attributesType == 'REFERENCE') {
                //实例取引用attrid发请求获取属性下引用模型中的实例                            
                that.getInsRef(par)
            }
        }
    }


    showData() {
        this.data = [];
        this.moduleInstanceName = []
        return new Promise((resolve) => {
            let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos
            this.CmdbService.getDataByFullUrl(url).subscribe(datas => {
                if (datas["code"] == "000000") {
                    // datas['data'].splice(1, 0, this.CICodeData)
                    this.data = datas.data;

                    //模型CI表头
                    for (let i in this.data) {
                        this.moduleInstanceName.push(datas['data'][i].attributesName)
                    }
                    resolve(this.data);

                }
            })
        })
    }

    //显示模型属性数据 包括不可用
    showDatas() {
        // this.insRefData = {}
        this.loadingList = 0;
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos + '&includeDisabed=true'
        this.CmdbService.getDataByFullUrl(url).subscribe(datas => {
            if (datas["code"] == "000000") {
                this.loadingList = 1
                let tempdatas = []
                for(let tempa of datas['data']){
                    if(tempa.attributesID != 0){
                        tempdatas.push(tempa)
                    }
                }
                this.datas = tempdatas;
                this.datas[0]['islabel'] = true // 把名称的label变成true
                this.allOptionData = {}
                this.refData = []
                for (let par of datas['data']) {
                    if (par.attributesType == 'OPTION') {
                        let url = 'moduleAttributes/getAttributesOption.do?attributesID=' + par.attributesID
                        this.CmdbService.getDataByFullUrl(url).subscribe(datass => {
                            if (datass["code"] == "000000") {
                                // let obj: any = {}
                                let str = datass['data'][0]['Value']
                                let arr1 = str.split(','); // [ab, c, de]
                                // obj[par.attributesName] = arr1  //obj---key:attributesName value:[aa,ss,dd]
                                if (this.allOptionData != {}) {
                                    let flag: boolean = false
                                    if (!this.allOptionData.hasOwnProperty(par.attributesName)) {
                                        this.allOptionData[par.attributesName] = arr1
                                    }
                                } else {
                                    this.allOptionData[par.attributesName] = arr1
                                }
                            } else {

                            }
                        })
                    } else if (par.attributesType == 'REFERENCE') {
                        url = 'module/getAllModuleList.do?selected=' + par.attributesID
                        this.CmdbService.getDataByFullUrl(url).subscribe(datas => {
                            if (datas["code"] == "000000") {
                                // this.allModuleInfo = data['data']
                                let obj: any = {}
                                this.allModuleInfo[par.attributesName] = datas['data']
                                for (let findId of datas['data']) {
                                    if (findId.selected == 1) {
                                        let flag: boolean = false
                                        for (let ref of this.refData) {
                                            if (ref.hasOwnProperty(par.attributesName)) {
                                                flag = true
                                            }
                                        }
                                        if (!flag) {
                                            obj[par.attributesName] = findId['ModuleID'].toString()
                                            this.refData.push(obj)
                                        }
                                    }
                                }


                            } else {

                            }
                        })
                        //CI取引用attrid发请求获取属性下引用模型中的CI                            
                        this.getInsRef(par)
                    }
                }

            } else {
            }

        });
        // this.data = data['data'];
        // this.insKeyword = ""
    }

    //CI取引用attrid发请求获取属性下引用模型中的CI
    getInsRef(attr: any) {
        let url = 'moduleAttributes/getAttributesReference.do?attributesID=' + attr.attributesID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                let result = data.data;
                if(result[0].hasOwnProperty("工号")){
                    // 支持人员增加工号和部门
                    result = data.data.map((itemd:any) => {
                        return {
                            ID: itemd.ID,
                            Name: itemd.Name+ '|'+itemd['工号']+ '|'+itemd['部门']
                        }
                    })
                }
                this.insRefData[attr.instanceColumnName] = result

                this.selectOptionList[attr.attributesID] = result.slice(0,20);

                this.insRefData[attr.attributesName] = result
            }
        })
    }

    //切换tab
    showOrNot(state: number) {
        let that = this;
        // state == 1 ? this.showDatas() : state == 2 ? (this.getModuleRale(), this.cancelMouRela()) : state == 3 ? (this.curPage = 1, setTimeout(() => {
        //     that.pageComponent.currPage = 1
        // }, 100), this.showDatas(), this.showData(), this.getmoduleInstance()) : (this.showFloatTip = null, this.showOption = false, this.showReference = false)
        if(state == 1) {
          this.showDatas()
        } else if (state == 2) {
          this.getModuleRale()
          this.cancelMouRela()
        } else if ( state == 3) {
          this.curPage = 1
          setTimeout(() => {
              that.pageComponent.currPage = 1
          }, 100)
          this.showDatas()
          this.showData()
          this.getmoduleInstance()
        } else {
          this.showFloatTip = null
          this.showOption = false
          this.showReference = false
        }
        this.show = state
        this.upFile1 = false
        this.upFile2 = false
        this.upFile3 = false
        this.upFile4 = false
        this.upFile5 = false
        this.selectPage = 1
        this.relaTabFlag = 1
        this.relaKeyword = ""
    }


    //关系分组方法
    //获取所有关系分组
    getAllRelaGroup(moduleID?: string) {
        return new Promise((resolve) => {

            let url = ''
            if (moduleID && moduleID != undefined) {
                url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID
            } else {
                url = 'ralationshipGroup/getRalationshipGroupList.do'
            }
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    resolve(data['data'])
                    this.allRelaGroup = data['data']
                    if (this.allRelaGroup.length > 0) {
                        this.selRelaGp = this.allRelaGroup[0]['ralationshipGroupID']
                        this.getAllRelaRole()
                        this.getRoleInRelaGp()
                    }

                }
            })
        })
    }

    //获取所有关系分组不带role
    getRelaGroupSel(moduleID?: string) {
        return new Promise((resolve) => {
            let url = '';
            if (moduleID && moduleID != undefined) {
                url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID
            } else {
                url = 'ralationshipGroup/getRalationshipGroupList.do'
            }
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    resolve(data['data'])
                    this.allRelaGroup = data['data']
                }
            })
        })



    }

    //获取所有关系分组用的role
    getAllRelaRole() {
        let url = ''
        url = 'ralationshipGroup/getRole.do?'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaRole = data['data']
            }
        })
    }

    //获取关系分组下role
    getRoleInRelaGp() {
        let roleData: any = {}
        // roleData = this.selRelaRole
        for (let group of this.allRelaGroup) {
            let url = 'ralationshipGroup/getRole.do?ralationshipGroupID=' + group.ralationshipGroupID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    roleData[group.ralationshipGroupID] = data.data
                    this.selRelaRole = roleData
                }
            })

        }
    }


    //选择分组
    changeRelaGp(id: string) {
        this.selRelaGp = id
    }

    //编辑关系分组
    editRelaGroup() {
        this.selRelaRole = {}
        this.newRelaGroup = false
        this.editRelaG = false
        $('#editRelaGroup').modal('show')
        this.getAllRelaGroup()
    }

    //新增关系分组
    addRelaGroup() {
        this.newRelaGroup = true
    }

    //保存关系组名
    saveRGN(ind: number, parm?: any) {
        let url = '', params = ''
        if (ind == 2) {
            if (this.editRGName['RalationshipGroupName'] == '') {
                toastr["warning"]('关系组名不可为空', "关系分组");
                return
            }
            //编辑保存
            url = 'ralationshipGroup/modifyRalationshipGroupName.do?'
            params = 'ralationshipGroupID=' + this.editRGName['RalationshipGroupID'] + '&ralationshipGroupName=' + this.editRGName['RalationshipGroupName']
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("保存关系组名成功", "", "success")
                    this.editRelaG = false
                    this.getAllRelaGroup()
                } else {
                    swal("保存失败", data.message, "error");
                }
            })
        } else {
            if (parm == '') {
                toastr["warning"]('关系组名不可为空', "关系分组");
                return
            }
            //新建保存
            url = 'ralationshipGroup/addRalationshipGroup.do?'
            params = 'ralationshipGroupName=' + parm
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("保存关系组名成功", "", "success")
                    this.newRelaGroup = false
                    this.getAllRelaGroup()
                    this.editRGName = {}
                } else {
                    swal("保存失败", data.message, "error");
                }
            })
        }

    }

    //编辑关系分组名
    editRGN(params: any) {
        this.editRelaG = true
        this.editRGName = {
            RalationshipGroupID: params.ralationshipGroupID,
            RalationshipGroupName: params.ralationshipGroupName
        }
    }

    //退出编辑关系分组名
    cancelEditRGN() {
        this.editRGName = {}
        this.editRelaG = false
    }

    //保存关系分组
    saveRelaGp() {
        //结果
        let obj = {}
        //遍历this.saveRole
        let arrKey = Object.keys(this.selRelaRole)
        //arrkey为属性组id数组
        for (let arr of arrKey) {
            obj[arr] = []
            for (let arr2 of this.selRelaRole[arr]) {
                obj[arr].push(arr2.RoleID)
            }
        }
        // for (let role of this.saveRole) {
        //     arr.push(role.RoleID)
        // }
        let url = 'ralationshipGroup/modifyRalationshipGroup.do?'
        let param = 'roleIDArray=' + JSON.stringify(obj)
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                swal("关系分组修改成功", "", "success");
                $('#editRelaGroup').modal('hide')
                this.getAllRelaGroup()
                this.getRoleInRelaGp()
                this.selRelaRole = {}
            } else {
                swal("保存失败", data.message, "error");
            }
        })
    }

    //删除关系分组
    delRGN(params: any) {
        // if (confirm('确定删除该分组？')) {
        let curThis = this
        swal({
            title: '确定删除此模型吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'ralationshipGroup/deleteRalationshipGroup.do?ralationshipGroupID=' + params['ralationshipGroupID']
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除关系分组成功", "", "success");
                            curThis.getAllRelaGroup()
                            curThis.getRoleInRelaGp()
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });

        // let url = 'ralationshipGroup/deleteRalationshipGroup.do?ralationshipGroupID=' + params['ralationshipGroupID']
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data['code'] == '000000') {
        //         toastr["success"]("删除关系分组成功", "关系分组");
        //         this.getAllRelaGroup()
        //         this.getRoleInRelaGp()
        //     } else {
        //         toastr["error"](data['message'], "关系分组");
        //     }
        // })
        // }
    }
    //关系分组结束



    //属性分组方法
    //获取模型属性分组
    getAttrGroup() {
        let url = 'attributesGroup/getAttributesGroup.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.attrGroup = data['data']
                this.selGp = this.attrGroup[0]['attributesGroupID']
                this.getAllRole()
                this.getRoleInAttrGp()
            }
        })
    }


    //获取模型属性分组，CI点进去用的
    getAttrGroupSel() {
        let url = 'attributesGroup/getAttributesGroup.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.attrGroup = data['data']
            }
        })
    }

    //获取所有属性分组用的role
    getAllRole() {
        let url = 'attributesGroup/getRole.do?'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRole = data['data']
            }
        })
    }

    //获取分组下role
    getRoleInAttrGp() {
        let roleData: any = {}
        // roleData = this.selRole
        for (let group of this.attrGroup) {
            let url = 'attributesGroup/getRole.do?attributesGroupID=' + group.attributesGroupID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    roleData[group.attributesGroupID] = data.data
                    this.selRole = roleData
                }
            })

        }
    }
    //选择分组
    changeGp(id: string) {
        this.selGp = id
    }



    //编辑属性分组
    editAttrGroup() {
        this.selRole = {}
        this.newAttrGroup = false
        this.editAttrG = false
        $('#editAttrGroup').modal('show')
        this.getAttrGroup()
    }

    //新增属性分组
    addAttrGroup() {
        this.newAttrGroup = true
    }

    //保存属性组名
    saveAGN(ind: number, parm?: any) {
        let url = '', params = ''
        if (ind == 2) {
            //编辑保存
            if (this.editAGName['attributesGroupName'] == '') {
                toastr["warning"]('属性组名不可为空', "属性分组");
                return
            }
            url = 'attributesGroup/modifyAttributesGroupName.do?'
            params = 'attributesGroupID=' + this.editAGName['attributesGroupID'] + '&attributesGroupName=' + this.editAGName['attributesGroupName']
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("保存属性组名成功", "", "success");
                    this.selGp = this.editAGName['attributesGroupID']
                    this.editAttrG = false
                    this.getAttrGroup()
                    this.getRoleInAttrGp()
                    this.editAGName = {}
                } else {
                    swal("保存失败", data.message, "error");
                }
            })
        } else {
            if (parm == '') {
                toastr["warning"]('属性组名不可为空', "属性分组");
                return
            }
            //新建保存
            url = 'attributesGroup/addAttributesGroup.do?'
            params = '&attributesGroupName=' + parm
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("保存属性组名成功", "", "success");
                    this.newAttrGroup = false
                    this.getAttrGroup()
                    this.getRoleInAttrGp()
                } else {
                    swal("保存失败", data.message, "error");
                }
            })
        }
    }

    //编辑属性分组名
    editAGN(params: any) {
        this.editAttrG = true
        this.editAGName = {
            attributesGroupID: params.attributesGroupID,
            attributesGroupName: params.attributesGroupName
        }
    }

    //退出编辑属性分组名
    cancelEditAGN() {
        this.editAGName = {}
        this.editAttrG = false
    }

    //保存属性分组
    saveAttrGp() {
        //结果
        let obj = {}
        //遍历this.selRole的key作为结果的key发给服务
        let arrKey = Object.keys(this.selRole)
        //arrkey为属性组id数组
        for (let arr of arrKey) {
            obj[arr] = []
            for (let arr2 of this.selRole[arr]) {
                obj[arr].push(arr2.RoleID)
            }
        }
        // for (let role of this.saveRole) {
        //     arr.push(role.RoleID)
        // }
        let url = 'attributesGroup/modifyAttributesGroup.do?'
        let param = 'roleIDArray=' + JSON.stringify(obj)
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                swal("属性分组修改成功", "", "success");
                $('#editAttrGroup').modal('hide')
                this.getAttrGroup()
                this.getRoleInAttrGp()
                this.selRole = {}
            } else {
                swal("保存失败", data.message, "error");
            }
        })

    }

    //退出编辑属性定义
    cancelEdit() {
        this.show = 1
        this.showDatas()
    }

    //删除属性分组
    delAGN(params: any) {
        let curThis = this
        swal({
            title: '是否删除此属性分组？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'attributesGroup/deleteAttributesGroup.do?attributesGroupID=' + params['attributesGroupID']
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除属性分组成功", "", "success");
                            curThis.getAttrGroup()
                            curThis.getRoleInAttrGp()
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });
    }
    //属性分组结束








    //接受子组件的选中role
    getSelOpn(event: any) {
        //event： arr-->obj
        this.selRole[this.selGp] = event
    }



    //接受子组件的选中raletionship
    getSelRale(event: any) {
        this.saveRole = event
    }



    //新建属性定义
    addNewAttr() {
        if (this.showOption) {
            toastr["warning"]("请先确定下拉菜单设置值", "提示：");
            return
        } else if (this.showReference) {
            toastr["warning"]("请先确定引用设置值", "提示：");
            return
        }
        for (let i = 0; i < this.datas.length; i++) {
            if (this.datas[i].attributesName == '') {
                toastr["warning"]("第" + `${i + 1}` + '条属性名不可为空', "提示:");
                return
            }
        }
        // this.indID = '#' + (this.datas.length + 1).toString()
        let obj = {
            "attributesName": '',
            "instanceColumnName": ' ',
            "attributesType": '',
            'attributesGroupID': 0,
            "attributesGroupName": "公共属性",
            "createTime": new Date().valueOf(),
            "createUser": "admin",
            "attributesID": '',
            "isCode": false,
            "isRequired": false,
            "islabel": false,
            "issable": true,
            "length": 0,
            "level": this.datas.length + 1,
            "moduleID": this.tabInfos,
            // "ralationshipID": null
        }
        this.datas.push(obj)
        // this.datas.unshift(obj)
    }



    //保存属性
    //@attributes @option @reference
    saveModelAttr() {
        if (this.showOption) {
            toastr["warning"]("请先确认下拉菜单设置值", "提示：");
            return
        } else if (this.showReference) {
            toastr["warning"]("请先确认引用设置值", "提示：");
            return
        }
        //各种验证 checkFlag
        let optionDatas: Array<any> = []
        for (let i in this.datas) {
            if (this.datas[i]['attributesName'] == '' || this.datas[i]['attributesName'] == undefined || !(/^[a-zA-Z0-9_()\u4e00-\u9fa5]+$/.test(this.datas[i]['attributesName']))) {
                toastr["warning"]("请输入正确的属性名", "提示：");
                document.getElementsByName("attributesName")[0].focus();
                return
            } else if (this.datas[i]['attributesType'] == '' || this.datas[i]['attributesType'] == undefined) {
                toastr["warning"]("属性类型不可为空", "提示：");
                document.getElementsByName("attributesType")[0].focus();
                return
            }

            if (this.datas[i].attributesType == 'OPTION') {
                //验证非空 二是去除后来改变属性类型的属性
                // this.allOptionData.toString()
                let opts = []
                opts = []
                if (!this.allOptionData.hasOwnProperty(this.datas[i].attributesName)) {
                    continue
                } else if (this.allOptionData[this.datas[i].attributesName].length == 0) {
                    toastr["warning"]((this.datas[i].attributesName) + "的下拉菜单设置值不可为空", "提示：");
                    return
                } else {// 有key且总value不为空
                    for (let everyOpt of this.allOptionData[this.datas[i].attributesName]) {
                        //判断每一个下拉是否空
                        if (everyOpt == '') {
                            toastr["warning"]((this.datas[i].attributesName) + "的下拉菜单设置值不可为空", "提示：");
                            return
                        }
                    }
                    //把逗号都去掉
                    for (let optss of this.allOptionData[this.datas[i].attributesName]) {
                        opts.push(optss.replace(new RegExp(/(,)/g), '，'))
                    }
                    let objs = {}
                    objs[this.datas[i].attributesName] = opts
                    optionDatas.push(objs)
                }

            } else if (this.datas[i].attributesType == 'REFERENCE') {
                //此处判断引用空值情况
                let empFlag = false
                let flag = false
                for (let ref of this.refData) {
                    if (ref.hasOwnProperty(this.datas[i].attributesName)) {
                        flag = true
                    }
                    if (ref.hasOwnProperty(this.datas[i].attributesName) && ref[this.datas[i].attributesName] == '') { // 有key且总value不为空
                        flag = false
                        break
                    }
                }
                if (!flag) {
                    toastr["warning"]((this.datas[i].attributesName) + "的引用设置值不可为空", "提示：");
                    return
                }
            }
        }
        let refdatas: Array<any> = []
        for (let i in this.datas) {
            if (this.datas[i].attributesType == 'REFERENCE') {
                for (let ref of this.refData) {
                    if (ref.hasOwnProperty(this.datas[i].attributesName)) {
                        refdatas.push(ref)
                    }
                }
            }
        }
        let url = 'moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfos + '&confirm=' + 0
        let params = '&attributes=' + JSON.stringify(this.datas) + '&option=' + JSON.stringify(optionDatas) + '&reference=' + JSON.stringify(refdatas)
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data["code"] == "000000") {
                swal("保存属性成功", "", "success");
                this.showData()
                this.showDatas()
                // this.allOptionData = {}
                this.optionData = null
                this.optionEdit = null
                this.show = 1
            } else if (data['code'] == '000002') {
                //判断是否改动类型，确认修改类型后再发一次请求
                let curThis = this
                swal({
                    title: data['message'],
                    // text: "You will not be able to recover this imaginary file!",
                    type: "warning",
                    showCancelButton: true,
                    confirmButtonClass: "btn-danger",
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    closeOnConfirm: false,
                    closeOnCancel: true
                },
                    function (isConfirm: any) {
                        if (isConfirm) {
                            let url = 'moduleAttributes/modifyAttributes.do?moduleID=' + curThis.tabInfos + '&confirm=' + 1
                            let params = '&attributes=' + JSON.stringify(curThis.datas) + '&option=' + JSON.stringify(optionDatas) + '&reference=' + JSON.stringify(refdatas)
                            curThis.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                                if (data['code'] == '000000') {
                                    swal("保存属性成功", "", "success");
                                    curThis.showDatas()
                                    curThis.showData()
                                    // curThis.allOptionData = null
                                    curThis.optionData = null
                                    curThis.optionEdit = null
                                    curThis.show = 1
                                } else {
                                    swal("保存失败", data.message, "error")
                                }
                            })
                        } else {
                            return
                        }
                    });
            } else {
                swal("保存失败", data.message, "error")
            }
        })
    }


    //删除行
    removeModelRow(sel: any) {
        //如果改行未键入名字 则直接删除
        if (sel.attributesName == '') {
            if (this.allOptionData.hasOwnProperty(sel.attributesName)) {
                delete this.allOptionData[sel.attributesName]
            }

            this.datas.splice(sel['level'] - 1, 1)
            this.datas.forEach(function (arr, i) {
                arr['level'] = i + 1
            })
        } else {
            let curThis = this
            swal({
                title: '确定删除此属性吗？',
                text: "属性类型会清空所有该模型CI下的当前属性值，是否确认修改？",
                type: "warning",
                showCancelButton: true,
                confirmButtonClass: "btn-danger",
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                closeOnConfirm: true,
                closeOnCancel: true
            },
                function (isConfirm: any) {
                    if (isConfirm) {
                        if (curThis.allOptionData.hasOwnProperty(sel.attributesName)) {
                            delete curThis.allOptionData[sel.attributesName]
                        }

                        curThis.datas.splice(sel['level'] - 1, 1)
                        curThis.datas.forEach(function (arr, i) {
                            arr['level'] = i + 1
                        })
                    } else {
                        return
                    }
                });
        }

    }

    //当下拉框选择下拉菜单时候弹出框编辑选项信息 当选择引用时弹出下拉框
    modChangeOpt(selData: any, ind: number) {
        this.draggable = false
        this.rowInd = ind
        // if (this.showOption) {
        //     toastr["warning"]("请先确定下拉菜单设置值", "提示：");
        //     return
        // } else if (this.showReference) {
        //     toastr["warning"]("请先确定引用设置值", "提示：");
        //     return
        // }
        if (selData.attributesName == '') {
            toastr["warning"]("请输入属性名称", "提示：");
            return
        }
        if (selData.attributesType == 'OPTION') {
            this.showFloatTip = ind
            this.showOption = true
            this.options = ''
            this.typeName = '下拉菜单'
            this.showOption = true
            this.showReference = false
            this.optionName = selData.attributesName
            //判断是否新建
            // this.optionData[selData.attributesName] = ['']
            this.optionEdit = []
        } else if (selData.attributesType == 'REFERENCE') {
            this.showFloatTip = ind
            this.showReference = true
            if (selData.attributesName == '') {
                toastr["warning"]("请输入属性名称", "提示：");
                return
            }
            this.typeName = '引用'
            //判断是否新建
            this.showOption = false
            this.showReference = true
            this.attrModuleSel[selData.attributesName] = ''
            this.optionName = selData.attributesName
            let url = 'module/getAllModuleList.do?selected=' + ''
            //发请求取所有模型
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.allModuleInfo[selData.attributesName] = data['data']
                } else {

                }
            })
        } else {
            this.showOption = false
            this.showReference = false
            for (let i = 0; i < this.refData.length; i++) {
                if (this.refData[i].hasOwnProperty(selData.attributesName)) {
                    this.refData.splice(i, 1)
                    return
                }
            }

            if (this.allOptionData.hasOwnProperty(selData.attributesName)) {
                delete this.allOptionData[selData.attributesName]
                return
            }


        }

    }

    //增加一行row
    addOptRow() {

        this.optionEdit.push({ value: this.options })
        this.options = ''
    }



    //编辑opt
    editOptOrRef(row: any, ind: number) {
        if (row.attributesType != 'OPTION' && row.attributesType != 'REFERENCE') {
            return
        }

        this.draggable = false
        // if (this.showOption) {
        //     toastr["warning"]("请先确定下拉菜单设置值", "提示：");
        //     return
        // } else if (this.showReference) {
        //     toastr["warning"]("请先确定引用设置值", "提示：");
        //     return
        // }
        if (row.attributesType == 'OPTION') {
            if (this.rowInd == ind && this.showOption) {
                return
            }
            this.rowInd = ind
            this.showFloatTip = ind
            this.typeName = '下拉菜单'
            this.options = ''
            this.optionName = row.attributesName
            this.showReference = false
            this.showOption = true
            this.optionEdit = []

            if (this.allOptionData.hasOwnProperty(row.attributesName)) {
                //ii:["grrrrr", "ttttt"]
                let obj: any = {};
                for (let i = 0; i < this.allOptionData[this.optionName].length; i++) {
                    let newObj = new Object()
                    newObj['value'] = this.allOptionData[this.optionName][i]
                    this.optionEdit.push(newObj)
                }
                return
            }



            //如果allOptionData中没有名称对应数据 发请求get 新建属性没有这种情况 只能是已有属性 发请求获取已有数据
            //获取已经有的下拉菜单自定义内容
            let url = 'moduleAttributes/getAttributesOption.do?attributesID=' + row.attributesID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    // this.optionData[row.attributesName] = data['data']['Value']
                    let obj = {}
                    for (let i = 0; i < data['data']['Value'].length; i++) {
                        obj['value'] = data['data']['Value'][i]
                        this.optionEdit.push(obj)
                    }
                } else {

                }
            })
        } else {
            if (this.rowInd == ind && this.showReference) {
                return
            }
            this.rowInd = ind

            //编辑ref 显示所有模型名称 查询的情况：
            // 1 新建属性不带id  
            // 2 新建后第二次改动 从refData中取value  
            // 3 已有属性改为ref类型后第二次改动 从refData中取value 
            // 4 本身是ref类型第一次改动 发请求 
            // 5 本身是ref类型第二次改动 从refData中取value
            this.typeName = '引用'
            this.showFloatTip = ind
            this.showReference = true
            this.showOption = false
            this.optionName = row.attributesName
            // this.attrModuleSel[this.optionName] = '网卡'
            if (this.attrModuleSel.hasOwnProperty(row.attributesName)) {
                return
            }
            if (row.attributesName == '') {
                toastr['warning']("请先输入属性名称", "提示");
                return;
            }

            if (this.allModuleInfo.hasOwnProperty(row.attributesName)) {
                for (let obj of this.allModuleInfo[row.attributesName]) {
                    //取得selected为1的模型id 放到refData中初始化显示
                    if (obj['selected'] == 1) {
                        this.attrModuleSel[row.attributesName] = obj.ModuleID
                    }
                }
            }
            if (this.allModuleInfo.hasOwnProperty(row.attributesName)) {
                //已经有了就跳出方法
                return
            }
            //如果allModuleInfo中没有名称对应数据 发请求get 分新建和已有两种情况
            let url = ''
            if (row.attributesID == '') {
                //新建 发请求获取所有module信息
                url = 'module/getAllModuleList.do?selected=' + ''
            } else {
                url = 'module/getAllModuleList.do?selected=' + row.attributesID
            }
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    // this.allModuleInfo = data['data']
                    // let obj1: any = {}
                    // obj1[row.attributesName] = data['data']
                    this.allModuleInfo[row.attributesName] = data['data']
                } else {

                }
            })
        }
    }


    //选择引用模型 判断refData中有没有这个key
    chooseRef(id: string) {
        for (let ref of this.refData) {
            if (ref.hasOwnProperty(this.optionName)) {
                ref[this.optionName] = this.attrModuleSel[this.optionName]
                return
            }
        }
        let obj = {}
        obj[this.optionName] = this.attrModuleSel[this.optionName]
        this.refData.push(obj)
    }
    //移除一行数据
    removeOptRow(ind: number) {
        // this.optionData[this.optionName].splice(ind, 1)
        this.optionEdit.splice(ind, 1)
    }

    //保存浮动框 
    cancelOption() {
        this.showFloatTip = null
        this.draggable = true
        if (this.showOption) {
            this.showOption = false
            // this.optionData[this.optionName] = []
            let arr = []
            for (let obj of this.optionEdit) {
                arr.push(obj.value)
            }
            // this.optionData[this.optionName] = []

            if (this.allOptionData.hasOwnProperty(this.optionName)) {
                //已经存在的arr替换
                this.allOptionData[this.optionName] = arr
                return

            }
            //不存在的push
            this.allOptionData[this.optionName] = arr
            // 引用
        } else if (this.showReference) {
            this.showReference = false
        }
    }
    //获取原来attrname值
    getPreName(preName: string, type: string) {
        //在获取焦点是移除拖动
        this.draggable = false
        if (type == 'OPTION') {
            this.attrPreName = preName
        } else if (type == 'REFERENCE') {
            this.attrPreName = preName
        } else {
            return
        }
    }
    //获取现在attrname值
    getCurName(curName: string, type: string) {
        //失去焦点添加拖动
        this.draggable = true
        if (type == 'OPTION') {
            if (this.allOptionData.hasOwnProperty(this.attrPreName)) {
                let obj: any = {}
                this.allOptionData[curName] = this.allOptionData[this.attrPreName]
                delete this.allOptionData[this.attrPreName]
            }

        } else if (type == 'REFERENCE') {
            this.optionName = curName
            if (this.attrPreName == '') {
                this.allModuleInfo[curName] = this.allModuleDatas
                return
            }
            this.allModuleInfo[curName] = this.allModuleInfo[this.attrPreName]
            delete this.allModuleInfo[this.attrPreName]
            for (let i = 0; i < this.refData.length; i++) {
                if (this.refData[i].hasOwnProperty(this.attrPreName)) {
                    let obj: any = {}
                    obj[curName] = this.refData[i][this.attrPreName]
                    this.refData.push(obj)
                    this.refData.splice(i, 1)
                }
            }
        } else {
            return
        }
    }


    //拖动
    dragRow(ind: number) {  //起
        // if(this.showReference||this.showOption){
        //     toastr["warning"]('请先', "提示：");

        // }
        this.curRowID = ind
    }
    dropRow(ind: number) {  //落
        if (ind == 0 || this.curRowID == 0) {
            toastr["warning"]('名称必须至于首位，不可移动', "提示：");
            return
        }
        //落下时先移除原本行
        let curRow = this.datas.splice(this.curRowID, 1)
        //再把原本行插入新的位置
        this.datas.splice(ind, 0, curRow[0])
        //向上拖
        for (let i = 0; i < this.datas.length; i++) {
            this.datas[i].level = (i + 1)
        }

    }
    dragoverRow(ind: number) {
        event.preventDefault()
    }

    // 关系拖动
    //拖动
    dragRela(ind: number) {  //起
        // if(this.showReference||this.showOption){
        //     toastr["warning"]('请先', "提示：");

        // }
        this.curRowID = ind
    }
    dropRela(ind: number) {  //落
        //落下时先移除原本行
        let curRow = this.relaData.splice(this.curRowID, 1)
        //再把原本行插入新的位置
        this.relaData.splice(ind, 0, curRow[0])
        //向上拖
        for (let i = 0; i < this.relaData.length; i++) {
            this.relaData[i].selectedModuleLevel = (i + 1)
        }
        // 落下发请求
        let url = 'ralationship/modifyModuleRalaitionshipLevel.do?'
        let param = 'modifyLevelJson=' + JSON.stringify(this.relaData)
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {
                toastr["success"]('关系排序保存成功', "提示：");
            } else {
                toastr["error"]('data.message', "提示：");
            }
        })

    }
    dragoverRela(ind: number) {
        event.preventDefault()
    }




    //获取当前模型关系
    getModuleRale() {
        let url = 'ralationship/getModuleRalationshipList.do?selectedModuleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {

            if (data["code"] == "000000") {
                if(data['data'].length > 0){
                    this.selectedModuleName = data['data'][0]['selectedModule']
                }else{
                    this.selectedModuleName = this.curModuleName
                }
                this.relaData = data['data'];
                if (this.relaData.length > 0) {
                    this.topoGraphSelected = {
                        "topologyJson": [{
                            "id": "module_" + this.relaData[0].selectedModuleID,
                            // "relaid": "module_" + this.relaData[0].ralationModuleID,
                            "parent": null,
                            "image": this.relaData[0].selectedModuleImagePath,
                            "state": "0",
                            "element": "node",
                            "name": this.relaData[0].selectedModule
                        }]
                    }
                    var nodeString = '';
                    var linkString = '';
                    for (let i = 0; i < this.relaData.length; i++) {
                        let element: any;
                        var nodeId = "module_" + (this.relaData[i].ralationshipModuleID == this.relaData[i].selectedModuleID ? this.relaData[i].ralationshipModuleID + "_self" : this.relaData[i].ralationshipModuleID);
                        if (nodeString.indexOf(nodeId) < 0) {
                            element = {
                                "id": nodeId,
                                "parent": null,
                                "image": this.relaData[i].ralationshipModuleImagePath,
                                "state": "0",
                                "element": "node",
                                "name": this.relaData[i].ralationshipModule
                            };
                            this.topoGraphSelected.topologyJson.push(element);
                        }
                        nodeString += nodeId;

                        var linkID = "link%%" + this.relaData[i].ralationshipID;
                        if (linkString.indexOf(linkID) >= 0) {
                            linkID += "_self";
                        }
                        linkString += linkID;
                        element = {
                            "id": linkID,
                            "name": this.relaData[i].ralationshipTypeName,
                            "arrow": this.relaData[i].ralationshipLevelName == "上层关系" ? "10" : "01",
                            "style": this.relaData[i].style,
                            "from": "module_" + this.relaData[i].selectedModuleID,
                            "to": "module_" + (this.relaData[i].ralationshipModuleID == this.relaData[i].selectedModuleID ? this.relaData[i].ralationshipModuleID + "_self" : this.relaData[i].ralationshipModuleID),
                            "element": "link",
                            "limitCoditionName": this.relaData[i].limitCoditionName,
                        };
                        this.topoGraphSelected.topologyJson.push(element);
                    }
                    linkString = null;
                    this.relaTabFlag == 0 || this.relaTabFlag == 2 ? this.relaTabFlag = 2 : this.relaTabFlag = 1;
                }
            } else {
                toastr["warning"]("获取当前模型关系出现异常！", "获取模型关系");
            }
        })



    }

    //获取所有模型关系类型
    getAllRela() {
        let url = 'ralationship/getRalationshipTypeList.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.allRelaData = data['data']
            } else {

            }
        })
    }


    //更新当前选择的模型ID，切换拓扑显示内容，同时改变模型选择数及对应的属性和关系等内容
    getSelectedModuleID(selectedModuleID: any) {
        if (selectedModuleID.indexOf("module_") >= 0) {
            this.tabInfos = selectedModuleID.substring(7, selectedModuleID.length);
            this.event.emit(this.tabInfos);
            this.isClickNode = true;
        }
    }

    //获取所有模型
    getAllModule() {
        let url = 'module/getModuleCandidate.do?moduleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.allModule = data['data']
                for (let module of this.allModule) {
                    if (module.moduleID == this.tabInfos) {
                        this.curModuleName = module.moduleName
                    }
                }
            } else {

            }
        })
    }


    //新建模型建关系
    newRela() {
        this.isReferenceAttr = false;
        this.showAsList = false
        $('#newRelaModal').modal('show');
        if (this.allRelaData.length > 0 && this.allModule.length > 0 && this.tabInfos != undefined) {
            this.newRelaData = {
                "ralationshipTypeID": this.allRelaData[0]['ralationshipTypeID'],
                "selectedModuleID": this.tabInfos,
                "ralationshipModuleID": '',
                "ralationshipLevel": 1,
                "ralationshipGroupID": 0,
                "limitCodition": 0,
                "isSystemDefined": 'false',
                "asReferenceAttribute": this.isReferenceAttr,
                'showAsList': this.showAsList
            }
        } else {
            return false
        }
    }


    //保存新建模型间关系
    saveRela() {
        if (this.newRelaData['ralationshipModuleID'] == '') {
            toastr["warning"]('关系模型不可为空', "提示：");
            return
        }
        for (let modData of this.allModule) {
            if (modData.moduleName == this.newRelaData['ralationshipModuleID']) {
                this.newRelaData['ralationshipModuleID'] = modData.moduleID
            }
        }
        this.newRelaData['asReferenceAttribute'] = this.isReferenceAttr;
        this.newRelaData['showAsList'] = this.showAsList;
        let url = 'ralationship/addModuleRalaitionship.do?';
        let params = 'addJson=' + JSON.stringify(this.newRelaData);
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                $('#newRelaModal').modal('hide')
                swal("新建模型关系成功", "", "success");
                this.relaTabFlag = 0;
                this.getModuleRale()
            } else {
                swal("保存失败", data.message, "error")
                for (let modData of this.allModule) {
                    if (modData.moduleID == this.newRelaData['ralationshipModuleID']) {
                        this.newRelaData['ralationshipModuleID'] = modData.moduleName
                    }
                }
            }
        })
    }

    //编辑模型建关系
    editMouRela(row: any) {
        this.editRelaFlag = true
        this.relaSelRow = row.ralationshipID
        this.ralationshipTypeID = row.ralationshipTypeID
        this.ralationshipGroupID = row.ralationshipGroupID
        this.isrelaRequire = row.required;
        this.isShowAsList = row.showAsList
    }
    //保存模型间关系
    saveMouRela(row: any) {
        let obj = {
            ralationshipID: row.ralationshipID,
            ralationshipTypeID: this.ralationshipTypeID,
            ralationshipGroupID: this.ralationshipGroupID,
            selectedModuleID: this.tabInfos,
            ralationshipModuleID: row.ralationshipModuleID,
            required: this.isrelaRequire,
            showAsList: this.isShowAsList,
            source: row.source
        }
        let url = 'ralationship/modifyModuleRalaitionship.do'
        let params = 'modifyJson=' + JSON.stringify(obj)
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data["code"] == "000000") {
                this.getModuleRale()
                swal("保存成功", "", "success");
                this.editRelaFlag = false
                this.relaSelRow = ''
            } else {
                swal("保存失败", data.message, "error")
            }
        })
    }
    //取消编辑
    cancelMouRela() {
        this.editRelaFlag = false
        this.relaSelRow = ''
        this.ralationshipTypeID = ''
        this.ralationshipGroupID = ''
    }
    //删除模型间关系
    deleteMouRela(id: any) {
        let curThis = this
        swal({
            title: '确定要删除该关系吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'ralationship/deleteModuleRalaitionship.do?ralationshipID=' + id
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data["code"] == "000000") {
                            curThis.getModuleRale()
                            swal("删除成功", "", "success");
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });
    }

    //切换模型关系展示方式
    relaTab(ind: number) {
        //ind为1是表格展示
        this.getModuleRale();
        ind == 1 ? this.relaTabFlag = 1 : this.relaTabFlag = 2, this.editRelaFlag = false, this.editRelaFlag = false, this.relaSelRow = ''
    }
    // 机柜坐标与u数自动
    onZBcChange(data: any, ID: any, type: any) {
        let unum: any;
        let v = data.target.value
        if (v.indexOf('L') != -1 || v.indexOf('R') != -1) {
            v = v.substring(0, v.length - 1)
        }
        if (v.indexOf('-') != -1) {
            unum = Number(v.split('-')[1]) - Number(v.split('-')[0]) + 1
        } else if (v.trim().length > 0) {
            unum = 1;
        } else {
            unum = ''
        }
        for (let temp of this.modalList) {
            if (temp.modalId == ID) {
                let zbIndex = '';
                let usIndex = '';
                for(let i of temp.data){
                    if(i.attributesName == "所在机柜内部坐标"){
                        zbIndex = i.instanceColumnName;
                    }
                    if(i.attributesName == "U数"){
                        usIndex = i.instanceColumnName;
                    }
                }
                if (data.target.value.trim().length > 0) {
                    temp.editModuleIns[zbIndex] = 'U' + data.target.value;
                } else {
                    temp.editModuleIns[zbIndex] = "";
                }
                temp.editModuleIns[usIndex] = unum;
                temp.selOptions[usIndex] = unum;

            }
        }

    }
    //模型CI页分页
    pageChange(selectPage: any) {
        let curThis = this
        let curP = curThis.selectPage
        let flag = false
        for (let check of curThis.instanceCheckbox) {
            if (check.select) {
                flag = true
            }
        }
        if (flag) {
            swal({
                title: '翻页会清空本页勾选项',
                text: "是否确定翻页？",
                type: "warning",
                showCancelButton: true,
                confirmButtonClass: "btn-danger",
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                closeOnConfirm: true,
                closeOnCancel: true
            },
                function (isConfirm: any) {
                    if (isConfirm) {
                        if (selectPage != undefined && Number(selectPage) != curThis.selectPage) {
                            curThis.selectPage = Number(selectPage);
                            if (curThis.relationshipModule == "999999") {
                                curThis.getmoduleInstance()
                            } else {
                                curThis.sinSelectInstance()
                            }
                        }
                    } else {
                        setTimeout(() => {
                            curThis.curPage = curP
                            curThis.selectPage = curP
                            curThis.pageComponent.currPage = curP
                        }, 100);

                    }
                });
        } else {
            if (selectPage != undefined && Number(selectPage) != curThis.selectPage) {
                curThis.selectPage = Number(selectPage);
                if (curThis.relationshipModule == "999999") {
                    curThis.getmoduleInstance()
                } else {
                    curThis.sinSelectInstance()
                }
            }
        }
    }

    getModuleRalationshipList(moduleid: any, isIP: any) {
      return new Promise((resolve) => {
        this.checkRela = []
        this.allRelaChecked = false
        this.RelaIndeterminate = false
        if (this.tabInfos) {
            let url = "ralationship/getModuleRalationshipList.do?selectedModuleID=" + moduleid
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.relationshipModuleList = data.data;
                    this.relashipModuleList[moduleid] = data.data;
                    for(let temp of data.data){
                        this.checkRela.push({ralationshipModule:temp.ralationshipModule, ralationshipID:temp.ralationshipID, checked: false})
                        if(isIP && temp.ralationshipModule == "IP"){
                            this.relationshipModule = temp.ralationshipID
                            this.relationID.emit(temp.ralationshipID)
                            this.ralationshipID = temp.ralationshipID
                        }
                    }

                }
                resolve(true)
            })
        }
      })
    }

    relationshipName() {
        this.relationID.emit(this.relationshipModule)
        this.ralationshipID = this.relationshipModule
    }



    // //回车或点搜索图标时获取模型CI数据表
    // getmoduleInstanceKeyEnter() {
    //     if (this.insKeyword != '') {
    //         this.selectPage = 1
    //     }
    //     this.getmoduleInstance()
    // }
    //关键字搜索
    sinSelect() {
        let self = this;

        setTimeout(() => {
            self.selectPage = 1
            self.curPage = 1
            self.pageComponent.currPage = 1
            if (self.relationshipModule == "999999") {
                self.getmoduleInstance()
            } else {
                self.sinSelectInstance()
            }
        }, 1);
    }

    sinSelectInstance() {
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&pageSize=16&pageNum=' + this.selectPage
        let param = 'relaKeyword=' + this.relaKeyword + '&ralationshipID=' + this.ralationshipID
        this.loadingList = 0
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                if (data.data.resultSet.length == 0) {
                    toastr["warning"]('无匹配CI信息', "提示：");
                }
                this.loadingList = 1
                this.moduleInst = data['data']
                this.moduleInstance = data['data']['resultSet']
                this.totalPage = data['data'].pageCount
                this.totalNumber = data['data'].rowCount
                this.getInstanceCheckbox(data['data']['resultSet'])

            }
        })
        this.clickedNum = 10000;
    }

    // sechIn(event: any) {
    //     if (event.keyCode == '8' && this.relaKeyword == '') {
    //         this.sinSelectInstance()
    //     }
    // }


    //获取模型CI数据表
    getmoduleInstance() {
        let self = this;
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&pageSize=16&pageNum=' + self.selectPage
        let param = 'keyword=' + self.relaKeyword
        self.loadingList = 0
        self.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                if (data.data.resultSet.length == 0) {
                    toastr["warning"]('无匹配CI信息', "提示：");
                }
                self.loadingList = 1
                self.moduleInst = data['data']
                self.moduleInstance = data['data']['resultSet']
                self.totalPage = data['data'].pageCount
                self.totalNumber = data['data'].rowCount
                // this.curPage = data['data'].currPage
                self.getInstanceCheckbox(data['data']['resultSet'])
            }
        })
        self.clickedNum = 10000;
    }

    //模型CI复选框
    getInstanceCheckbox(datas: any) {
        this.allInsCheck = false
        this.instanceCheckbox = []
        for (let data of datas) {
            this.instanceCheckbox.push({
                select: false,
                ID: data.ID
            })
        }
    }

    //全选复选框
    selectAllIns() {
        if (this.allInsCheck) {
            //全选状态
            for (let check of this.instanceCheckbox) {
                check.select = true
            }
        } else {
            for (let check of this.instanceCheckbox) {
                check.select = false
            }
        }
    }


    //删除CI通过复选框
    deleteInsByCheck() {
        let curP = this.selectPage
        let curThis = this
        let result: Array<any> = []
        //记录删除数量 与当页总数比较
        let count: number = 0
        for (let checkbox of this.instanceCheckbox) {
            if (checkbox.select) {
                result.push(checkbox.ID)
                count += 1
            }
        }
        if (count < this.instanceCheckbox.length) {
            count = 0
            //如果不是删除当页所有 则记录为0作为标识符
        }
        if(result.length == 0){
            toastr["error"]("请先勾选实例再删除", "提示：");
            return;
        }
        curThis.getModuleName(curThis.tabInfos)
        swal({
            title: '确定删除选中CI吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'instance/deleteInstance.do?moduleID=' + curThis.tabInfos + '&instanceID=' + result+ '&isDeletable=' + curThis.isDeletable;
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除CI成功", "", "success");
                            curThis.instanceChange.emit(Math.random())
                            if (curP == 1) {
                                //如果当前是第一页 页数仍传第一页
                                curThis.curPage = 1
                                curThis.pageComponent.currPage = 1
                                // curThis.pageChange(1)
                                curThis.selectPage = 1
                                curThis.getmoduleInstance()
                            } else if (count == 0) {
                                //没有删完这一页所有CI时 还是发请求停在这一页
                                curThis.selectPage = curP
                                // curThis.pageChange(curP)
                                curThis.getmoduleInstance()
                            } else {
                                //删完此页 回上一页
                                // curThis.pageChange(curP - 1)
                                curThis.selectPage = curP - 1
                                curThis.getmoduleInstance()
                            }
                            curThis.showDatas()
                        } else {
                            swal("删除失败", data.message, "error");
                            return false
                        }
                    })
                } else {
                    return
                }
            });
    }

    isChangeVisible = false
    // 批量修改CI
    changeInsByCheck() {
        this.isChangeVisible = true
        this.loadingAllData = false
        this.relationshipModule2 ="999999"
        this.relaKeyword2 = ""
        this.changeObject = {}
        this.changeList = []
    }

    handleChangeOk = (e:any) => {
        let curthis = this
        let tempinstance = JSON.stringify(this.changeObject)
        let tempinstancelist: any = []
        for(let ins of this.changeList){
            if(ins.checked){
                let tins = {instanceID:ins.ID,Name:ins['名称'],CICode:ins['CICode']}
                tempinstancelist.push(tins)
            }
        }
        if(tempinstancelist.length == 0){
            toastr["error"]("未选择实例", "模型CI");
            return
        }
        if(tempinstance == "{}"){
            toastr["error"]("未填写修改内容", "模型CI");
            return
        }
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "instance/batchInstance.do",
            data: {moduleID:this.tabInfos,instance:tempinstance,instanceIDs:JSON.stringify(tempinstancelist)},
            success: function (data: any) {
                if (data.code == "000000") {
                    toastr["success"]('批量修改成功', "模型CI");
                    curthis.isChangeVisible = false;
                    curthis.sinSelect()
                } else {
                    toastr["error"](data['message'], "模型CI");
                }
            },
            dataType: "json"
        });

    }

    handleChangeCancel = (e:any) => {
        this.isChangeVisible = false;
    }

    //导入 1属性 2CI 3入库 4上架 5下架
    importModule(ind: number, flag: boolean, event: any) {
        if (ind == 1) {
            this.upFile1 = flag
            this.fileList = event.target.files
        } else if (ind == 2) {
            //CI
            this.upFile2 = flag
            this.fileList = event.target.files
        } else if (ind == 3) {
            //入库
            this.upFile3 = flag
            this.fileList = event.target.files
            // this.loading = 1;
        } else if (ind == 4) {
            //上架
            this.upFile4 = flag
            this.fileList = event.target.files
        } else if (ind == 5) {
            //下架
            this.upFile5 = flag
            this.fileList = event.target.files
        }
    }
    //隐藏上传btn
    disUploadBtn(ind: number, flag: boolean) {
        if (ind == 1) {
            this.upFile1 = flag
        } else if (ind == 2) {
            this.upFile2 = flag
        } else if (ind == 3) {
            this.upFile3 = flag
        } else if (ind == 4) {
            this.upFile4 = flag
        } else if (ind == 5) {
            this.upFile5 = flag
        }
    }
    // 定义事件，上传文件     
    uploadfile(ind: number) {
        // this.loading = 1;
        // $("#loadView").show;

        let file: File = this.fileList[0];
        let formData = new FormData();
        formData.append('file', file, file.name);

        // 开始上传     
        if (ind == 1) {

            let url = 'moduleAttributes/importAttribute.do?moduleID=' + this.tabInfos
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
                // this.loading = 1;
                if (data['code'] == '000000') {
                    swal("上传成功", "", "success");
                    this.showDatas()
                    this.upFile1 = false
                    $("#J_FileUpload").val("")
                    $('#closeUpload1').click()
                } else {
                    swal("导入失败", data.message, "error");
                    this.upFile1 = false
                    $("#J_FileUpload").val("")
                    $('#closeUpload1').click()
                }
            })
            // this.loading = 0;
        } else if (ind == 2) {
            //CI
            let url = 'instance/importInstance.do?moduleID=' + this.tabInfos
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("上传成功", "", "success");
                    this.selectPage = 1
                    this.showDatas()
                    this.upFile2 = false
                    this.getmoduleInstance()
                    $("#J_FileUpload2").val("")
                    $('#closeUpload2').click()
                } else {
                    swal("导入失败", data.message, "error");
                    this.upFile2 = false
                    $("#J_FileUpload2").val("")
                    $('#closeUpload2').click()
                }
            })
            // this.loading = 0;
        } else if (ind == 3) {
            //入库
            this.loading = 1;
            this.loadingType = "入库";
            let url = 'instance/initImportInstance.do?moduleID=' + this.tabInfos
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("上传成功", "", "success");
                    this.selectPage = 1
                    this.showDatas()
                    this.upFile3 = false
                    this.getmoduleInstance()
                    $("#J_FileUpload3").val("")
                    $('#closeUpload3').click()
                } else {
                    swal("导入失败", data.message, "error");
                    this.upFile3 = false
                    $("#J_FileUpload3").val("")
                    $('#closeUpload3').click()
                }
                this.loading = 0;
            })

        } else if (ind == 4) {
            //上架
            this.upVisible = false;
            this.loading = 1;
            this.loadingType = "上架";
            let url = `instance/overheadMachine.do?moduleID=${this.tabInfos}&InvocationBastionService=${this.upSwitchValue}`
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
                // this.loading = 1;
                //$("#loadView").show();
                if (data['code'] == '000000') {
                    swal("上传成功", "", "success");
                    this.selectPage = 1
                    this.showDatas()
                    this.upFile4 = false
                    this.getmoduleInstance()
                    $("#J_FileUpload4").val("")
                    $('#closeUpload4').click()
                } else {
                    swal("导入失败", data.message, "error");
                    this.upFile4 = false
                    $("#J_FileUpload4").val("")
                    $('#closeUpload4').click()
                }
                this.loading = 0;
            })

        }else if (ind == 5) {
            //下架
            this.downVisible = false;
            this.loading = 1;
            this.loadingType = "下架";
            let url = `instance/offMachine.do?moduleID=${this.tabInfos}&InvocationBastionService=${this.downSwitchValue}`
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
                // this.loading = 1;
                //$("#loadView").show();
                if (data['code'] == '000000') {
                    swal("上传成功", "", "success");
                    this.selectPage = 1
                    this.showDatas()
                    this.upFile5 = false
                    this.getmoduleInstance()
                    $("#J_FileUpload5").val("")
                    $('#closeUpload5').click()
                } else {
                    swal("导入失败", data.message, "error");
                    this.upFile5 = false
                    $("#J_FileUpload5").val("")
                    $('#closeUpload5').click()
                }
                this.loading = 0;
            })
        }
    }


    async exportModule(ind: number) {
        var that = this
        await this.getModuleName(this.tabInfos)
        if (ind == 1) {
            that.exportLoading = 1
            that.resposeExportInstance("all", ind)
            return;
        }
        that.checkRela.forEach((item:any) => item.checked = false);
        that.allRelaChecked = false
        that.RelaIndeterminate = false
        layer.open({
            type: 1,
            title: '确认导出实例',
            area: ['420px', '320px'],
            shade: 0,
            offset: 'auto',
            content: $(`#checkcheck`),
            btn: ['导出全部', '导出当前页','导出所选'],
            btnAlign: 'c',
            yes: function () {
                layer.closeAll();
                that.exportLoading = 1
                that.resposeExportInstance("all", ind)
            },
            btn2: function () {
                layer.closeAll();
                that.exportLoading = 1
                that.resposeExportInstance("sec", ind)
            },
            btn3: function () {
                layer.closeAll();
                that.resposeExportInstance("select", ind)
            },
            end: function () {
                $('#checkcheck').css({ display: 'none' })
            },
            zIndex: layer.zIndex,
            success: function (layero: any) {
                layer.setTop(layero);

            }
        });
    }
    tableN: string;
    resposeExportInstance(allOrCurrent: string, ind: number) {
        let selmtID = []
        if(allOrCurrent == 'select'){
            let arr: Array<any> = []
            for (let datas of this.instanceCheckbox) {
                if (datas.select) {
                    arr.push(datas.ID)
                }
            }
            selmtID = arr
            if(selmtID.length == 0){
                toastr["warning"]('未选择实例','导出实例');
                return
             }
        }
        let that = this;
        that.exportLoading = 1
        let url, data;

        if (ind == 1) {
            url = config.webServer + 'moduleAttributes/exportAttribute.do'
            this.tableN = "模型属性"
        } else {
            //CI
            url = config.webServer + 'instance/exportInstance.do'
            this.tableN = "实例"
        }
        var checkedrela = []
        for(let ch of that.checkRela){
            if(ch.checked){
                checkedrela.push(ch.ralationshipID)
            }
        }

        if (allOrCurrent === "all") {
            data = "&moduleID=" + this.tabInfos
        } else {
            data = "&moduleID=" + this.tabInfos + "&pageNum=" + this.selectPage + "&pageSize=16";
        }
        if(allOrCurrent == "select"){
            data += "&instanceIDs="+ JSON.stringify(selmtID);
        }
        if (this.relationshipModule == "999999") {
            data = data + "&keyword=" + this.relaKeyword
        } else {
            data = data + "&relaKeyword=" + this.relaKeyword + '&ralationshipID=' + this.ralationshipID
        }
        if (checkedrela.length > 0) {
            data = data + "&needRelationship=true"+ "&relationshipIDs=" + checkedrela
        } else {
            data = data + "&needRelationship="+ "&relationshipIDs=" + checkedrela;
        }

        var xhr = new XMLHttpRequest();
        xhr.open('post', url, true);

        xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        xhr.responseType = "blob"; // 返回类型blob
        xhr.withCredentials = true;
        xhr.send(data)


        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                var blob = xhr.response;
                var fileName = that.exlName + that.tableN + '.xls';
                if (window.navigator.msSaveOrOpenBlob) {			// IE浏览器下
                    navigator.msSaveBlob(blob, fileName);
                } else {
                    var link = document.createElement("a");
                    link.href = window.URL.createObjectURL(blob);
                    link.download = fileName;
                    link.click();
                    window.URL.revokeObjectURL(link.href);
                }

                // var blob = xhr.response;
                // var reader = new FileReader();
                // console.log(xhr.response);
                // // reader.readAsDataURL(blob);
                // reader.onload = function (e) {
                that.exportLoading = 0;
                if (allOrCurrent == "all") {
                    toastr["success"]('成功导出全部实例', '导出实例');
                } else {
                    toastr["success"]('成功导出当页实例', '导出实例');
                }
                //     var a = document.createElement('a');
                //     a.download = that.exlName + that.tableN + '.xls';
                //     console.log(URL.createObjectURL(blob));
                //     a.href = URL.createObjectURL(blob);;
                //     document.getElementsByTagName("body")[0].appendChild(a);
                //     a.click();


                // }
            }
        };

    }

    //导出 1属性 2CI
    // exportModule(ind: number) {
    // if (ind == 1) {
    //     let url = 'moduleAttributes/exportAttribute.do?moduleID=' + this.tabInfos
    //     window.open(config.webServer + url)
    // } else {
    //     //CI
    //     let url = 'instance/exportInstance.do?moduleID=' + this.tabInfos
    //     window.open(config.webServer + url)
    // }
    // }






    //下载模板 1属性 2CI
    downLoadSimple(ind: number) {
        if (ind == 1) {
            let url = 'moduleAttributes/downloadAttribute.do'
            window.open(config.webServer + url);
        } else {
            //CI
            let url = 'instance/downloadInstanceTemplate.do?moduleID=' + this.tabInfos
            window.open(config.webServer + url);
        }
    }



    ////CI啊CI
    /*获取当前模型所有数据  
    带insID为编辑CI 返回数据中instance select中true则为已关联实力 要在table中展示
    不带则为新建CI instance中所有select均为false table数据为空
    */
    getAllModuleInfo(moduleId: string, insId?: string) {
        return new Promise((resolve) => {
            let url = ''
            if (insId != undefined) {
                //编辑
                url = 'instance/getRelationshipedInstance.do?moduleID=' + moduleId + '&instanceID=' + insId + '&from=' + '1' + '&to=' + '99999'
            } else {
                //新建
                url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos
            }
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data.code == '000000') {
                    resolve(data.data);
                    this.allInfo = data.data
                    //如果不点击后面tab页会不初始化组件就会丢数据，所以先存一次原数据
                    let obj: any = {}
                    for (let relaDatas of data.data) {
                        obj[relaDatas.ralationshipID] = []
                        for (let insDatas of relaDatas.instance) {
                            if (insDatas.private_selected) {
                                obj[relaDatas.ralationshipID].push(insDatas.private_id)
                            }
                        }
                    }
                    this.saveInsArr[insId] = obj
                }
            })
        })
    }


    //新建模型CI
    newModalInstance() {
        layer.closeAll();
        this.getAllModuleInfo("");
        this.title = '新建'
        this.saveInsArr[0] = {}
        this.editModuleIns = {}
        this.newModInsFlag = 1
        this.validInsFlag = ''

        this.getAllRelaGroup(this.tabInfos)
        this.selTableInfo = {}
        this.allTh = {}
        this.selOptions = {}
        this.selRef = {}
        this.doFlag = Math.random()
        this.disabledSave = false

        layer.open({
            type: 1,
            title: '新增',
            content: $('#NewOrEditModalInstance'),
            area: ['1150px', '650px'],
            shade: 0,
            maxmin: true,
            moveOut: true,
            offset: 'auto',
            cancel: function (index: any) {
                $('#NewOrEditModalInstance .cancel-btn').click();
                return false;
            }
        });
    }
    fadeShow(modal: any) {
        modal.isFade = !modal.isFade;
    }
    // 取消
    cancelInstance(modal?: any, ind?: number) {
        let that = this;
        if (this.title == '新建') {
            layer.confirm('是否要保存', {
                btn: ['保存', '取消'], //按钮
                zIndex: layer.zIndex,
                success: function (layero: any) {
                    layer.setTop(layero);
                },
            }, function (index: any) {
                that.saveInstance();
                layer.close(index);
            }, function () {
                var length = $('#NewOrEditModalInstance').parent().parent().attr('id').toString().length;
                layer.close($('#NewOrEditModalInstance').parent().parent().attr('id').toString().substring(11, length));
                $('#NewOrEditModalInstance').css({ display: 'none' });
            });

        } else {
            let nowModal;
            let oldModal;
            for (let temp of that.modalList) {
                if (temp.modalId == ind) {
                    nowModal = temp;
                }
            }
            for (let temp of that.oldModalList) {
                if (temp.modalId == ind) {
                    oldModal = temp;
                }
            }
            if (JSON.stringify(oldModal.allInfo) == JSON.stringify(nowModal.allInfo) && JSON.stringify(oldModal.editModuleIns) == JSON.stringify(nowModal.editModuleIns) && JSON.stringify(oldModal.selOptions) == JSON.stringify(nowModal.selOptions) && JSON.stringify(oldModal.selRef) == JSON.stringify(nowModal.selRef)) {
                var length = $(`#${ind}`).parent().parent().attr('id').toString().length;
                layer.close($(`#${ind}`).parent().parent().attr('id').toString().substring(11, length));
                $(`#${ind}`).css({ display: 'none' });
            } else {
                layer.confirm('是否要保存', {
                    btn: ['保存', '取消'], //按钮
                    zIndex: layer.zIndex,
                    success: function (layero: any) {
                        layer.setTop(layero);
                    },
                }, function (index: any) {
                    that.saveInstance(modal, ind);
                    layer.close(index);
                }, function () {
                    var length = $(`#${ind}`).parent().parent().attr('id').toString().length;
                    layer.close($(`#${ind}`).parent().parent().attr('id').toString().substring(11, length));
                    $(`#${ind}`).css({ display: 'none' });
                });
            }

        }
    }

    //保存新建模型CI
    saveInstance(info?: any, ind?: number) {
        let curP = this.selectPage
        if (this.title == '新建') {
            ind = 0
        }
        if (info&&info.allInfo&&info.allInfo.length > 0) {
            for (let rela of this.relashipModuleList[info.allInfo[0].selectedModuleID]) {
                // 0 1v1  1 1vN  2 Nv1  3 NvN
                if (info.allInfo[0].selectedModuleID == rela.selectedModuleID) {
                    if (rela['limitCodition'] == 0 || rela['limitCodition'] == 2) {
                        if (this.saveInsArr[ind][rela['ralationshipID']] != undefined && this.saveInsArr[ind][rela['ralationshipID']].length > 1) {
                            toastr["error"]('该模型只能有一个CI与' + rela['ralationshipModule'] + '存在' + rela['ralationshipTypeName'] + '关系', "模型CI");
                            return false
                        }
                    }
                } else if (info.allInfo[0].selectedModuleID == rela.ralationshipModuleID) {
                    if (rela['limitCodition'] == 0 || rela['limitCodition'] == 1) {
                        if (this.saveInsArr[ind][rela['ralationshipID']] != undefined && this.saveInsArr[ind][rela['ralationshipID']].length > 1) {
                            toastr["error"]('该模型只能有一个CI与' + rela['ralationshipModule'] + '存在' + rela['ralationshipTypeName'] + '关系', "模型CI");
                            return false
                        }
                    }
                }

            }
        }

        if (this.title == '新建') {
            Object.assign(this.editModuleIns, this.selRef, this.selOptions)
            //新建CI
            //发送请求保存新建的CI
            let url = 'instance/addInstance.do?moduleID=' + this.tabInfos
            let params = 'instance=' + JSON.stringify(this.editModuleIns) + '&relationship=' + JSON.stringify(this.saveInsArr[0])
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    this.relaIns = []
                    toastr["success"]('保存成功', "模型CI");
                    this.instanceChange.emit(Math.random())
                    var length = $('#NewOrEditModalInstance').parent().parent().attr('id').toString().length;
                    layer.close($('#NewOrEditModalInstance').parent().parent().attr('id').toString().substring(11, length));
                    $('#NewOrEditModalInstance').css({ display: 'none' });

                    this.showDatas()
                    this.selectPage = 1
                    this.getmoduleInstance()
                    this.moduleInstance = []
                } else {
                    toastr["error"](data['message'], "模型CI");
                    return false
                }
            })
        } else {
            let tempID: any;
            if (info.type == 1) {
                tempID = info.data[0].moduleID;
            } else {
                tempID = this.clickInsInfoID[ind];
            }


            Object.assign(info.editModuleIns, info.selRef, info.selOptions)
            let tempinstance = JSON.stringify(info.editModuleIns).replace(/&/g, "%26");
            let url = 'instance/modifyInstance.do?moduleID=' + tempID
            let params = 'instance=' + tempinstance + '&relationship=' + JSON.stringify(this.saveInsArr[ind])
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]('保存成功', "模型CI");
                    // document.getElementById(String(ind)).parentElement.parentElement.style.display = 'none';
                    // $(`#${ind}`).parent().parent().remove();
                    // $(`#${ind}`).parent().parent().remove();
                    var length = $(`#${ind}`).parent().parent().attr('id').toString().length;
                    layer.close($(`#${ind}`).parent().parent().attr('id').toString().substring(11, length));
                    $(`#${ind}`).css({ display: 'none' });
                    this.showDatas()
                    this.curPage = curP
                    this.pageComponent.currPage = curP
                    if (this.relationshipModule == "999999") {
                        this.getmoduleInstance()
                    } else {
                        this.sinSelectInstance()
                    }
                    this.pageChange(curP)
                    this.editModuleIns = {}
                } else {
                    toastr["error"](data['message'], "模型CI");
                }
            })


        }
    }

    showDateTest() {
        return new Promise((resolve) => {
            this.testDate = this.data
            resolve(this.testDate);

        })
    }

    insModule: string = ''
    insID: string = ''
    // 查看更多关系（20条以后）
    async showMoreRela(instanceID: any, moduleID: any) {
        $(`#showmore${moduleID}`).css({ display: 'none' });
        let curThis = this
        var InsRelaRole: any = []
        InsRelaRole = await curThis.getMoreRela(instanceID, moduleID);
        for (let tempSecond of curThis.modalList) {
            if (tempSecond['modalId'] == instanceID) {
                for (let tempInsRelaRole of InsRelaRole) {
                    for (let tempInsRela of tempSecond['allInfo']) {
                        if (tempInsRela['selectedModuleLevel'] == tempInsRelaRole['selectedModuleLevel'] && tempInsRelaRole['instance'].length > 0) {
                            for (let tempins of tempInsRelaRole['instance']) {
                                tempInsRela['instance'].push(tempins)
                            }
                        }
                    }
                }
            }
        }
    }
    getMoreRela(instanceID: any, moduleID: any) {
        return new Promise((resolve) => {
            let curThis = this

            let url = 'instance/getRelationshipedInstance.do?moduleID=' + moduleID + '&instanceID=' + instanceID + '&from=' + '21' + '&to=' + '999999'
            curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    resolve(data['data'])
                    curThis.InsRela = data['data']
                    for (let arr of curThis.InsRela) {
                        if (arr['instance'].length > 0) {
                            let newArr = []
                            for (let insArr of arr['instance']) {
                                if (insArr['private_selected']) {
                                    newArr.push(insArr)
                                }
                            }
                            this.selTableInfo[arr['ralationshipID']] = newArr
                            if (newArr.length > 0) {
                                curThis.getAttrData(arr['ralationshipModuleID'], arr.ralationshipID)
                            }
                        }
                    }

                } else {
                    // toastr["error"](data['message'], '提示：');

                }
            })
        })

    }

    //编辑CI
    async editInstance(ins: any, i: number, type: 1) {
        if ($('#NewOrEditModalInstance').parent().parent().attr('id')) {
            var length = $('#NewOrEditModalInstance').parent().parent().attr('id').toString().length;
            layer.close($('#NewOrEditModalInstance').parent().parent().attr('id').toString().substring(11, length));
            $('#NewOrEditModalInstance').css({ display: 'none' });
        }
        this.initIdList = []
        this.disabledSave = true
        let that = this;
        if (!ins.ID) {
            ins.ID = ins.private_id
        }
        if (this.ids.indexOf(ins.ID) != -1) {
            return;
        }
        this.wait = layer.open({
            type: 3,
            time: 5000,
            zIndex: layer.zIndex,
            success: function (layero: any) {
                layer.setTop(layero);
            },
        });
        let namet: any;
        let midt: any;
        let allRelaGroupt: any;
        let datat: any;
        let editModuleInst: any;
        let allInfot: any;
        let selOptionst: any;
        let selReft: any;
        let CICodet: any;
        let mid: any;
        that.insID = ins.ID
        that.selectedInstanceID = ins.ID
        that.title = '编辑'
        that.saveInsArr[ins.ID] = {}
        that.editModuleIns = {}
        that.validInsFlag = ''
        that.selTableInfo = {};
        that.allTh = {}
        that.selOptions = {}
        that.selRef = {}
        that.doFlag = Math.random()

        midt = ins.ID;
        editModuleInst = {};
        selOptionst = {};
        selReft = {};
        if (type == 1) {
            that.clickedNum = i;
            that.insModule = ins.moduleID
            namet = ins.moduleName;
            await that.getModuleRalationshipList(ins.moduleID, false);
            allRelaGroupt = await that.getAllRelaGroup(that.tabInfos);
            datat = await that.showDateTest();
            mid = ins.moduleID;
            CICodet = ins.CICode;
        } else {
            namet = '';
            that.clickInsInfoID[ins.private_id] = ins.private_ralationshipModuleID
            await that.getModuleRalationshipList(ins.private_ralationshipModuleID, false);
            allRelaGroupt = await that.getAllRelaGroup(ins.private_ralationshipModuleID);
            datat = await that.getNextAttrData(ins.private_ralationshipModuleID);
            mid = ins.private_ralationshipModuleID;
            CICodet = 0;
            ins = await that.getmoduleInstances();
        }
        let editModuleInstemp = {};
        editModuleInstemp['instanceID'] = ins.ID
        editModuleInstemp['CICode'] = ins['CICode']


        for (let i in datat) {
            if (datat[i]['attributesName'] != 'CICode') {
                editModuleInstemp[datat[i]['instanceColumnName']] = ins[datat[i]['attributesName']]
                if (datat[i]['attributesType'] == 'OPTION') {
                    selOptionst[datat[i]['instanceColumnName']] = ins[datat[i]['attributesName']]
                } else if (datat[i]['attributesType'] == 'REFERENCE' && this.insRefData[datat[i]['instanceColumnName']]) {
                    for (let obj of this.insRefData[datat[i]['instanceColumnName']]) {
                        if (ins[datat[i]['attributesName']] == obj.Name) {
                            selReft[datat[i]['instanceColumnName']] = obj.ID
                        }
                    }
                }
            }

        }
        editModuleInst = editModuleInstemp
        that.editModuleIns = editModuleInstemp
        that.selOptions = selOptionst
        that.selRef = selReft
        that.showLayer(namet, midt, allRelaGroupt, datat, editModuleInst, allInfot, selOptionst, selReft, CICodet, type, this.allOptionData, this.insRefData)
        allInfot = await that.getAllModuleInfo(mid, ins.ID)
        await that.getTimeLineData(mid, ins.ID);
        setTimeout(() => {
            for (let temp of that.modalList) {
                if (temp.modalId == ins.ID) {
                    temp['allInfo'] = allInfot;
                    temp['timelineData'] = that.timelineData;
                    temp['isLoadingFinish'] = true;
                    temp['showTime'] = true;
                }
            }
            for (let temp of that.oldModalList) {
                if (temp.modalId == ins.ID) {
                    temp['allInfo'] = JSON.parse(JSON.stringify(allInfot));;
                }
            }
        }, 1000);
        let baseInfo = this.relationshipModuleList.filter((item: Object) => {
          return item['ralationshipGroupName'] === '基础关系'
        })
        if(baseInfo.length === 0) this.disabledSave = false

    }
    getInitData(data: any, modal: any) {
      this.initIdList.push(data)
      let baseInfo = modal.allInfo.filter((item: Object) => {
        return item['ralationshipGroupName'] === '基础关系'
      })
      if(this.initIdList.length === baseInfo.length) {
        this.disabledSave = false
      }
    }

    //删除CI
    delInstance(modal?: any) {
        let ind = modal.modalId
        let curP = this.selectPage
        let curThis = this
        swal({
            title: '确定删除此CI吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'instance/deleteInstance.do?moduleID=' + curThis.tabInfos + '&instanceID=' + modal.editModuleIns['instanceID']
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除CI成功", "", "success");
                            curThis.instanceChange.emit(Math.random())

                            // document.getElementById(String(ind)).parentElement.parentElement.style.display = 'none';
                            // $(`#${ind}`).parent().parent().remove();
                            var length = $(`#${ind}`).parent().parent().attr('id').toString().length;
                            layer.close($(`#${ind}`).parent().parent().attr('id').toString().substring(11, length));
                            $(`#${ind}`).css({ display: 'none' });
                            if (curP == 1) {
                                curThis.curPage = 1
                                curThis.pageComponent.currPage = 1
                                curThis.pageChange(1)
                                curThis.selectPage = 1
                                curThis.getmoduleInstance()
                            } else if (curThis.moduleInstance.length == 1) {
                                curThis.curPage = curP - 1
                                curThis.pageComponent.currPage = curP - 1
                                curThis.pageChange(curP - 1)
                                curThis.selectPage = curP - 1
                                curThis.getmoduleInstance()
                            } else {
                                curThis.pageChange(curP)
                                curThis.selectPage = curP
                                curThis.getmoduleInstance()
                            }
                            curThis.showDatas()
                        } else {
                            swal("删除失败", data.message, "error");
                            return false
                        }
                    })
                } else {
                    return
                }
            });

    }

    //CI验证
    validateIns(param: any, val: string) {
        //验证数字
        if (param.attributesType == 'INTEGER') {
            ((/^[0-9]*$/.test(val)) || val == '') ? this.validInsFlag = '' : this.validInsFlag = param.attributesID
        } else {
            //小数
            ((/^-?\d+\.\d+$/.test(val)) || (/^[0-9]*$/.test(val)) || val == '') ? this.validInsFlag = '' : this.validInsFlag = param.attributesID
        }
    }

    //CI下拉菜单选择 key：instanceColumnName  value：选中value
    changeOpt(row: any) {
    }

    //CI引用选择 key：instanceColumnName  value：选中的ins id
    changeRef(row: any) {
    }

    //获取CI信息 双击后调用
    getSelIns(data: any) {
        this.allTh = {}
        this.newModInsFlag = 1
        this.insAttrData = data
        this.getNextAttrData(data.private_ralationshipModuleID)
        this.getRelaGroupSel(data.private_ralationshipModuleID)
        let param = {
            ID: data.private_id,
            Name: data['名称'],
            moduleID: data.private_ralationshipModuleID,
            insAttrData: data
        }

        this.isCurrentInstance = true
        this.getInsInfo(param)

    }



    Err: Array<any> = []
    editModuleInsEn: Object = {}

    getmoduleInstances() {
        return new Promise((resolve) => {
            let url = 'instance/queryInstance.do?moduleID=' + this.clickInsInfoID[this.selectedInstanceID] + '&instanceID=' + this.selectedInstanceID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    resolve(data['data']['resultSet'][0])
                    // this.editModuleInsRole = data['data']['resultSet'][0];
                    // this.editModuleInsRole['instanceID'] = this.dataID

                }
            })
        })
    }

    insRelaDate: Array<any> = []


    initData() {

        this.getAllRelaGroup();
        this.getAttrGroup();

        this.getInsRela(this.selModuleID, this.dataID)
        this.getmoduleInstances();
        this.getmoduleInstance()

        this.getNextAttrData(this.clickInsInfoID);

    }

    dataID: string = ''
    //得到点进去的CI信息
    getInsInfo(data: any) {
        this.selRowID = data.ID
        this.selRowName = data['名称']
        this.selModuleID = data.moduleID
        this.getAttrData(this.selModuleID)
        this.getAttrGroupSel()
        // this.getInsRela(this.selModuleID, data.ID)
    }

    //获取CI关系
    getInsRela(moduleID: string, insID: string) {
        return new Promise((resolve) => {
            let curThis = this

            let url = 'instance/getRelationshipedInstance.do?moduleID=' + moduleID + '&instanceID=' + insID + '&from=' + '1' + '&to=' + '999999'
            curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    resolve(data['data'])
                    curThis.InsRela = data['data']
                    for (let arr of curThis.InsRela) {
                        if (arr['instance'].length > 0) {
                            let newArr = []
                            for (let insArr of arr['instance']) {
                                if (insArr['private_selected']) {
                                    newArr.push(insArr)
                                }
                            }
                            this.selTableInfo[arr['ralationshipID']] = newArr
                            if (newArr.length > 0) {
                                curThis.getAttrData(arr['ralationshipModuleID'], arr.ralationshipID)
                            }
                        }
                    }

                } else {
                    // toastr["error"](data['message'], '提示：');

                }
            })
        })

    }

    getselTable() {
        return new Promise((resolve) => {

            let curThis = this
            for (let arr of curThis.InsRela) {
                if (arr['instance'].length > 0) {
                    let newArr = []
                    for (let insArr of arr['instance']) {
                        if (insArr['private_selected']) {
                            newArr.push(insArr)
                        }
                    }
                    this.selTableInfo[arr['ralationshipID']] = newArr
                    resolve(this.selTableInfo[arr['ralationshipID']])

                    // if (newArr.length > 0) {
                    //     let param2 = curThis.getAttrData(arr['ralationshipModuleID'], arr.ralationshipID)
                    // }
                }
            }
        })
    }



    //获取模型下数据 获取th
    getAttrData(moduleID: string, relaID?: string) {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.attrData = data['data'];
                if (relaID != undefined) {
                    let obj = {}
                    this.allTh[relaID] = data['data']
                }

            } else {
                // toastr["error"](data['message'], '提示：');
            }

        });
        // this.data = data['data'];

    }

    getModuleName(moduleID: string) {
        return new Promise((resolve) => {
            let url1 = 'module/getModuleInfo.do?moduleID=' + moduleID
            this.CmdbService.getDataByFullUrl(url1).subscribe(data => {
                if (data["code"] == "000000") {
                    this.exlName = data.data.moduleName
                    this.isDeletable = data.data.isDeletable
                } else {
                    // toastr["error"](data['message'], '提示：');
                }
                resolve()
            });
        })
    }
    //获取点进去后模型下属性列表
    getNextAttrData(moduleID: string) {
        return new Promise((resolve) => {
            let url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    resolve(data['data'])
                    this.nextAttrData = data['data'];
                    this.nextAttrData.splice(1, 0, this.CICodeData)
                    this.getOptionData();
                } else {
                    // toastr["error"](data['message'], '提示：');
                }

            })
        });
        // this.data = data['data'];
    }


    //获取selTable选中数据
    getRelaData(data: any, ind: any, attrid: any) {
        let that = this;
        if (ind == 'xj') {
            that.saveInsArr[0] = that.saveInsArr[0] ? that.saveInsArr[0] : {}
            if (data.data.length > 0) {
                if (attrid != null) {
                    for (let i of this.data) {
                        if (i.attributesID == attrid) {
                            this.editModuleIns[i.instanceColumnName] = data.data[0]['名称'];
                            this.selRef[i.instanceColumnName] = data.data[0]['private_id'];
                        }
                    }
                }
                that.saveInsArr[0][data.id] = []
                let k: any
                for (let i in that.allInfo) {
                    if (that.allInfo[i]['ralationshipID'] == data.id) {
                        that.allInfo[i]['instance'] = []
                        k = i
                    }
                }
                for (let obj of data.data) {
                    that.saveInsArr[0][data.id].push(obj.private_id)
                    obj.private_selected = true
                    that.allInfo[k]['instance'].push(obj)
                }
            } else {
                if (attrid != null) {
                    for (let i of this.data) {
                        if (i.attributesID == attrid) {
                            this.editModuleIns[i.instanceColumnName] = "";
                            this.selRef[i.instanceColumnName] = "";
                        }
                    }
                }
                that.saveInsArr[0][data.id] = []
            }
        } else {
            if (that.ids.indexOf(ind) != -1) {
                for (let tempModal of that.modalList) {
                    if (tempModal.modalId == ind) {
                        if (data.data.length > 0) {
                            if (attrid != null) {
                                for (let i of tempModal.data) {
                                    if (i.attributesID == attrid) {
                                        tempModal.editModuleIns[i.instanceColumnName] = data.data[0]['名称'];
                                        tempModal.selRef[i.instanceColumnName] = data.data[0]['private_id'];
                                    }
                                }
                            }
                            that.saveInsArr[ind][data.id] = []
                            let k: any
                            for (let i in tempModal.allInfo) {
                                if (tempModal.allInfo[i]['ralationshipID'] == data.id) {
                                    tempModal.allInfo[i]['instance'] = []
                                    k = i
                                }
                            }
                            for (let obj of data.data) {
                                that.saveInsArr[ind][data.id].push(obj.private_id)
                                obj.private_selected = true
                                tempModal.allInfo[k]['instance'].push(obj)
                            }
                        } else {
                            if (attrid != null) {
                                for (let i of tempModal.data) {
                                    if (i.attributesID == attrid) {
                                        tempModal.editModuleIns[i.instanceColumnName] = '';
                                        tempModal.selRef[i.instanceColumnName] = '';
                                    }
                                }
                            }
                            that.saveInsArr[ind][data.id] = []
                            for (let i in tempModal.allInfo) {
                                if (tempModal.allInfo[i]['ralationshipID'] == data.id) {
                                    tempModal.allInfo[i]['instance'] = []
                                }
                            }
                        }
                    }

                }

            }
        }

    }


    editOptRow(value: any) {

    }

    changeSel() {
        this.isReferenceAttr = false;
        this.showAsList = false
        // alert("hehe")
    }
    
    // 导出时关系多选

    updateAllRelaChecked(): void {
      this.RelaIndeterminate = false;
      if (this.allRelaChecked) {
        this.checkRela.forEach((item:any) => item.checked = true);
      } else {
        this.checkRela.forEach((item:any) => item.checked = false);
      }
    }
  
    updateSingleRelaChecked(list: string[]): void {
        for(let ch of this.checkRela){
            if(list.indexOf(ch.ralationshipID) > -1){
                ch.checked = true
            }else{
                ch.checked = false
            }
        }
      if (this.checkRela.every((item:any) => item.checked === false)) {
        this.allRelaChecked = false;
        this.RelaIndeterminate = false;
      } else if (this.checkRela.every((item:any) => item.checked === true)) {
        this.allRelaChecked = true;
        this.RelaIndeterminate = false;
      } else {
        this.RelaIndeterminate = true;
      }
    }

    // 批量修改部分
    allChecked = false;
    checkedNumber = 0;
    displayData: Array<{ name: string; age: number; address: string; checked: boolean }> = [];
    indeterminate = false;
    loadingAllData = false;
    changeList:any = []
  
    currentPageDataChange($event: Array<{ name: string; age: number; address: string; checked: boolean }>): void {
      this.displayData = $event;
    }
  
    refreshStatus(): void {
      const allChecked = this.displayData.every(value => value.checked === true);
      const allUnChecked = this.displayData.every(value => !value.checked);
      this.allChecked = allChecked;
      this.indeterminate = (!allChecked) && (!allUnChecked);
    //   this.checkedNumber = this.dataSet.filter(value => value.checked).length;
    }
  
    checkAll(value: boolean): void {
      this.displayData.forEach(data => data.checked = value);
      this.refreshStatus();
    }

    //关键字搜索
    sinSelectByChange() {
        let self = this;

        setTimeout(() => {
            if (self.relationshipModule2 == "999999") {
                self.getAlldata(1)
            } else {
                self.getAlldata(2)
            }
        }, 1);
    }
    
    getAlldata(type:any) {
        this.loadingAllData = true
        this.changeList = []
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&pageSize=999999&pageNum=1'
        let param = type ==2 ? 'relaKeyword=' + this.relaKeyword2 + '&ralationshipID=' + this.relationshipModule2 : 'keyword=' + this.relaKeyword2
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                if (data.data.resultSet.length == 0) {
                    toastr["warning"]('无匹配CI信息', "提示：");
                }
                this.changeList = data.data.resultSet
                this.loadingAllData= false
                this.allChecked = false
            }
        })
    }
  
}

