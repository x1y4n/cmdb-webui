import { Component, ViewChild, OnInit, OnDestroy, OnChanges, Input } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
declare var swal: any
declare var $: any;
declare var toastr: any
declare var config: any
declare var layer: any;
@Component({
    selector: 'cmdb-store',
    templateUrl: './../view/cmdb-store.component.html',
    styleUrls: ['./style.css'],
    // animations: [
    //     trigger('signal', [
    //       state('go', style({
    //         'background-color': 'green'
    //       }))
    //     ])
    //   ]
})
export class CmdbStoreComponent implements OnInit, OnChanges {
    constructor(private CmdbService: CmdbService, private router: Router) { }

    @Input() types: boolean = false
    //导航内容
    tabs: Array<any>
    //导航keyword
    keyword: string = ''
    //导出是否选择关系
    haveRela: boolean = false

    //选中第一层分组id
    selectParID: string = ''
    //选中第二层分组id
    selectCateID: string = ''
    //选中第三层id
    selectModelID: string = ''

    isShow: boolean = true

    //收缩nav flag 第一层1 第二层2 1展开 0关闭
    ulShowF1: number = 0
    ulShowF2: number = 0
    //分组名称
    categoryName: string;
    categoryID: string;


    // 弹窗列表
    modalList: any[] = [];
    //获取第一个moduleID
    firstMID: string = ''

    //传选中模型id给子
    tabInfos: string = ''
    // 当前模型名称
    curModuleName: string = ''

    //表格数据
    data: Array<any> = []
    //选中row name
    selRowName: string = ''
    //选中row
    selRow: any = {}
    //是否显示选择维护组
    mainMDiv: boolean = false
    //所选择的维护圈
    selMainID: string = ''
    //所属维护圈
    mainMGroup: Array<any> = []

    //所有表头字段
    allRow: Array<any> = []


    //认领flag
    maintian: string = '-1'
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
    //CI属性名称和值
    insAttrData: Array<any> = []

    //CI关系
    InsRela: Array<any> = []

    //时间轴数据
    timelineData: Array<any> = []

    timelineDatas: Array<any> = []

    //所有关系分组
    allRelaGroup: Array<any> = []
    ind: number = 0
    //新建模型CItab页
    newModInsFlag: number = 1


    //页面宽度变化传给子
    width: number

    //分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1
    totalNumber: number = 1

    //保存结果
    saveAllResult: Array<any> = []
    //CI顺序名字
    saveName: Array<any> = []

    isUseable: boolean;

    loadingList: number = 0;

    // 是否有选中
    anySelect: boolean = false;

    ralationshipID: number = 999999

    showDetailInSourceManager: any;

    insUseable: boolean = false;

    exportLoading: number = 0;

    title: string = '模型'

    @ViewChild('pages') pageComponent: any

