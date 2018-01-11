import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
declare var $: any;
declare var toastr: any;
declare var config: any;
declare var ComponentsSelect2: any;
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
    selData: object = {}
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
    //鼠标当前位置在表格的行数
    showLableButtonIndex: number
    //当前实例已有的标签列表
    currentLable: Array<any> = []
    //自定义标签列表
    customLabelList: Array<any> = []
    //暂存自定义标签列表
    tempcustomLabelList: Array<any> = []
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
    // //上传完后发送标记给父刷新table
    // @Output()
    // uploadFlag: EventEmitter<any> = new EventEmitter<any>()
    
    //所属维护组为多个时
    mainMGroup: Array<any> = []
    //显示隐藏的div
    mainMDiv: boolean = false

    //表格显示数据
    selectedData: Array<any> = [];

    //判断用户是否属于当前维护组
    @Input()
    isGroupMember: boolean;
    //申请加入维护组理由或自我介绍信息
    applyJoinReason: string;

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
    advancedSearch: string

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



    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {

    }
    ngOnChanges(changes: SimpleChanges) {
        if ((changes['tabInfo'] != null) && (changes['tabInfo'].currentValue != changes['tabInfo'].previousValue)) {
            this.keywords = ''
            this.showSel = false
            this.selData = {}
            this.mainMDiv = false
            $(".resertMaintainGroup").attr("data-target","");
            this.getInstanceListByGroupID();
        }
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

    //查询当前维护组对应模型下的所有实例数据
    getInstanceListByGroupID() {
        if (this.tabInfo && this.tabInfo != '') {
            this.getAllRow();
            let url = '';
            let params = 'keyword=' + this.keywords + '&advancedSearch=' + this.advancedSearch;
            if( this.selected == 0) {
                url = 'maintainGroup/getInstanceListByGroupID.do?moduleID=' + this.tabInfo + '&maintainGroupID=' + this.maintainGroupID + '&pageNum=' + Number(this.selectPage);
            } else if ( this.selected == 1) {
                url = 'maintainGroup/getInstanceListByGroupMember.do?moduleID=' + this.tabInfo + '&pageNum=' + Number(this.selectPage);
            }
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                // data = {
                //         "code": "000000",
                //         "data": {
                //             "pageCount": 1,
                //             "resultCount": 2,
                //             "pageSize": 10,
                //             "pageNum": 1,
                //             "resultSet": [{
                //                 "ii": "grrrrr",
                //                 "实打实大苏打的": "9797",
                //                 "InstanceID": 64,
                //                 "ModuleName": "机房",
                //                 "反对": "事实是",
                //                 "名称": "kk",
                //                 "配置类型": "机房",
                //                 "jjj": "cc",
                //                 "更新时间": "2017-12-16 14:08:22",
                //                 "linm": "linmmm",
                //                 "rownum": 1,
                //                 "ModuleID": 79,
                //                 "wqwqww": 9797.00,
                //                 "ModuleInstanceID": 1,
                //                 "饿嗡嗡嗡嗡嗡": "9897",
                //                 "labelList": [{"labelName":"集中交易系统","labelID":1,"labelKind":"系统标签"},{"labelName":"KCBP","labelID":2,"labelKind":"应用标签"},{"labelName":"张三","labelID":3,"labelKind":"自定义标签"}],
                //                 "的事实说的是对的时代的": "897",
                //                 "所属维护组": "集中交易系统维护组",
                //                 "聚会家": 57,
                //                 "强强强强强强强": "98797"
                //             },
                //             {
                //                 "ii": "a",
                //                 "实打实大苏打的": null,
                //                 "InstanceID": 86,
                //                 "ModuleName": "机房",
                //                 "反对": null,
                //                 "名称": "D2F",
                //                 "配置类型": "机房",
                //                 "jjj": "cc",
                //                 "更新时间": "2017-12-28 15:36:25",
                //                 "linm": "linmmm",
                //                 "rownum": 2,
                //                 "ModuleID": 79,
                //                 "wqwqww": null,
                //                 "ModuleInstanceID": 3,
                //                 "饿嗡嗡嗡嗡嗡": null,
                //                 "labelList": [{"labelName":"集中交易系统","labelID":1,"labelKind":"系统标签"},{"labelName":"KCBP","labelID":2,"labelKind":"应用标签"},{"labelName":"李四","labelID":3,"labelKind":"自定义标签"}],
                //                 "的事实说的是对的时代的": null,
                //                 "所属维护组": "集中交易系统维护组",
                //                 "聚会家": null,
                //                 "强强强强强强强": null
                //             }]
                //         },
                //         "message": ""
                //     }
                if (data["code"] == "000000") {
                    this.keywords = ''
                    this.selectedData = []
                    this.totalPage = data['data'].pageCount
                    this.selectPage = data['data'].pageNum
                    this.data = data['data']['resultSet']
                    if(this.data.length>0){
                        for(let i in this.data){
                            let row: any = {};
                            for(let j in this.selName){
                                if(this.selName[j] == '标签'){
                                    row[this.selName[j]] = this.data[i]['labelList']
                                }else{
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
        if(!label){ label = []};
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
        $('#windowMask').on('click',function(){
            $('#windowMask').remove();
            ngthis.showChangeLabelDiv = -1;
            ngthis.showRemoveInstanceDiv = -10000;
        })
    }
    //点击×图标
    disSelectLabel(index: number) {
        this.currentLable.splice(index,1);
        this.getCoustomLableList();
        this.clearList();
    }
    //点击Backspace前Label输入框值
    resertLastValue() {
        this.newLabelNameLast = this.newLabelName;
    }
    //在输入框点击Backspace时判断
    removeLastLabel() {
        if(!this.newLabelName && !this.newLabelNameLast){
            if(this.currentLable[this.currentLable.length-1].labelKind == '系统标签' || this.currentLable[this.currentLable.length-1].labelKind == '应用标签' ){
                toastr["warning"]("系统标签和应用标签无法删除！","维护组管理");
            }else{
                this.currentLable.splice(this.currentLable.length-1,1);
            }
        }
        this.getLabelListByInput(null);
    }
    resertSelectedIndex(index: number) {
        this.selectedIndex = index;
    }
    //根据input框输入值获取自定义标签列表中的匹配项
    getLabelListByInput(event: any) {
        if(document.getElementById("subCustomLabelListDiv") && event && event.code){
            if(event.code == 'ArrowUp' && this.selectedIndex > 0){
                this.selectedIndex -= 1;
                document.getElementById("subCustomLabelListDiv").scrollTop -= 25;
            }else if(event.code == 'ArrowDown' && this.selectedIndex < this.subCustomLabelList.length - 1){
                this.selectedIndex += 1;
                document.getElementById("subCustomLabelListDiv").scrollTop += 25;
            }else if(event.code != 'Enter'){
                this.selectedIndex = 0;
                document.getElementById("subCustomLabelListDiv").scrollTop = 0;
            }   
        }
        this.subCustomLabelList = [];
        this.customLabelList = [...this.tempcustomLabelList];
        if(this.newLabelName){
            if(this.newLabelName.indexOf(",") >= 0){
                this.newLabelName = "";
                toastr["warning"]("实例标签名禁止使用逗号", "维护组管理");
                return;
            }
            for(let i in this.customLabelList){ 
                if(this.customLabelList[i].labelName.indexOf(this.newLabelName)>=0){
                    for(let j in this.currentLable){
                        if(this.currentLable[j].labelName == this.customLabelList[i].labelName){
                            this.customLabelList.splice(Number(i),1,"");
                        }
                    }
                }else{
                    this.customLabelList.splice(Number(i),1,"");
                }
            }
        }else{
            for(let i in this.customLabelList){
                for(let j in this.currentLable){
                    if(this.currentLable[j].labelName == this.customLabelList[i].labelName){
                        this.customLabelList.splice(Number(i),1,"");
                    }
                }
            }
        }
        for(let i in this.customLabelList){
            if(this.customLabelList[i]){
                this.subCustomLabelList.push(this.customLabelList[i].labelName);
            }
        }
    }
    //鼠标点击输入框切换显示状态
    subCustomLabelDisplay() {
        if(this.subCustomLabelList.length>0){
            this.subCustomLabelList = [];
        }else{
            this.getLabelListByInput(null);
        }
    }
    clearList() {
        this.subCustomLabelList = [];
    }
    getCoustomLableList() {
        let url =  'authorityLabel/getLabelByLabelGroupID.do'
        let param = 'labelKind=自定义标签';
        this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
            if (data['code'] == '000000') {
                this.customLabelList = data['data']
                this.tempcustomLabelList = [...this.customLabelList]
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }
    //回车新增自定义标签
    addCoustomLable() {
        this.isAddLabel = true;
        for(let i in this.subCustomLabelList){
            if(this.newLabelName == this.subCustomLabelList[i]){
                this.selectedIndex = Number(i);
                this.isAddLabel = false;
            }
            if(!this.newLabelName){
                this.isAddLabel = false;
            }
        }
        if(!this.isAddLabel){
            this.currentLable.push({"labelName":this.subCustomLabelList[this.selectedIndex],"labelID":"","labelKind":"自定义标签"});
            this.newLabelName = "";
            this.getLabelListByInput(null);
        }else if(this.newLabelName){
            let url = 'authorityLabel/addLabel.do?'
            let newLableInfo  = {"description": "",
                    "labelKind": "自定义标签",
                    "labelName": this.newLabelName,
                    "rule": ""}
            let param = 'labelInfo=' + JSON.stringify(newLableInfo)
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data.code == '000000') {
                    this.subCustomLabelList.push(this.newLabelName);
                    this.currentLable.push({"labelName":this.newLabelName,"labelID":"","labelKind":"自定义标签"});
                    this.tempcustomLabelList.push({"labelName":this.newLabelName,"labelID":"","labelKind":"自定义标签"});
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
        for(let i in this.customLabelList){
            if(this.customLabelList[i].labelName == label){
                this.currentLable.push(this.customLabelList[i])
            }
        }
        this.subCustomLabelDisplay();
    }
    //保存实例标签
    saveInstanceLabel(instanceID: number) {
        let url = 'warehouse/changeWarehouseInstanceLable.do?instanceID='+ instanceID
        let labelNames = '';
        for(let i in this.currentLable){
            if(Number(i)<this.currentLable.length-1){
                labelNames += this.currentLable[i].labelName + ',';
            }else{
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
    }

    //申请加入维护组
    applyJoinGroup() {
        let url = 'maintainGroup/applyJoinGroup.do?maintainGroupID=' + this.maintainGroupID;
        let param = 'applyJoinReason=' + this.applyJoinReason;
        this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
            if (data["code"] == "000000") {
                toastr["success"]("申请已成功提交", "提示：");
            } else {
                toastr["error"](data['message'], '提示：');
            }
        });
    }

    //根据表头查数据 0-查询数据
    getSelData(event: any) {
        //写默认显示的表头
        this.selName = event
        let tempSelData: any = {}
        for(let i in this.selName){
            tempSelData[this.selName[i]] = this.selData[this.selName[i]]
        }
        this.selData = tempSelData;
    }
    //高级搜索
    multiSelect() {
        this.selData = {}
        if (!this.showSel) {
            this.showSel = true 
        }else {
            this.showSel = false
        }
    }
    //高级搜索查询 1-查询
    select() {
        this.advancedSearch = JSON.stringify(this.selData)
        this.getInstanceListByGroupID()
    }
    //分页
    pageChange(selectPage: any) {
        if (selectPage == undefined) {
            this.selectPage = 1
        } else {
            this.selectPage = Number(selectPage);
        }
    }
    //取得所有表头给子组件
    getAllRow() {
        let url = 'warehouse/getWarehouseInstanceAttributes.do?moduleID=' + this.tabInfo
        this.allRow = [{ attributesName: "名称" }, { attributesName: "标签" }, { attributesName: "配置类型" }, { attributesName: "所属维护组" }, { attributesName: "更新时间" }]
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                for (let i = 0; i < data['data'].length; i++) {
                    if("名称" != data['data'][i].attributesName){
                        this.allRow.push(data['data'][i])
                    } 
                }
            } else {
                toastr["error"](data['message'], '提示：');
            }
        });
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
        let url = 'instance/downloadInstanceTemplate.do?moduleID=' + this.tabInfo
        this.CmdbService.getFileByFullUrl(url)
            .subscribe(Response => {
                if (Response['code'] == undefined) {
                    var blob = new Blob([Response], { type: "application/vnd.ms-excel;charset=utf-8" });
                    var objectUrl = URL.createObjectURL(blob);
                    window.open(objectUrl)
                } else {
                    toastr["error"](Response['message'], "下载模板提示：");
                }
            })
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
        let url = 'instance/importInstance.do?moduleID=' + this.tabInfo + 'groupMaintainID=' + this.maintainGroupID
        this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
            if (data['code'] == '000000') {
                //提醒父组件重新发请求获取数据
                toastr["success"]("上传成功", "提示：");
                this.upFile = false
                this.uploadDiv = false
            } else {
                toastr["error"](data['message'], "提示：");
            }
        })
        this.getInstanceListByGroupID();
    }

    //弹出删除实力确认框
    clickRemoveInstanceButton(index: number) {
        this.addWindowMask();
        if(index != -1){
            this.showRemoveInstanceDiv = index;
        }else{
            this.showRemoveInstanceDiv = -1;
        }
    }
    cancelRemoveInstances() {
        this.showRemoveInstanceDiv = -10000;
        $('#windowMask').remove();
    }

    //批量删除实例
    removeInstances(index: number) {
        let url = 'maintainGroup/removeInstances.do?maintainGroupID='+this.maintainGroupID
        let param = '';
        if(index != -1){
            param = 'instanceIDList=' + this.data[index].InstanceID+'';
            for(let i in this.selmtID){
                if(this.selmtID[i] == this.selectedData[index].InstanceID){
                    this.selmtID.splice(Number(i),1);
                }
            }
        }else{
            let instanceIDs = '';
            for(let i in this.selmtID){
                if(Number(i) < this.selmtID.length-1){
                    instanceIDs += this.selmtID[i] + ',';
                }else {
                    instanceIDs += this.selmtID[i];
                }
            }
            param = 'instanceIDList=' + instanceIDs;
            if(!instanceIDs){
                toastr["error"]("请先勾选实例再删除", "提示：");
                return;
            }
        }
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.selmtID = [];
                this.selectedInstanceList = [];
                this.getInstanceListByGroupID();
                this.cancelRemoveInstances();
                toastr["success"]("删除实例成功", "提示：");
            } else {
                toastr["error"](data['message'], "提示：");
            }
        })
    }

    //新增实例
    addInstanceWithinGroup() {
        
    }

    //返回
    back() {
        this.data = [];
        this.goBack.emit(false)
    }

    //子发送来的双击row的id
    showDetail(row: any) {
        this.selRowID = row.ModuleInstanceID
        this.selRowName = row.ModuleName
        this.attrOrRela = 0
        this.getAttrData()
        this.getAttrGroup()
        this.findInsById()
        this.getInsRela()
        this.getTimeLineData()
        $('#rowDetail').modal('show')
    }

    //获取模型下数据
    getAttrData() {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfo
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.attrData = data['data'];
            } else {
                toastr["error"](data['message'], '提示：');
            }
        });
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
        let url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfo + '&instanceID=' + this.selRowID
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
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfo + '&instanceID=' + this.selRowID + '&pageSize=99999&pageNum=1'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.insAttrData = data['data']['resultSet'][0]
            } else {
                toastr["error"](data['message'], '提示：');
            }
        })
    }

    uploadFlag(flag: any) {
        this.selectPage = 1
        this.getInstanceListByGroupID()
    }

    //获取时间轴数据
    getTimeLineData() {
        let url = 'warehouse/getRecord.do?moduleID=' + this.tabInfo + '&instanceID=' + this.selRowID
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
        this.selRowID = data.ID
        this.selRowName = data['名称']
        this.selModuleID = data.moduleID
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
    }

    //返回记住顺序
    backIns() {
        if (this.ind < 0) {
            return
        }
        //判断顺序变量长度

        if (this.ind == 0) {
            this.getAllRelaGroup(this.tabInfo)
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

    //移交选中的row
    checkRow(instanceID: any, i: number) {
        this.selmtIDs(instanceID, i)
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
    }
    //点击之前要设置弹框是否弹出
    setModalTarget() {
        if (!this.selmtID || this.selmtID.length == 0) {
            $(".resertMaintainGroup").attr("data-target","");
        }else {
            $(".resertMaintainGroup").attr("data-target","#resertMaintainGroup");
        }
    }
    //获取其他维护组列表
    getOtherMaintainGroup() {
        let tempGroupItem = {groupID:'0',groupName:"仓库"};
        this.otherMaintainGroupList = [];
        this.otherMaintainGroupList.push(tempGroupItem);
        for(let i in this.maintainGroupList){
            if(this.maintainGroupID != this.maintainGroupList[i].maintainGroupID){
                tempGroupItem = {groupID: this.maintainGroupList[i].maintainGroupID, groupName: this.maintainGroupList[i].groupName}
                this.otherMaintainGroupList.push(tempGroupItem);
            }
        }
    }
    //点击移交图标
    resertMaintainGroup() {
        ComponentsSelect2.init();
        this.selectedmaintainGroupID = '';
        this.getOtherMaintainGroup();
        if (!this.selmtID || this.selmtID.length == 0) {
            toastr["warning"]('请勾选需要移交的实例', '提示：');
            return
        }
    }
    //确认移交
    saveResertMaintainGroup() {
        this.selectedmaintainGroupID = $("#select2-single").select2("data")[0].id;
        if(this.selectedmaintainGroupID){
            let url = 'maintainGroup/resertMaintainGroup.do?maintainGroupID=' + this.selectedmaintainGroupID
            let params = 'instanceIDList=' + this.selmtID
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    this.getInstanceListByGroupID();
                    toastr["success"]('移交成功', '提示：');
                    this.selmtID = [];
                    this.selectedInstanceList = [];
                } else {
                    toastr["error"](data['message'], "提示：");
                }
            })
        }else {
            toastr["warning"]('请选择实例移交的目标维护组', '提示：');
        }
    }
    //从已选实例列表移除一个实例
    unSelectInstance(instanceID: string) {
        for(let i in this.data){
            if(instanceID == this.data[i].InstanceID){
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



}