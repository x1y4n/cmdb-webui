import { Component, ViewChild, OnInit, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FileUploader } from 'ng2-file-upload';

declare var $: any;
declare var toastr: any;
declare var config: any;
declare var TopologyEditor: any;
declare var swal: any;
declare var layer: any;


@Component({
    selector: 'cmdb-maintain-table',
    templateUrl: './../view/cmdb-maintain-table.component.html',
    styleUrls: ['./style.css']
})
export class CmdbMaintainTableComponent implements OnInit {

    uploader: FileUploader = new FileUploader({
        url: "moduleAttributes/importAttribute.do",
        method: "POST",
        allowedFileType: ['xls'],
        allowedMimeType: ['xls/xlsx'],
        removeAfterUpload: true,
        isHTML5: false,
        autoUpload: false
    });
    fileList: FileList
    haveRela: boolean = false
    upFile: boolean = false
    //显示文件上传框
    uploadDiv: boolean = false
    //表头
    selName: Array<any> = []
    //接受传递来的id
    @Input()
    tabInfo: string
    @Input()
    maintainGroupID: number;
    //tab页切换维护组和我的资源，0显示维护组实例列表，1显示我的实例列表
    @Input()
    selected: number;
    //高级搜索input
    showSel: boolean = false
    //高级搜索数据
    selData: Object = {}
    //关键字搜索
    keywords: string = ''
    //移交后的维护组/仓库ID
    newMaintainGroupID: number
    //移交选中的表格行id
    instanceID: any
    //移交选中的实例列表(名称，ID)
    selectedInstanceList: Array<any> = []
    //其他维护组列表
    @Input()
    maintainGroupList: Array<any> = []
    otherMaintainGroupList: Array<any> = []
    //所选维护组
    selectedmaintainGroupID: string;
    //选中的认领id
    selmtID: Array<any> = []
    //选中认领状态传给父
    @Output()
    goBack: EventEmitter<any> = new EventEmitter<any>()
    @Output()
    reMoveInstance: EventEmitter<any> = new EventEmitter<any>();

    keyword: string = ''
    //总条数
    totalNumber: number;
    showRemove: boolean
    //鼠标当前位置在表格的行数
    showLableButtonIndex: number
    //表格滚动高度
    tableScrollTop: number
    //当前实例已有的标签列表
    currentLable: Array<any> = []
    //自定义标签列表
    customLabelList: Array<any> = []
    //暂存自定义标签列表
    tempcustomLabelList: Array<any> = []
    //是否点击标签输入/显示区域
    isClearList: boolean = false;
    //显示增减标签对话框
    showChangeLabelDiv: number = -1
    //标签输入框绑定值
    newLabelName: string
    //用于存储点击Backspace前Label输入框值
    newLabelNameLast: string
    //满足输入框匹配值的自定义标签
    subCustomLabelList: Array<any> = []
    //下拉列表当前待选择位置
    selectedIndex: number = 0
    //新增或选择已有标签
    isAddLabel: boolean = true;
    //显示删除提示框
    showRemoveInstanceDiv: number = -10000;

    //所属维护组为多个时
    mainMGroup: Array<any> = []
    //显示隐藏的div
    mainMDiv: boolean = false
    //表格显示数据
    selectedData: Array<any> = [];
    //超级管理员不受权限限制
    @Input()
    isAdmin: boolean;
    //判断用户是否属于当前维护组
    @Input()
    isGroupMember: boolean;
    //申请加入维护组理由或自我介绍信息
    applyJoinReason: string = "";
    //分页
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1
    //表格数据
    data: Array<any> = []
    //选中rowid name
    selRowID: string = ''
    selRowName: string = ''
    //所有表头字段
    allRow: Array<any> = []
    //认领flag
    maintian: string = '0'
    //高级搜索
    advancedSearch: string = '';

    ralationshipID: string = ''
    //选中待编辑实例
    selectedInstanceID: number = -10000;
    //选中实例名称
    selectedInstanceName: string = '';
    //编辑或查看
    isEdit: boolean = false;

    topoGraphSelected: any = { "consumeGraphID": "moduleRelationshipDiv", "type": "viewModule", "topologyJson": [], "moduleOrInstance": "module" };;
    // topoGraphSelected: any = "";
    indicator: any;
    //显示类型：缩略图/查看/编辑/实例拓扑
    type: string = 'viewInstance';
    //实例拓扑/模型拓扑标记
    moduleOrInstance: string = 'viewInstance';
    //排序图标
    ruleIcon: any = {}
    cursel: string
    curover: string
    order: string = 'desc'

    @Input() isUseable: boolean
    exlName: string;

    loadingList: number = 0;

    exportLoading: number = 0;


    relaDetail: any;

    loadDetail: boolean = true;
    // 移交是否显示弹窗
    isShowModal: boolean = false;

    @ViewChild('pages') pageComponent: any
    modalWidth: number;
    topologyEditor = new TopologyEditor();