    ngOnInit() {
        this.getTree()
        this.selectPage = 1
        this.getData()
        let that = this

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


        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.width = (document.documentElement.clientWidth - 225) * 0.15
            });

        setTimeout(function () {
            that.showDetailInSourceManager = that.CmdbService.initDialog($("#showDetailInSourceManager"), that)
        }, 300)

    }
    relationshipModuleList: any = []; // 选中模型的所有关系
    checkRela:any = [];
    // 导出时关系多选

    allRelaChecked = false;
    RelaIndeterminate = false;
    getModuleRalationshipList() {
        this.allRelaChecked = false
        this.RelaIndeterminate = false
        this.checkRela = []
        if (this.tabInfos) {
            let url = "ralationship/getModuleRalationshipList.do?selectedModuleID=" + this.tabInfos
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.relationshipModuleList = data.data
                    for(let temp of data.data){
                        this.checkRela.push({ralationshipModule:temp.ralationshipModule, ralationshipID:temp.ralationshipID, checked: false})
                    }
                }
            })
        }
    }
    //分页
    pageChange(selectPage: any) {
        let curP = this.selectPage
        let curThis = this
        if (curThis.anySelect) {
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
                        if (selectPage == undefined) {
                            curThis.selectPage = 1
                        } else {
                            curThis.selectPage = Number(selectPage);
                        }
                        curThis.loadingList = 0;
                        curThis.anySelect = false
                        curThis.getData()
                    } else {
                        setTimeout(() => {
                                                    curThis.curPage = curP
                        curThis.selectPage = curP
                        curThis.pageComponent.currPage = curP
                        }, 1);

                    }
                });
        } else {
            if (selectPage == undefined) {
                curThis.selectPage = 1
            } else {
                curThis.selectPage = Number(selectPage);
            }
            curThis.loadingList = 0;
            curThis.anySelect = false
            curThis.getData()
        }
    }


    getStyle(name: string) {
        if (name === '名称' || name === '机柜编号') {
            return {
                'max-width': 'fit-content'
            }
        } else {
            return {
                'max-width': '110px'
            }
        }
    }
    //取得表格数据 params:moduleID maintain  keyword advancedSearch
    getData() {
        if (this.selectPage == undefined) {
            this.selectPage = 1
        }
        if (this.tabInfos && this.tabInfos != '') {
            let orderBy = this.filterCol && this.filterCol['name'] || ''
            let order = this.filterCol && this.filterCol['filter'] || ''
            let url = 'warehouse/getWarehouseInstance.do?moduleID=' + this.tabInfos + '&maintain=' + this.maintian + '&pageNum=' + Number(this.selectPage) + '&pageSize=18'
            let params = ""
            if (this.ralationshipID == 999999) {
                params = 'keyword=' + this.keywords + '&advancedSearch=' + this.advancedSearch + '&orderBy=' + orderBy + '&order=' + order
            } else {
                params = 'relaKeyword=' + this.keywords + '&advancedSearch=' + this.advancedSearch + '&orderBy=' + orderBy + '&order=' + order + "&ralationshipID=" + this.ralationshipID
            }
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    // this.keywords = ''
                    if (data.data.resultSet.length == 0) {
                        toastr["warning"]('无匹配CI信息', "提示：");
                        this.totalPage = 1
                        this.curPage = 1
                        this.selectPage = 1
                        this.totalNumber = 0
                        this.loadingList = 1
                        this.curModuleName = '当前CI';
                        this.data = []
                        return
                    }
                    this.curModuleName = data.data.resultSet[0].ModuleName
                    this.totalPage = data['data'].pageCount
                    // this.curPage = data['data'].pageNum
                    // this.selectPage = data['data'].pageNum
                    this.totalNumber = data['data'].resultCount
                    this.loadingList = 1
                    for (let datas of data['data']['resultSet']) {
                        datas.select = false
                    }
                    this.data = data['data']['resultSet']
                }
            });


        }
    }

    //取得所有表头给子组件
    getAllRow() {
        let url = 'warehouse/getWarehouseInstanceAttributes.do?moduleID=' + this.tabInfos
        // this.allRow = [{ attributesName: "标签" }, { attributesName: "配置类型" }, { attributesName: "所属维护组" }, { attributesName: "更新时间" }]
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.allRow = []
                for (let i = 0; i < data['data'].length; i++) {
                    this.allRow.push({
                        attributesName: data['data'][i]['attributesName']
                    })
                }
                let obj = {
                    attributesName: '标签'
                }
                this.allRow.splice(1, 0, obj)

            } else {

            }
        });
    }


    //取得资源管理树数据
    //获取模型组列表/根据关键字搜索    
    getTree(keyword?: string) {
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        let url = 'module/getModuleList.do?keyword=' + this.keyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];
                for (let group of this.tabs) {
                    if (group['Children'] != []) {
                        //获取第一个组下的第一个模型id 第一组下没就找第二组
                        for (let modgroup of group['Children']) {
                            if (modgroup['Children'] != []) {
                                this.tabInfos = modgroup['Children'][0]['moduleID']
                                this.isUseable = modgroup['Children'][0]['isUsable']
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
    tabClick(tabInfos: any, id2: any, useable: boolean) {
        this.isUseable = useable
        this.tabInfos = tabInfos
        this.loadingList = 0
        this.selectPage = 1
        this.curPage = 1
        this.maintian = '-1'
        this.keywords = ''
        this.getAllRow()
        this.getModuleRalationshipList()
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


    //搜索关键字
    keyChange(keyChange: string) {
        this.keywords = keyChange
        this.selectPage = 1
        this.curPage = 1
        this.pageComponent.currPage = 1
        this.loadingList = 0;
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
            obj['所属维护组'] = ''
            this.advancedSearch = JSON.stringify(obj)
        } else {
            this.advancedSearch = JSON.stringify(params.datas)
        }
        this.getData()
    }

    // 获取排序顺序 
    filterCol: any = {}
    filterChange(col: any) {
        this.filterCol = col
        this.getData()
    }

    //获取认领过滤选择
    maintChange(maintain: string) {
        this.maintian = maintain
        this.selectPage = 1
        this.curPage = 1
        this.loadingList = 0;
        this.getData()
    }
    uploadFlag(flag: any) {
        // this.selectPage = 1
        // this.curPage = 1
        this.anySelect = false;
        this.getData()

    }
    //点进去
    //第一次双击row子发送的id ModuleInstanceID ModuleName
    wait: any;
    ids: any[] = [];
    // isMaintain: any;
    async showDetail(row: any) {
        if (this.ids.indexOf(row.ModuleInstanceID) != -1) {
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
        this.ind = 0
        this.newModInsFlag = 1
        this.selRow = row
        // this.isMaintain = row.isUsable
        this.saveAllResult[this.ind] = {}
        this.insUseable = row['MaintainGroupID'] == null ? false : true;
        this.title = row.ModuleName;
        this.saveAllResult[this.ind] = {
            insAttrData: '',
            attrData: '',
            InsRela: '',
            timelineData: '',
            timelineDatas: '',
            allRelaGroup: '',
        };
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&pageSize=99999&pageNum=1&instanceID=' + row.ModuleInstanceID;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                this.selRowName = data.data.resultSet[0]['名称'];
                this.insAttrData = data.data.resultSet[0];
                this.getAttrGroup();
                //把结果保存
                this.saveAllResult[this.ind]['insAttrData'] = this.insAttrData;
                // this.saveAllResult[this.ind]['attrData'] = this.getAttrData(this.tabInfos);
                // this.saveAllResult[this.ind]['allRelaGroup'] = this.getAllRelaGroup(this.tabInfos);
                // this.saveAllResult[this.ind]['timelineData'] = this.getTimeLineData(this.tabInfos, row.ModuleInstanceID);
                // this.saveAllResult[this.ind]['timelineDatas'] = this.getTimeLineData(this.tabInfos, row.ModuleInstanceID);
                this.getAttrData(this.tabInfos);
                this.getAllRelaGroup(this.tabInfos);
                this.getTimeLineData(this.tabInfos, row.ModuleInstanceID);
                this.getTimeLineData(this.tabInfos, row.ModuleInstanceID);
                this.saveName.push(this.selRowName);
                setTimeout(() => {
                    this.showLayer(row);
                }, 1000);
            }
        });
        let tempins = await this.getInsRela(this.tabInfos, row.ModuleInstanceID);
        this.saveAllResult[this.ind]['InsRela'] = tempins;
        setTimeout(() => {
            for (let temp of this.modalList) {
                if (temp.modalId == row.ModuleInstanceID) {
                    temp['InsRela'] = tempins;
                    temp['isLoadingFinish'] = true;
                }
            }
        }, 1000);

    }

    // 弹窗
    showLayer(row: any) {
        let that = this;
        var mlength = that.modalList.length;
        that.ids.push(row.ModuleInstanceID);
        that.modalList.push({
            modalId: row.ModuleInstanceID,
            allRelaGroup: that.allRelaGroup,
            title: row.ModuleName,
            isUseable: that.isUseable,
            insUseable: row['MaintainGroupID'] == null ? false : true,
            attrGroup: that.attrGroup,
            insAttrData: that.insAttrData,
            attrData: that.attrData,
            InsRela: that.InsRela,
            newModInsFlag: 1,
            isFade: true,
            selRow: row,
            mainMDiv: false,
            mainMGroup: [],
            selMainID: '',
            timelineData: that.timelineData,
            ind: 0,
            isLoadingFinish: false,
        });
        setTimeout(() => {
            layer.open({
                type: 1,
                title: row.ModuleName,
                content: $(`#${row.ModuleInstanceID}`),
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
                end: function () {
                    //右上角关闭回调
                    that.modalList.splice(mlength, 1);
                    that.ids.splice(that.ids.indexOf(row.ModuleInstanceID), 1);
                    // layero.css({display:'none'})
                    // layer.close(index); 
                    //return false 开启该代码可禁止点击该按钮关闭
                },
            });
        }, 500);

    }
    //从第二次开始 row private_ralationshipModuleID 名称
    async showDetails(row: any) {
        if (this.ids.indexOf(row.private_id) != -1) {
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
        this.newModInsFlag = 1
        this.ind += 1
        this.insAttrData = row
        // this.isMaintain = row.isUsable
        this.saveAllResult[this.ind] = {
            insAttrData: '',
            attrData: '',
            InsRela: '',
            timelineData: '',
            timelineDatas: '',
            allRelaGroup: '',
        }
        this.selRowName = row['名称'];
        this.saveName.push(this.selRowName);
        this.saveAllResult[this.ind]['insAttrData'] = row;
        this.getAttrData(row.private_ralationshipModuleID);
        this.getAllRelaGroup(row.private_ralationshipModuleID)
        this.getTimeLineData(row.private_ralationshipModuleID, row.private_id)
        setTimeout(() => {
            this.showLayer1(row);
        }, 1000);
        let tempins = await this.getInsRela(row.private_ralationshipModuleID, row.private_id);
        setTimeout(() => {
            for (let temp of this.modalList) {
                if (temp.modalId == row.private_id) {
                    temp['InsRela'] = tempins;
                    temp['isLoadingFinish'] = true;
                }
            }
        }, 1000);

    }
    // 弹窗
    showLayer1(row: any) {
        let that = this;
        var mlength = that.modalList.length;
        that.ids.push(row.private_id);
        that.modalList.push({
            modalId: row.private_id,
            allRelaGroup: that.allRelaGroup,
            title: row['名称'],
            isUseable: that.isUseable,
            insUseable: false,
            attrGroup: that.attrGroup,
            insAttrData: that.insAttrData,
            attrData: that.attrData,
            InsRela: that.InsRela,
            newModInsFlag: 1,
            isFade: true,
            selRow: row,
            mainMDiv: false,
            mainMGroup: [],
            selMainID: '',
            timelineData: that.timelineData,
            ind: 1,
            isLoadingFinish: false,
        });
        setTimeout(() => {
            layer.open({
                type: 1,
                title: row['名称'],
                content: $(`#${row.private_id}`),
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
                end: function () {
                    //右上角关闭回调
                    that.modalList.splice(mlength, 1);
                    that.ids.splice(that.ids.indexOf(row.private_id), 1);
                    // layero.css({display:'none'})
                    // layer.close(index); 
                    //return false 开启该代码可禁止点击该按钮关闭
                },
            });
        }, 500);

    }
    //获取模型下数据
    getAttrData(moduleID: any) {
        let arr = this.saveAllResult
        let ind = this.ind
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.attrData = data.data
                arr[ind]['attrData'] = this.attrData
                this.saveAllResult = arr
                // return data.data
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

    //获取当前模型全部CI关系
    getInsRela(moduleID: string, insID: string) {
        return new Promise((resolve) => {
            let arr = this.saveAllResult
            let ind = this.ind
            let url = 'instance/getRelationshipedInstance.do?moduleID=' + moduleID + '&instanceID=' + insID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data.code == '000000') {
                    let insRela = data.data
                    for (let inss of data.data) {
                        if (inss.instance.length > 0) {
                            let arr = []
                            for (let i = 0; i < inss.instance.length; i++) {
                                if (inss.instance[i].private_selected) {
                                    arr.push(inss.instance[i])
                                }
                            }
                            inss.instance = arr
                        }
                    }
                    for (let ins of insRela) {
                        //获取该CI的所有模型属性名
                        let url2 = 'moduleAttributes/getAttributesList.do?moduleID=' + ins.ralationshipModuleID
                        this.CmdbService.getDataByFullUrl(url2).subscribe(datas => {
                            if (datas.code == '000000') {
                                ins.thData = []
                                for (let attrName of datas.data) {
                                    ins.thData.push({
                                        name: attrName.attributesName,
                                        value: attrName.attributesName
                                    })
                                }
                                this.InsRela = insRela
                                arr[ind]['InsRela'] = this.InsRela
                                resolve(this.InsRela);
                                this.saveAllResult = arr
                                // return this.InsRela
                            }
                        })
                    }
                }
            })
        })

    }


    //获取时间轴数据
    getTimeLineData(moduleID: string, instanceID: string) {

        let ind = this.ind
        let arr = this.saveAllResult
        let url = 'warehouse/getRecord.do?moduleID=' + moduleID + '&instanceID=' + instanceID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.timelineDatas = data.data
                var curThis = this
                curThis.timelineData = []
                this.timelineDatas.forEach((item: any) => {
                    if (item.description == null) {
                        const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': '', 'oldData': '', 'newData': item.content.substring(item.content.indexOf(" "), item.content.length), 'time': item.time,'changeFormNumber': item.changeFormNumber }
                        curThis.timelineData.push(T)
                    } else {
                        var fit = item.content.substring(item.content.indexOf(" "), item.content.indexOf("关")).trim()
                        // console.log(fit)
                        if (fit == '删除' || fit == '新增' || fit == '新增-待审批') {
                            const L = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': ' ', 'oldData': item.content.substring(item.content.indexOf(" "), item.content.indexOf("系") + 1).trim(), 'newData': item.description.substring(item.description.indexOf("与"), item.description.indexOf("系") + 1), 'time': item.time,'changeFormNumber': item.changeFormNumber }
                            curThis.timelineData.push(L)
                        } else {
                            if (item.description.indexOf('[') != -1) {

                                for (let temp of item.description.split('，')) {
                                    if (temp.length > 0) {
                                        temp = temp + '，'
                                        const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': temp.substring(temp.indexOf("[") + 1, temp.indexOf("]由")), 'oldData': temp.substring(temp.indexOf("由[") + 2, temp.indexOf("]改")), 'newData': temp.substring(temp.indexOf("为[") + 2, temp.indexOf("]，")), 'time': item.time,'changeFormNumber': item.changeFormNumber }
                                        curThis.timelineData.push(T)
                                    }

                                }
                            } else {
                                const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': '', 'oldData': '', 'newData': item.description, 'time': item.time,'changeFormNumber': item.changeFormNumber }
                                curThis.timelineData.push(T)
                            }

                        }
                    }
                })
                arr[ind]['timelineDatas'] = this.timelineDatas
                arr[ind]['timelineData'] = curThis.timelineData
                this.saveAllResult = arr
                // return data.data

            }
        })
    }




    //获取所有关系分组 带moduleid则只返回关系组下有CI的组
    getAllRelaGroup(moduleID?: string) {
        let ind = this.ind
        let arr = this.saveAllResult
        let url = ''
        if (moduleID && moduleID != undefined) {
            url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID
        } else {
            url = 'ralationshipGroup/getRalationshipGroupList.do'
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaGroup = data.data
                arr[ind]['allRelaGroup'] = this.allRelaGroup
                this.saveAllResult = arr
                // return data['data']

            }
        })
    }



    //返回记住顺序
    // backIns() {
    //     this.newModInsFlag = 1
    //     this.ind = this.ind - 1
    //     this.selRowName = this.saveName[this.ind]
    //     this.saveName.splice(this.ind + 1, 1)
    //     this.insAttrData = this.saveAllResult[this.ind]['insAttrData']
    //     this.attrData = this.saveAllResult[this.ind]['attrData']
    //     this.InsRela = this.saveAllResult[this.ind]['InsRela']
    //     this.timelineData = this.saveAllResult[this.ind]['timelineData']
    //     this.timelineDatas = this.saveAllResult[this.ind]['timelineDatas']
    //     this.allRelaGroup = this.saveAllResult[this.ind]['allRelaGroup']
    //     this.saveAllResult.splice(this.ind + 1, 1)
    // }

    //关闭模态框的时候清空所有数据
    closeModal() {
        this.ind = 0
        this.saveAllResult = []
        this.saveName = []
    }

    //点进详情页时候认领
    maintain(modal: any) {
        let url = 'warehouse/setMaintainGroup.do?'
        let params = 'instanceID=' + modal.selRow.InstanceID
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                swal("认领成功", "", "success");
                this.getData()
                // $('#rowDetail').modal('hide')
            } else if (data['code'] == '000002') {
                //如果该人属于多个维护组 发请求得到该人所属组信息供选择
                //先显示隐藏的div
                modal.mainMDiv = true
                let url2 = 'maintainGroupMember/getMaintainGroup.do'
                this.CmdbService.getDataByFullUrl(url2).subscribe(data => {
                    if (data['code'] == '000000') {
                        modal.mainMGroup = data['data']
                    }
                })
            } else {
                swal("认领失败", data.message, "error")
            }
        })
    }

    appSystemID: number;
    //选择所属的维护圈子
    chooseGroup(modal: any, id: string, appId: number, len: number) {
        modal.selMainID = id;
        this.appSystemID = appId;
        if (len == 0 || len == -1) {
            let url = 'warehouse/setMaintainGroup.do?maintainGroupID=' + id + "&appSystemID=" + this.appSystemID
            let params = 'instanceID=' + modal.selRow.InstanceID
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("认领成功", "", "success");
                    //提醒父组件重新发请求获取数据
                    modal.mainMDiv = false
                    // this.selRow.InstanceID = ''
                    // this.selMainID = ''
                    this.getData()
                    // $('#rowDetail').modal('hide')
                } else {
                    swal("认领失败", data.message, "error");
                }
            })
        }
    }

    ngOnChanges() {
        this.getTree()
        this.getData()
    }

    isFade: boolean = true
    fadeShow(modal: any) {
        modal.isFade = !modal.isFade;
    }

    relationID(e: any) {

        this.ralationshipID = Number(e)
    }

    //  exportList(event: any) {
    //     console.log("hehehehehehe")
    //  }
    exportList() {
        if (this.curModuleName !== "") {
            var _this = this
            _this.getModuleRalationshipList()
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
                btn: ['导出全部', '导出当前页', '导出所选'],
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
            for (let datas of this.data) {
                if (datas.select) {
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
        let order = this.filterCol && this.filterCol['filter'] || ''
        let orderBy = this.filterCol && this.filterCol['name'] || ''
        var checkedrela = []
        for(let ch of _this.checkRela){
            if(ch.checked){
                checkedrela.push(ch.ralationshipID)
            }
        }
        var data ="&moduleID=" + this.tabInfos + "&orderBy=" + orderBy + "&order=" + order + "&advancedSearch=" + this.advancedSearch + "&maintain=" + this.maintian + "&ralationshipID=" + this.ralationshipID+ "&relationshipIDs=" + checkedrela;
        if (allOrCurrent !== "all") {
            data += "&pageNum=" + this.selectPage + "&pageSize=18";
        } else {
            data += "&pageNum=1&pageSize=999999";
        }
        if(allOrCurrent == "select"){
            data += "&instanceIDs="+ JSON.stringify(selmtID);
        }
        if (this.ralationshipID == 999999) {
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
                //     a.download = _this.curModuleName + '实例.xls';
                //     a.href = e.target['result'];
                //     document.getElementsByTagName("body")[0].appendChild(a);
                //     a.click();
                // }
                var blob = xhr.response;
                var fileName = _this.curModuleName + '实例.xls';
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

    // 左侧为0时隐藏
    hideZero(name:string){
        let number = name.substring(name.indexOf('(')+1,name.length - 1); 
        return number == "0";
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
    // 批量错误反馈
    isBatchErrorFeedBack: boolean = false
    checkedData: Array<any>= []
    checkedDataChange(value: any) {
      this.checkedData = value;
      this.attributeValueIncorrect = false;
      this.relationshipIncorrect = false;
      this.remarks = "";
      this.isFeedBack = true;
      this.isBatchErrorFeedBack = true;
    }
    // 错误反馈
    isFeedBack = false;
    attributeValueIncorrect = false;
    relationshipIncorrect = false;
    remarks: string = ''
    feedbackip: any = "";
    feedbackinsid: any = "";
    moduleInstanceName: string=''
    errorFeedBack(ip: any, insid: any, moduleInstanceName: any, modal: any) {
      this.attributeValueIncorrect = false;
      this.relationshipIncorrect = false;
      this.remarks = ''
      this.feedbackip = ''
      if(ip) {
        const feedbackipList = ip.map((ele: any) => {
          return ele['名称']
        })
        this.feedbackip = feedbackipList.join(',')
      }
      this.feedbackinsid = insid;
      this.moduleInstanceName = moduleInstanceName;
      this.isFeedBack = true;
      this.isBatchErrorFeedBack = false;
    }
    feedBackCancel() {
      this.isFeedBack = false;
    }
  
    feedBackOk() {
      let that = this;
      let params: Object = {};
      if (this.isBatchErrorFeedBack) {
        let ipList: Array<any> = []
        if(this.checkedData) this.checkedData.forEach((ele) => {
          if(ele['IP']) ele['IP'].forEach((item: any) => {
            ipList.push(item['名称'])
          });
        });
        const moduleInstanceNameList = this.checkedData.map((ele) => {
          return ele["名称"];
        });
        params = {
          attributeValueIncorrect: that.attributeValueIncorrect,
          relationshipIncorrect: that.relationshipIncorrect,
          ip: ipList.join(","),
          moduleName:  that.curModuleName,
          moduleInstanceName: moduleInstanceNameList.join(","),
          remarks: that.remarks,
        };
      } else {
        params = {
          attributeValueIncorrect: that.attributeValueIncorrect,
          relationshipIncorrect: that.relationshipIncorrect,
          ip: that.feedbackip,
          moduleName: that.curModuleName,
          moduleInstanceName: that.moduleInstanceName,
          remarks: that.remarks,
        }
      }
      $.ajax({
        type: "POST",
        xhrFields: { withCredentials: true },
        url: config.webServer + "dataFeedback/add.do",
        data: params,
        success: function (data: any) {
          if (data.code == "000000") {
            that.isFeedBack = false;
            toastr.options.timeOut = "5000"
            toastr["success"]("您的反馈已提交成功，预计将于3个工作日内处理完毕，谢谢！", "提示：");
            toastr.options.timeOut = "2000"
          } else {
            toastr["warning"](data.message);
          }
        },
        dataType: "json",
      });
    }
}