    modalList: any = [];
    ids: any = [];
    wait: any;
    checkRela:any = [];  // 导出时多选关系
    // 导出时关系多选
    allRelaChecked = false;
    RelaIndeterminate = false;
    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }

    ngOnInit() {
        $('#select2-single').select2({
            width: '100%'
        })
    }


    ngOnChanges(changes: SimpleChanges) {
        if (changes["selectedInstanceName"]) {
            this.showInstanceTopo(this.n)
        }
        this.allRow = []
        this.curover = ''
        this.cursel = ''
        // this.allRow = [{ attributesName: "名称" }, { attributesName: "标签" }, { attributesName: "配置类型" }, { attributesName: "所属维护组" }, { attributesName: "更新时间" }];
        if ((changes['tabInfo'] != null) && (changes['tabInfo'].currentValue != changes['tabInfo'].previousValue) || (changes['selected'] != null)) {
            this.keywords = ''
            this.selmtID = []
            this.selectedInstanceList = [];
            this.showSel = false
            this.selData = {}
            this.mainMDiv = false
            this.selectAll = false; 
            this.isShowModal = false;
            this.getAllRow();
        }
        this.relationshipModule = '999999';
        this.ralationshipID = '999999';
        this.selectPage = 1;
        this.getInstanceListByGroupID();
        this.getModuleRalationshipList()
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


    }

    getStyle(name: string) {
        if (name === '名称') {
            return {
                'max-width': '200px'
            }
        } 
        else {
            return {
                'max-width': '100px'
            }
        }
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
    //查询当前维护组对应模型下的所有实例数据
    getInstanceListByGroupID() {
        if (this.tabInfo && this.tabInfo != '') {
            let url = '';
            let params = '';
            if (this.relationshipModule == "999999") {
                params = 'keyword=' + this.keywords + '&advancedSearch=' + this.advancedSearch;
            } else {
                params = 'relaKeyword=' + this.keywords + '&advancedSearch=' + this.advancedSearch + '&ralationshipID=' + this.ralationshipID;
            }
            if (this.selected == 0) {
                url = 'maintainGroup/getInstanceListByGroupID.do?moduleID=' + this.tabInfo + '&maintainGroupID=' + this.maintainGroupID + '&pageNum=' + Number(this.selectPage) + '&orderBy=' + this.cursel + '&order=' + this.order;
            } else if (this.selected == 1) {
                this.isGroupMember = true;
                url = 'maintainGroup/getInstanceListByGroupMember.do?moduleID=' + this.tabInfo + '&pageNum=' + Number(this.selectPage) + '&orderBy=' + this.cursel + '&order=' + this.order;
            }
            console.log("url:::: " + url)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    // layer.closeAll();
                    this.selectAll = false
                    this.selectedData = []
                    this.totalPage = data['data'].pageCount
                    this.curPage = data['data'].pageNum
                    // this.selectPage = data['data'].pageNum
                    this.totalNumber = data['data'].resultCount
                    if (data.data.resultSet.length == 0) {
                        this.exlName = ""
                    } else {
                        this.exlName = data.data.resultSet[0]['配置类型']
                    }

                    this.data = data['data']['resultSet']
                    if (this.data.length > 0) {
                        for (let i in this.data) {
                            let row: any = {ModuleInstanceID: this.data[i]['ModuleInstanceID']};
                            for (let j in this.selName) {
                                if (this.selName[j] == '标签') {
                                    row[this.selName[j]] = this.data[i]['labelList']
                                } else {
                                    row[this.selName[j]] = this.data[i][this.selName[j]];
                                }
                            }
                            this.selectedData.push(row);
                        }
                    }
                } else {
                    toastr["error"](data['message'], '提示：');
                }
            });
        }
    }

    //维护组编辑标签按钮显示
    showLabelButton(index: number) {
        this.showLableButtonIndex = index;
    }
    resertLableButton() {
        this.showLableButtonIndex = -1;
    }
    changeLable(label: any, index: number) {
        if (!label) { label = [] };
        this.addWindowMask();
        this.showChangeLabelDiv = index;
        this.currentLable = [...label];
        this.getCoustomLableList();
        this.subCustomLabelList = [];
    }
    //添加遮罩层
    addWindowMask() {
        let ngthis = this;
        let mask = '<div id="windowMask" unselectable="on" style="display:display;background:#000;filter:alpha(opacity=10);opacity:0.3;left:0px;top:0px;position:fixed;height:100%;width:100%;overflow:hidden;z-index:10000;"></div>';
        $('body').append(mask);
        $('#windowMask').on('click', function () {
            $('#windowMask').remove();
            ngthis.showChangeLabelDiv = -1;
            ngthis.showRemoveInstanceDiv = -10000;
        })
    }
    //根据表格滚动高度动态设置气泡高度
    autoScroll(event: any) {
        this.tableScrollTop = $(event.target).scrollTop();
    }
    //点击×图标
    disSelectLabel(index: number) {
        this.currentLable.splice(index, 1);
        this.getCoustomLableList();
        this.clearList();
    }
    //点击Backspace前Label输入框值
    resertLastValue() {
        this.newLabelNameLast = this.newLabelName;
    }
    //在输入框点击Backspace时判断
    removeLastLabel() {
        if (!this.newLabelName && !this.newLabelNameLast && this.currentLable.length > 0) {
            if (this.currentLable[this.currentLable.length - 1].labelKind == '系统标签' || this.currentLable[this.currentLable.length - 1].labelKind == '应用标签') {
                toastr["warning"]("系统标签和应用标签无法删除！", "维护组管理");
            } else {
                this.currentLable.splice(this.currentLable.length - 1, 1);
            }
        }
        this.getLabelListByInput(null);
    }
    resertSelectedIndex(index: number) {
        this.selectedIndex = index;
    }
    //根据input框输入值获取自定义标签列表中的匹配项
    getLabelListByInput(event: any) {
        if (document.getElementById("subCustomLabelListDiv") && event && event.code) {
            if (event.code == 'ArrowUp' && this.selectedIndex > 0) {
                this.selectedIndex -= 1;
                document.getElementById("subCustomLabelListDiv").scrollTop -= 25;
            } else if (event.code == 'ArrowDown' && this.selectedIndex < this.subCustomLabelList.length - 1) {
                this.selectedIndex += 1;
                document.getElementById("subCustomLabelListDiv").scrollTop += 25;
            } else if (event.code != 'Enter') {
                this.selectedIndex = 0;
                document.getElementById("subCustomLabelListDiv").scrollTop = 0;
            }
        }
        this.subCustomLabelList = [];
        this.customLabelList = [...this.tempcustomLabelList];
        if (this.newLabelName) {
            if (this.newLabelName.indexOf(",") >= 0) {
                this.newLabelName = "";
                toastr["warning"]("实例标签名禁止使用逗号", "维护组管理");
                return;
            }
            for (let i in this.customLabelList) {
                if (this.customLabelList[i].labelName.indexOf(this.newLabelName) >= 0) {
                    for (let j in this.currentLable) {
                        if (this.currentLable[j].labelName == this.customLabelList[i].labelName) {
                            this.customLabelList.splice(Number(i), 1, "");
                        }
                    }
                } else {
                    this.customLabelList.splice(Number(i), 1, "");
                }
            }
        } else {
            for (let i in this.customLabelList) {
                for (let j in this.currentLable) {
                    if (this.currentLable[j].labelName == this.customLabelList[i].labelName) {
                        this.customLabelList.splice(Number(i), 1, "");
                    }
                }
            }
        }
        for (let i in this.customLabelList) {
            if (this.customLabelList[i]) {
                this.subCustomLabelList.push(this.customLabelList[i].labelName);
            }
        }
    }
    //鼠标点击输入框切换显示状态
    subCustomLabelDisplay() {
        document.getElementById("newLabelInput").focus();
        if (this.subCustomLabelList.length > 0 || (this.isClearList && this.subCustomLabelList.length == 0)) {
            this.subCustomLabelList = [];
            this.isClearList = false;
        } else {
            this.getLabelListByInput(null);
            this.isClearList = true;
        }
    }
    clearList() {
        this.subCustomLabelList = [];
    }
    getCoustomLableList() {
        let url = 'authorityLabel/getLabelByLabelGroupID.do'
        let param = 'labelKind=自定义标签';
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.customLabelList = data['data']
                this.tempcustomLabelList = [...this.customLabelList]
            } else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }
    //回车新增自定义标签
    addCoustomLable() {
        this.isAddLabel = true;
        for (let i in this.subCustomLabelList) {
            if (this.newLabelName == this.subCustomLabelList[i]) {
                this.selectedIndex = Number(i);
                this.isAddLabel = false;
            }
            if (!this.newLabelName) {
                this.isAddLabel = false;
            }
        }
        if (!this.isAddLabel) {
            this.currentLable.push({ "labelName": this.subCustomLabelList[this.selectedIndex], "labelID": "", "labelKind": "自定义标签" });
            this.newLabelName = "";
            this.getLabelListByInput(null);
        } else if (this.newLabelName) {
            let url = 'authorityLabel/addLabel.do?'
            let newLableInfo = {
                "description": "",
                "labelKind": "自定义标签",
                "labelName": this.newLabelName,
                "rule": ""
            }
            let param = 'labelInfo=' + JSON.stringify(newLableInfo)
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data.code == '000000') {
                    this.subCustomLabelList.push(this.newLabelName);
                    this.currentLable.push({ "labelName": this.newLabelName, "labelID": "", "labelKind": "自定义标签" });
                    this.tempcustomLabelList.push({ "labelName": this.newLabelName, "labelID": "", "labelKind": "自定义标签" });
                    this.newLabelName = "";
                    this.getLabelListByInput(null);
                } else {
                    toastr["error"](data.message, '提示：');
                }
            })
        }
    }
    //从列表选择一个标签
    chooseLabelFromList(label: string) {
        for (let i in this.customLabelList) {
            if (this.customLabelList[i].labelName == label) {
                this.currentLable.push(this.customLabelList[i])
            }
        }
        this.subCustomLabelDisplay();
    }
    //保存实例标签
    saveInstanceLabel(instanceID: number) {
        let url = 'warehouse/changeWarehouseInstanceLable.do?instanceID=' + instanceID
        let labelNames = '';
        for (let i in this.currentLable) {
            if (Number(i) < this.currentLable.length - 1) {
                labelNames += this.currentLable[i].labelName + ',';
            } else {
                labelNames += this.currentLable[i].labelName;
            }
        }
        let param = 'label=' + labelNames
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {
                this.cancelSetInstanceLabel();
                this.getInstanceListByGroupID();
                toastr["success"]("保存实例标签成功", "提示：");
            } else {
                toastr["error"](data.message, '提示：');
            }
        })
    }
    //取消保存实例标签
    cancelSetInstanceLabel() {
        $('#windowMask').remove();
        this.showChangeLabelDiv = -1;
        this.isClearList = true;
    }

    //申请加入维护组
    applyJoinGroup() {
        let url = 'maintainGroupMember/applyJoinGroup.do?maintainGroupID=' + this.maintainGroupID;
        let param = 'applyJoinReason=' + this.applyJoinReason;
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data["code"] == "000000") {
                // toastr["success"]("申请已成功提交", "提示：");
                swal("申请已成功提交", "", "success")
                this.back();
            } else {
                // toastr["error"](data['message'], '提示：');
                swal("申请失败", data['message'], "error")
            }
        });
    }

    //根据表头查数据 0-查询数据
    getSelData(event: any) {
        //写默认显示的表头
        if (event.lastIndexOf("名称") == 2 || event.lastIndexOf("标签") == 3) {
            event.splice(2, 2)
        }
        // if(event.indexOf("CICode") == -1) {
        //     event.splice()
        // }
        this.selName = event
        // if(this.selName.indexOf("CICode") == -1) {
        //     this.selName.splice(2, 0, "CICode")
        // }
        let tempSelData: any = {}
        for (let i in this.selName) {
            tempSelData[this.selName[i]] = this.selData[this.selName[i]]
        }
        //排序图标 asc ||desc
        let ruleName = []
        let iconObj = this.ruleIcon
        for (let k in this.ruleIcon) {
            ruleName.push(k)
        }
        this.ruleIcon = {}
        for (let name of this.selName) {
            if (ruleName.indexOf(name) == -1) {
                this.ruleIcon[name] = 'asc'
            } else {
                this.ruleIcon[name] = iconObj[name]
            }
        }
        this.selectedData = [];
        for (let i in this.data) {
            let row: any = {};
            for (let j in this.selName) {
                if (this.selName[j] == '标签') {
                    row[this.selName[j]] = this.data[i]['labelList']
                } else {
                    row[this.selName[j]] = this.data[i][this.selName[j]];
                }
            }
            this.selectedData.push(row);
        }
        this.selData = tempSelData;
    }
    //高级搜索
    multiSelect() {
        this.selData = {}
        if (!this.showSel) {
            this.showSel = true
        } else {
            this.showSel = false
        }
    }
    //高级搜索查询 1-查询
    select() {
        this.advancedSearch = JSON.stringify(this.selData)
        this.getInstanceListByGroupID()
    }
    //分页
    curPage: number = 1;
    pageChange(selectPage: any) {
        let ngthis = this;
        let curP = this.curPage
        let anySelect = this.selectedData.filter(v => {
            return v.checked
        })
        if (anySelect.length > 0) {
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
            }, function (isConfirm: any) {
                if (isConfirm) {
                    ngthis.selectedInstanceList = [];
                    ngthis.selmtID = [];
                    if (selectPage == undefined) {
                        ngthis.selectPage = 1
                    } else {
                        ngthis.selectPage = Number(selectPage);
                    }
                    ngthis.getInstanceListByGroupID();
                    ngthis.selectAll = false;
                } else {
                    ngthis.curPage = curP
                    ngthis.selectPage = curP
                    ngthis.pageComponent.currPage = curP;
                }
            })
        } else {
            ngthis.selectedInstanceList = [];
            ngthis.selmtID = [];
            if (selectPage == undefined) {
                ngthis.selectPage = 1
            } else {
                ngthis.selectPage = Number(selectPage);
            }
            ngthis.getInstanceListByGroupID();
            ngthis.selectAll = false;
        }


    }
    //取得所有表头给子组件
    getAllRow() {
        this.allRow = []
        if (this.tabInfo) {
            let url = 'warehouse/getWarehouseInstanceAttributes.do?moduleID=' + this.tabInfo
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.allRow.push({ attributesName: "名称" })
                    this.allRow.push({ attributesName: "标签" })
                    for (let i = 0; i < data['data'].length; i++) {
                        if ("名称" != data['data'][i].attributesName) {
                            this.allRow.push(data['data'][i])
                        }
                    }
                } else {
                    toastr["error"](data['message'], '提示：');
                }
            });
        }

    }

    upload() {
        if (this.uploadDiv) {
            this.uploadDiv = false
        } else {
            this.uploadDiv = true //显示
        }
    }
    //下载模板
    downLoadSimple() {
        let url = 'instance/downloadInstanceTemplate.do?inMaintainGroup=true&moduleID=' + this.tabInfo
        window.open(config.webServer + url);
    }

    //导入 
    importModule(flag: boolean, event: any) {
        this.upFile = flag
        this.fileList = event.target.files
    }
    //取消上传
    disUploadBtn() {
        this.upFile = false
        this.uploadDiv = false
    }
    //定义事件，上传文件     
    uploadfile() {
        let file: File = this.fileList[0];
        let formData = new FormData();
        formData.append('file', file, file.name);
        // 开始上传     
        let url = 'instance/importInstance.do?inMaintainGroup=true&moduleID=' + this.tabInfo + '&maintainGroupID=' + this.maintainGroupID
        this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
            if (data['code'] == '000000') {
                //提醒父组件重新发请求获取数据
                toastr["success"]("上传成功", "提示：");
                this.getInstanceListByGroupID();
                this.upFile = false
                this.uploadDiv = false
            } else {
                toastr["error"](data['message'], "提示：");
            }
        })
    }

    //弹出删除实例确认框
    clickRemoveInstanceButton(index: number) {
        this.addWindowMask();
        if (index != -1) {
            this.showRemoveInstanceDiv = index;
        } else {
            this.showRemoveInstanceDiv = -1;
        }
    }
    cancelRemoveInstances() {
        this.showRemoveInstanceDiv = -10000;
        $('#windowMask').remove();
    }

    //批量删除实例
    removeInstances(index: number) {
        let url = 'maintainGroup/removeInstances.do?maintainGroupID=' + this.maintainGroupID
        let param = '';
        if (index != -1) {
            param = 'instanceIDList=' + this.data[index].InstanceID + '';
            for (let i in this.selmtID) {
                if (this.selmtID[i] == this.selectedData[index].InstanceID) {
                    this.selmtID.splice(Number(i), 1);
                }
            }
        } else {
            let instanceIDs = '';
            for (let i in this.selmtID) {
                if (Number(i) < this.selmtID.length - 1) {
                    instanceIDs += this.selmtID[i] + ',';
                } else {
                    instanceIDs += this.selmtID[i];
                }
            }
            param = 'instanceIDList=' + instanceIDs;
            if (!instanceIDs) {
                toastr["error"]("请先勾选实例再删除", "提示：");
                return;
            }
        }
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.selmtID = [];
                this.selectedInstanceList = [];
                this.selectAll = false
                this.getInstanceListByGroupID();
                this.cancelRemoveInstances();
                this.reMoveInstance.emit(false)
                toastr["success"]("删除实例成功", "提示：");
            } else {
                toastr["error"](data['message'], "提示：");
            }
        })
    }

    //返回
    back() {
        this.data = [];
        this.checkRela = []
        this.goBack.emit(false)

    }

    uploadFlag(flag: any) {
        this.selectPage = 1
        this.getInstanceListByGroupID()
    }

    checked: boolean = false;
    //移交选中的row
    checkRow(instanceID: any, i: number) {
        this.selmtIDs(instanceID, i)
    }

    selectAll: boolean = false;
    checkAllRow(state: any, i: number) {
        if (state) {
            this.selectedData.forEach((v: any) => {
                v.checked = true;
                // this.selmtID.push(v.InstanceID);

            })
            this.data.forEach(v => {
                this.selmtID.push(v.InstanceID);
                this.selectedInstanceList.push({ instanceName: v.名称, instanceID: v.InstanceID })
            })
        } else {
            this.selectedData.forEach(v => {
                v.checked = false;
            })
            this.selmtID = [];
            this.selectedInstanceList = []
        }
    }
    //获取待移交id arr
    selmtIDs(id: string, index: number) {
        let instanceItem: any = {}
        if (this.selmtID != []) {
            for (let i = 0; i < this.selmtID.length; i++) {
                //遍历检查
                if (this.selmtID[i] == id) {
                    this.selmtID.splice(i, 1)
                    this.selectedInstanceList.splice(i, 1)
                    this.selectAll = false
                    return
                } else {
                    continue
                }
            }
            this.selmtID.push(id)
            instanceItem.instanceName = this.data[index].名称
            instanceItem.instanceID = this.data[index].InstanceID
            this.selectedInstanceList.push(instanceItem)
        } else {
            this.selmtID.push(id)
            instanceItem.instanceName = this.data[index].名称
            instanceItem.instanceID = this.data[index].InstanceID
            this.selectedInstanceList.push(instanceItem)
        }
        if(this.selectedInstanceList.length == 10){
            this.selectAll = true
        }else{
            this.selectAll =false
        }
    }
    //点击之前要设置弹框是否弹出
    setModalTarget() {
        if (!this.selmtID || this.selmtID.length == 0) {
            this.isShowModal = false;
        } else {
            this.isShowModal = true;
        }
    }
    // 弹窗
    showMaintainGroup() {
        if (this.isShowModal) {
            $("#resertMaintainGroup").modal('show');
        }
    }
    showApplyJoinGroupModal() {
        $("#applyJoinGroupModal").modal('show');
    }
    //获取其他维护组列表
    getOtherMaintainGroup() {
        // let tempGroupItem = { groupID: '-1', groupName: "仓库", systemList: new Array(0)};
        this.otherMaintainGroupList = [];
        // this.otherMaintainGroupList.push(tempGroupItem);
        // for (let i in this.maintainGroupList) {
        // if (this.maintainGroupID != this.maintainGroupList[i].maintainGroupID) {
        //     tempGroupItem = { groupID: this.maintainGroupList[i].maintainGroupID, groupName: this.maintainGroupList[i].groupName }
        //     this.otherMaintainGroupList.push(tempGroupItem);
        // }
        // }
        this.CmdbService.getDataByFullUrl("maintainGroupMember/getMaintainGroup.do?keyword="+ this.keyword).subscribe(data => {
            for (let i in data.data) {
                if (this.maintainGroupID != data.data[i].maintainGroupID) {
                    // tempGroupItem = { groupID: data.data[i].maintainGroupID, groupName: data.data[i].groupName, systemList: data.data[i].systemList}
                    this.otherMaintainGroupList.push(data.data[i]);

                }
            }
        })
    }
    //点击移交图标
    resertMaintainGroup() {
        // $("#select2-single").select2()
        this.selectedmaintainGroupID = '';
        this.getOtherMaintainGroup();
        if (!this.selmtID || this.selmtID.length == 0) {
            toastr["warning"]('请勾选需要移交的实例', '提示：');
            return
        }
    }
    //确认移交
    saveResertMaintainGroup() {
        // this.selectedmaintainGroupID = $('#select2-single').select2('data')[0].id;
        this.selectedmaintainGroupID = this.selMainID
        if (this.selectedmaintainGroupID) {
            let url = 'maintainGroup/resertMaintainGroup.do?maintainGroupID=' + this.selectedmaintainGroupID + "&appSystemID=" + this.isOpenAppSys;
            let params = 'instanceIDList=' + this.selmtID
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    this.getInstanceListByGroupID();
                    toastr["success"]('移交成功', '提示：');
                    this.selmtID = [];
                    this.selectedInstanceList = [];
                    this.selectAll = false
                } else {
                    toastr["error"](data['message'], "提示：");
                }
                $("#resertMaintainGroup").modal("hide")
            })
        } else {
            toastr["warning"]('请选择实例移交的目标维护组', '提示：');
        }
    }
    //从已选实例列表移除一个实例
    unSelectInstance(instanceID: string) {
        // alert(instanceID)
        for (let i in this.data) {
            if (instanceID == this.data[i].InstanceID) {
                $(".checkboxes")[i].click();
            }
        }
    }

    //选择所属的维护圈子
    chooseGroup(id: string) {
        let url = 'warehouse/setMaintainGroup.do?maintainGroupID=' + id
        let params = 'instanceID=' + this.selmtID
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                toastr["success"]('认领成功', '提示：');
                //提醒父组件重新发请求获取数据
                this.mainMDiv = false
                this.selmtID = []
            } else {
                toastr["error"](data['message'], "提示：");
            }
        })
    }

    n: number
    isTopoViewInstance: boolean = false;
    //展示实例拓扑关系
    showInstanceTopo(index: number) {
        $('#moduleInstanceTopology').modal('show');
        this.isTopoViewInstance = true;
        this.selectedInstanceName = this.data[index].名称;
        this.loadingList = 0;
        let ngthis = this
        let moduleID = this.data[index].ModuleID;
        let instanceID = this.data[index].ModuleInstanceID;
        let url = "instance/queryInstance.do?moduleID=" + moduleID + "&instanceID=" + instanceID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                var imagePath = data.data.resultSet[0].imagePath

                var topoJson = { "id": moduleID + "_" + instanceID, "level": 0, "parent": '', "image": imagePath, "state": "0", "element": "node", "name": data.data.resultSet[0].name2 }
                this.topoGraphSelected = { "consumeGraphID": "moduleRelationshipDiv", "type": "viewModule", "topologyJson": topoJson, "moduleOrInstance": "module" }                // this.CmdbService.getDataByFullUrl(url).subscribe()
                $.ajax({
                    type: 'POST',
                    xhrFields: { withCredentials: true },
                    url: config.webServer + 'consumeGraph/getCurInstanceRelation.do',
                    data: { "moduleID": moduleID, "instanceID": instanceID, "num": 1, "derection": "all" },
                    success: function (data: any) {
                        if (data.code == "000000") {
                            for (var i = 0; i < data.data.length; i++) {
                                if (data.data[i].id == null || data.data[i].name == null) {
                                    if (data.data[i].node == "link") {
                                        if (data.data[i].to == null) {
                                            data.data = []
                                        }
                                    }
                                    data.data = []
                                }
                            }
                            let returnJson = data.data;
                            returnJson.unshift(topoJson)
                            ngthis.topoGraphSelected = { "consumeGraphID": "moduleRelationshipDiv", "type": "viewModule", "topologyJson": returnJson, "moduleOrInstance": "module" };
                        }
                    },
                    complete: function () {
                        ngthis.loadingList = 1
                    },
                    dataType: 'json'
                })
            }
        })

    }

    //新增、编辑、查看实例
    editInstance(type: any, index: any) {
        if ($('#NewOrEditMaintainInstance').parent().parent().attr('id')) {
            var length = $('#NewOrEditMaintainInstance').parent().parent().attr('id').toString().length;
            layer.close($('#NewOrEditMaintainInstance').parent().parent().attr('id').toString().substring(11, length));
            $('#NewOrEditMaintainInstance').css({ display: 'none' });
        }
        let that = this;
        if (type == 1 || type == 2) {
            if (type == 2 && that.ids.indexOf(that.data[index].ModuleInstanceID) != -1) {
                return;
            }
            if (type == 2) {
                that.wait = layer.open({
                    type: 3,
                    time: 5000,
                    zIndex: layer.zIndex,
                    success: function (layero: any) {
                        layer.setTop(layero);
                    },
                });
            }

            console.log("Isadmin: " + that.isAdmin, that.isGroupMember);
            if (index != -1) {
                console.log('swrswrswr',that.data[index]);
                that.selectedInstanceID = that.data[index].ModuleInstanceID;
                let temp = {
                    modalId: that.data[index].ModuleInstanceID,
                    name: that.data[index].ModuleName,
                    isTopoViewInstance: false,
                    isEdit: true,
                    maintainGroupID: that.maintainGroupID,
                    tabInfo: that.data[index].ModuleID,
                    type: type,
                }
                that.showLayer(temp);
            } else {
                that.selectedInstanceID = -1;
                layer.closeAll();
                //新增
                // that.NewOrEditModalInstance.dialog("option", "title", '新增').dialog("open");
                layer.open({
                    type: 1,
                    title: '新增',
                    content: $('#NewOrEditMaintainInstance'),
                    area: ['1150px', '650px'],
                    shade: 0,
                    maxmin: true,
                    moveOut: true,
                    offset: 'auto',
                    cancel: function (index: any) {
                        $('#NewOrEditMaintainInstance .cancel-btn').click();
                        return false;
                    }
                });
            }
            that.isEdit = true;
        } else {
            if (that.ids.indexOf(index.private_id) != -1) {
                return;
            }
            that.wait = layer.open({
                type: 3,
                time: 5000,
                zIndex: layer.zIndex,
                success: function (layero: any) {
                    layer.setTop(layero);
                },
            });
            let temp = {
                modalId: index.private_id,
                name: index['名称'],
                isTopoViewInstance: false,
                isEdit: false,
                maintainGroupID: that.maintainGroupID,
                tabInfo: index.private_ralationshipModuleID,
                type: type,
            }
            that.showLayer(temp);
        }

    }

    //显示
    showDetails(index: number, type: number) {
        this.editInstance(1, index);
        this.isEdit = false;
    }
    showLayer(modal: any) {
        var that = this;
        var mlength = that.modalList.length;
        that.ids.push(modal.modalId);
        var tempmodal = modal;
        that.modalList.push(tempmodal);
        console.log(that.modalList);
        setTimeout(() => {
            layer.open({
                type: 1,
                title: modal.name,
                content: $(`#${modal.modalId}`),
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
                    if (modal.type == 3) {
                        layer.close(index);
                    } else {
                        $(`#${modal.modalId} .cancel-btn`).click();
                    }

                    return false;
                },
                end: function () {
                    //右上角关闭回调
                    that.modalList.splice(mlength, 1);
                    that.ids.splice(that.ids.indexOf(modal.modalId), 1);
                },
            });
        }, 500);

    }
    closeEditModal(event: any, modal?: any) {
        // this.topoShow = false;
        this.isTopoViewInstance = false;
        this.selectedInstanceID = -10000;
        if ($(".node-detail-info").length !== 0) {
            $(".node-detail-info").remove()
        }
        if (!modal) {
            var length = $('#NewOrEditMaintainInstance').parent().parent().attr('id').toString().length;
            layer.close($('#NewOrEditMaintainInstance').parent().parent().attr('id').toString().substring(11, length));
            $('#NewOrEditMaintainInstance').css({ display: 'none' });
        } else {
            var length = $(`#${modal.modalId}`).parent().parent().attr('id').toString().length;
            layer.close($(`#${modal.modalId}`).parent().parent().attr('id').toString().substring(11, length));
            $(`#${modal.modalId}`).css({ display: 'none' });
        }
        this.getInstanceListByGroupID();
    }

    closeTopoView() {
        this.isTopoViewInstance = false;
        if ($(".node-detail-info").length !== 0) {
            $(".node-detail-info").remove()
        }
    }

    //接收到的拓扑实例的模型id和实例id的拼接形式  (moduleID_instanceID)
    getSelectedInstanceID: string;
    getInstanceID(event: any) {
        // $("#moduleInstanceTopology").modal("hide");
        this.getSelectedInstanceID = event;
        //获取模型id
        this.tabInfo = this.getSelectedInstanceID.split("_")[0];
        //获取实例id
        this.selectedInstanceID = +this.getSelectedInstanceID.split("_")[1];
        this.isEdit = false;
        // setTimeout(function () { $("#NewOrEditModalInstance").modal("show"); }, 0);
        // this.NewOrEditModalInstance.dialog("open");
        layer.open({
            type: 1,
            title: '',
            content: $('#NewOrEditMaintainInstance'),
            area: ['1150px', '650px'],
            shade: 0,
            maxmin: true,
            moveOut: true,
            offset: 'auto',
            cancel: function (index: any) {
                $('#NewOrEditMaintainInstance').css({ display: 'none' });
            }
        });
    }

    tableTitle() {
        if ($(".multiselect-container").length !== 0) {
            $(".multiselect-container").show()
        }
    }

    exportInstance() {
        if (this.exlName !== "") {
            var _this = this
            _this.checkRela.forEach((item:any) => item.checked = false);
            _this.allRelaChecked = false
            _this.RelaIndeterminate = false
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
                    _this.exportLoading = 1
                    _this.resposeExportInstance("all")
                },
                btn2: function () {
                    layer.closeAll();
                    _this.exportLoading = 1
                    _this.resposeExportInstance("sec")
                },
                btn3: function () {
                    layer.closeAll();
                    _this.resposeExportInstance("select")
                },
                end: function () {
                    $('#checkcheck').css({ display: 'none' })
                },
                zIndex: layer.zIndex,
                success: function (layero: any) {
                    layer.setTop(layero);
                }
            });
        } else {
            toastr["warning"]("当前模型无实例");
        }
    }

    resposeExportInstance(allOrCurrent: string) {
        let selmtID = []
        if(allOrCurrent == 'select'){
            let arr: Array<any> = []
            for (let datas of this.selectedData) {
                if (datas.checked) {
                    arr.push(datas.ModuleInstanceID)
                }
            }
            selmtID = arr
            if(selmtID.length == 0){
                toastr["warning"]('未选择实例','导出实例');
                return
             }
        }
        var _this = this
        _this.exportLoading = 1
        var url = config.webServer + "instance/exportInstance.do";
        var checkedrela = []
        for(let ch of _this.checkRela){
            if(ch.checked){
                checkedrela.push(ch.ralationshipID)
            }
        }
        var data = "&maintainGroupID=" + this.maintainGroupID + "&moduleID=" + this.tabInfo + "&orderBy=" + this.cursel + "&order=" + this.order + "&advancedSearch=" + this.advancedSearch+ "&relationshipIDs=" + checkedrela;
        if (allOrCurrent !== "all") {
            data += "&pageNum=" + this.selectPage + "&pageSize=" + this.pageLength;
        } else {
            data += "&pageNum=1&pageSize=999999";
        }
        if(allOrCurrent == "select"){
            data += "&instanceIDs="+ JSON.stringify(selmtID);
        }
        if (this.relationshipModule == "999999") {
            data += "&keyword=" + this.keywords;
        } else {
            data += "&relaKeyword=" + this.keywords + '&ralationshipID=' + this.ralationshipID;
        }
        if (checkedrela.length > 0) {
            data = data + "&needRelationship=true"
        } else {
            data = data + "&needRelationship=";
        }
        var xhr = new XMLHttpRequest();
        xhr.open('post', url, true);

        xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        xhr.responseType = "blob"; // 返回类型blob
        xhr.withCredentials = true;
        xhr.send(data)


        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                // var blob = xhr.response;
                // var reader = new FileReader();
                // reader.readAsDataURL(blob);
                // reader.onload = function (e) {
                    _this.exportLoading = 0;
                    if (allOrCurrent == "all") {
                        toastr["success"]('成功导出全部实例','导出实例');
                    } else {  
                        toastr["success"]('成功导出当页实例','导出实例');
                    }
                //     var a = document.createElement('a');
                //     a.download = _this.exlName + '实例.xls';
                //     a.href = e.target['result'];
                //     document.getElementsByTagName("body")[0].appendChild(a);
                //     a.click();
                // }
                var blob = xhr.response;
                var fileName = _this.exlName + '实例.xls';
                if (window.navigator.msSaveOrOpenBlob) {			// IE浏览器下
                    navigator.msSaveBlob(blob, fileName);
                } else {
                    var link = document.createElement("a");
                    link.href = window.URL.createObjectURL(blob);
                    link.download = fileName;
                    link.click();
                    window.URL.revokeObjectURL(link.href);
                }
            }
        };

    }

    selMainID: string = ''
    isOpenAppSys: boolean = false
    appSystemID: number
    //选择所属的维护圈子
    chooseGroupItem(id: string) {
        this.selMainID = id;
        this.isOpenAppSys = !this.isOpenAppSys;
    }

    chooseMaintain(id: number, maintainID: string) {
        // alert(id)
        this.appSystemID = id
        this.selMainID = maintainID
    }
    //返回拓扑图时拓扑图的内容不变
    backTopo(event: any, modal?: any) {
        console.log('back', modal);
        // $("#NewOrEditModalInstance").modal("hide");
        if (modal.type == 1) {
            var length = $('#NewOrEditMaintainInstance').parent().parent().attr('id').toString().length;
            layer.close($('#NewOrEditMaintainInstance').parent().parent().attr('id').toString().substring(11, length));
            $('#NewOrEditMaintainInstance').css({ display: 'none' });
        } else {
            var length = $(`#${modal.modalId}`).parent().parent().attr('id').toString().length;
            layer.close($(`#${modal.modalId}`).parent().parent().attr('id').toString().substring(11, length));
            $(`#${modal.modalId}`).css({ display: 'none' });
        }


        // setTimeout(function () { $("#moduleInstanceTopology").modal("show"); }, 10)

    }

    // asc desc排序
    filterTh(name: string) {
        this.cursel = name
        for (let icon in this.ruleIcon) {
            if (icon != name) {
                this.ruleIcon[icon] = 'asc'
            }
        }
        this.ruleIcon[name] == 'asc' ? this.ruleIcon[name] = 'desc' : this.ruleIcon[name] = 'asc'
        this.order = this.ruleIcon[name]
        this.selectPage = 1
        this.getInstanceListByGroupID()
    }

    //控制排序图标显示
    showFilterIcon(sel: string) {
        this.curover = sel
    }

    //检查是否点选排序
    checkSel(sel: string) {
        if (sel == this.cursel) {
            this.curover = sel
        } else {
            this.curover = this.cursel
        }
    }

    relationshipModuleList: any = [];
    relationshipModule: string = "999999"
    getModuleRalationshipList() {
        if (this.tabInfo) {
            let url = "ralationship/getModuleRalationshipList.do?selectedModuleID=" + this.tabInfo
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.checkRela = []
                    this.allRelaChecked = false
                    this.RelaIndeterminate = false
                    this.relationshipModuleList = data.data
                    for(let temp of data.data){
                        this.checkRela.push({ralationshipModule:temp.ralationshipModule, ralationshipID:temp.ralationshipID, checked: false})
                        if(temp.ralationshipModule == "IP"){
                            this.relationshipModule = temp.ralationshipID
                            this.ralationshipID = temp.ralationshipID
                        }
                    }

                }
            })
        }
        console.log(this.checkRela)
    }
    relationshipName() {
        this.ralationshipID = this.relationshipModule
    }
    sechIn(event: any) {
        if (event.keyCode == '8' && this.keywords == '') {
            this.getInstanceListByGroupID()
        }
    }
    sinSelect() {
        if (this.keywords != '') {
            this.selectPage = 1
        }
        this.getInstanceListByGroupID()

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
}