import { Component, OnInit, Input, AfterViewInit, ComponentFactory, ComponentFactoryResolver, EventEmitter, Output, OnChanges, SimpleChanges, SimpleChange, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { setTimeout } from 'timers';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { isType } from '@angular/core/src/type';
import { forEach } from '@angular/router/src/utils/collection';
import { resolve } from 'q';

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var swal: any;
declare var layer: any;
@Component({

    selector: 'topo-main',
    templateUrl: './../view/topo-main.component.html',
    styleUrls: ['./style.css']
})
export class TopoMainComponent implements OnInit, AfterViewInit {
    @Input()
    topoGraphSelected: any;

    indicator: any;

    topoGraphs: any = null;

    machineInfoList: Array<any> = [];
    cabinetList: Array<any> = [];
    cabinetDetailList: Array<any> = [];
    preDetailList: Array<any> = [];


    @Input()
    currentPage: number;

    endPage: number;

    pageLength: number;

    type: string;
    //拓扑图列表搜索关键字
    keywords: string;
    level: number; //消费广场/小组/我的视图
    deleted: boolean;
    //搜索模型实例分组关键字
    instanceKeyword: string;

    topoName: string;
    // 传递标签
    labelStr: string;

    topoLable: string;

    topoDiscription: string;

    consumeGraphID: number;

    isSubmit: number;

    editType: string;
    //数据总数
    totalNumber: number;

    moduleOrInstance: string;
    //控制拓扑图tab页
    selected: number;
    // 视图类型
    selectedtopoType: number;
    //页面高度自适应
    pageHeight: number;

    whichSel: number = 1;

    delayShow: boolean;

    newLabelNameLast: string;


    tempcustomLabelList: Array<any> = []

    hadChoosedTag: Array<any> = [];

    subCustomLabelList: Array<any> = [];

    SelectTagList: boolean = false;

    selectedIndex: number;

    addTopolabel: string = "";

    currentLable: Array<any> = [];

    newLabelName: string;

    isAddLabel: boolean = true;

    customLabelList: Array<any> = []

    width: any = "41%";

    loadingList: string = "";

    consumeGraphType: number = 0;

    //当前类型：消费广场1，小组2；我的视图3；默认选择消费广场
    // 选择的类型topo自定义报表
    currentType: number = 0;
    // 新建topo视图标志
    isNewTopoGraph: number = 0;
    showContent: string = "";
    currentMachine: string = "";
    reportDetail: string = "";
    reportType: string = ""
    chosseIndex: number = 0
    opt: Array<any> = [

        { name: "拓扑", select: true, code: 0 },
        { name: "自定义查询列表", select: false, code: 1 },
        { name: "报表", select: false, code: 2 }
    ]
    ReportViewData: Array<any> = [
        { name: '设备出入库', type: 'Device_in_and_out' },
        { name: '综合查询', type: 'comprehensiveSerach' },
        { name: '空白率查询', type: 'blankRateSerach' },
        // { name: '登录时长查询', type: 'loginSearch' },
        // {name:'设备到期时查询',type:'Equipment_expires'},
        // {name:'设备健康状态',type:'Equipment_health_status'},
        // {name:'核对查询',type:'Check_query'}
    ]

    cabinetDetailListTwoArray: Array<any> = []


    bgColor: Array<string> = ["#F78459", "#F7BD59", " #59F7C3", " #59E5F7", " #59A8F7", " #5978F7", " #9559F7", "#5959F7"]

    // 预分配
    preName: string = ""
    curList: Array<any> = [];
    isnew: boolean = false
    preUshu: string = "1"
    titleName: string = ""
    preIndex: number
    delName: string = ""
    firstU: string = ""
    finalU: string = ""
    preModalId: string = ''
    preinsId: string = ''
    preLayer: any
    ushu2: boolean = true
    ushu4: boolean = true
    ushu6: boolean = true
    pretype: string = "主机"
    dangbanname: string = "----挡板----"
    constructor(private activatedRoute: ActivatedRoute, private CmdbService: CmdbService) { }


    ngOnInit() {
        this.type = 'small';
        this.currentPage = 1;
        this.endPage = 10;
        this.pageLength = 5;
        this.moduleOrInstance = 'instance';
        let ngthis = this;
        this.selected = 1;
        this.selectedtopoType = 0;
        this.level = 1;
        this.deleted = false;
        this.delayShow = false;

        // this.getWidth(this.width)
        // this.getConsumeGraphList(); 
        this.getConsumeGraphListByType(this.selected, this.selectedtopoType);
        // this.getMaintainGroupList()
        // console.log("clientHeight",document.documentElement.clientHeight);
        this.pageHeight = document.documentElement.clientHeight - 80;
        console.log("oninit");
        for (let j = 1; j <= 42; j++) {
            let newItem = { "status": false, name: '空', id: '', className: "label-empty", isPre: false, ushu: "1" }
            newItem.id = j.toString();
            let newItem2 = { "status": false, name: '空', id: '', className: "label-empty", isPre: true, ushu: "1" }
            newItem2.id = j.toString();
            this.cabinetDetailList.unshift(newItem)
            this.preDetailList.unshift(newItem2)
        }


        //
        // 

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 80
            });
    }

    ngAfterViewInit() {
        console.log("afterviewinit");
        this.loadingFun();
        this.width = (this.pageHeight * 0.45 - 20) * 0.446
        // this.getConsumeGraphListByType(this.selected,this.selectedtopoType);
    }

    loadingFun() {
    }


    showCabinetDeitalInfo() {

        //    setTimeout(()=>{
        //         $('#cabinetDeitalInfo').modal('show');
        //    },200)

    }
    //点击小拓扑图展示拓扑图明细
    showTopoDetail(obj: any) {
        // console.log(obj);
        this.editType = "2"
        this.consumeGraphType = obj.consumeGraphType || 0
        this.consumeGraphID = obj.consumeGraphID
        var _this = this
        this.topoGraphSelected = obj;
        this.topoName = this.topoGraphSelected.consumeGraphName;
        this.type = 'view';
        var url = config.webServer + "/consumeGraph/getConsumeGraphInfo.do?consumeGraphID=" + obj.consumeGraphID + "&consumeGraphType=" + this.consumeGraphType
        $.ajax({
            type: 'get',
            xhrFields: { withCredentials: true },
            url: url,
            success: function (info: any) {
                if (info['code'] === "000000") {
                    _this.topoGraphSelected = info.data.consumeGraph
                }
            },
            dataType: "json"
        })
    }

    //根据关键字查询满足条件的拓扑图列表
    getConsumeGraphList() {
        if (this.selected !== 2) {
            // this.topoGraphs = null;
            let ngthis = this;
            let pageNum = 10000;
            this.loadingList = 0
            $.ajax({
                type: 'POST',
                xhrFields: { withCredentials: true },
                url: config.webServer + 'consumeGraph/getConsumeGraphList.do',
                data: { "pageNum": ngthis.currentPage, "consumeGraphType": ngthis.selectedtopoType, "keyword": ngthis.keywords, "level": ngthis.level, "isDeleted": ngthis.deleted, "pageSize": pageNum },
                success: function (data: any) {
                    ngthis.delayShow = true;
                    ngthis.endPage = ngthis.pageLength = data.data.pageCount || 1
                    ngthis.totalNumber = data.data.resultCount;
                    ngthis.topoGraphs = data.data.resultSet;
                    if (ngthis.selectedtopoType == 1) {
                        ngthis.topoGraphs = ngthis.topoGraphs.filter(item => {
                            return item.consumeGraphName !== ""
                        })
                        if (ngthis.topoGraphs.length == 0) {
                            toastr["warning"]("搜索结果不存在", "消费管理-我的视图");
                        }
                    },
                    complete: function () {
                        ngthis.loadingList = 1;
                        if ($(".topo-pic-box").length > 0) {
                            this.width = $(".topo-pic-box").height();
                        }
                    },
                    dataType: 'json'
                });
        } else {
            if (this.whichSel == 2) {
                let id = +localStorage.getItem("groupID");

                this.getGroupConsumeList(id);
            } else {
                this.getMaintainGroupList();
            }

        }
        console.log(this.topoGraphs);
    }

    //根据类型显示列表
    getConsumeGraphListByType(level: number, type: number) {
        if (this.selected !== 2) {
            // this.topoGraphs = null;
            let ngthis = this;
            let pageNum = 10000;
            ngthis.loadingList = 0
            ngthis.topoGraphs = []
            //当前选中为机柜视图时
            if (type == 4 && this.showContent == "machine") {
                console.log("切换为机房视图")
                ngthis.delayShow = true;
                // ngthis.topoGraphs =null;
                this.openLayerLoad()
                setTimeout(() => {
                    layer.close(ngthis.layerindex);
                }, 5000)
                setTimeout(() => {
                    ngthis.getMachineRoom()
                }, 200)
                if ($(".topo-pic-box").length > 0) {
                    this.width = $(".topo-pic-box").height();
                }

            } else {

                //    var deleteRepeat  = function(consumeGraphIDNum){
                //        return new Promise((resolve,reject)=>{
                //         $.ajax({
                //             type: 'POST',
                //             xhrFields:{withCredentials:true},
                //             // url:config.webServer+'consumeGraph/deleteConsumeGraph.do',
                //             url:config.webServer+'consumeGraph/IsDeleteGraph.do?IsDeleted=true',
                //             data:{"consumeGraphID":consumeGraphIDNum},
                //             dataType:'json',
                //             success:function(data:any){
                //                 if(data.code=='000000'){
                //                         resolve("success")
                //                     // ngthis.getConsumeGraphList();
                //                     // ngthis.getConsumeGraphListByType(ngthis.selected,ngthis.selectedtopoType)
                //                     console.log("删除成功", "请继续操作！", "success")
                //                 }else{
                //                     reject()
                //             console.log("删除失败", "请继续操作！", "error");
                //                 }

                //             }
                //         })
                //        })

                //     }
                $.ajax({
                    type: 'POST',
                    async: false,
                    xhrFields: { withCredentials: true },
                    url: config.webServer + 'consumeGraph/getConsumeGraphList.do',
                    data: { "pageNum": ngthis.currentPage, "consumeGraphType": type, "level": level, "isDeleted": ngthis.deleted, "pageSize": pageNum },
                    success: function (data: any) {
                        ngthis.delayShow = true;
                        ngthis.endPage = ngthis.pageLength = data.data.pageCount || 1
                        ngthis.totalNumber = data.data.resultCount;
                        ngthis.topoGraphs = data.data.resultSet;
                        if (type == 1) {

                            // let newArray=ngthis.topoGraphs.filter(item=>{
                            //     return item.consumeGraphName=="" 
                            // })
                            ngthis.topoGraphs = ngthis.topoGraphs.filter(item => {
                                return item.consumeGraphName !== ""
                            })
                            // console.log(newArray)
                            // for(let i of newArray){



                            // }




                        }
                        if (ngthis.topoGraphs.length == 0) {
                            toastr["warning"]("搜索结果不存在", "消费管理-我的视图");
                        }
                    },
                    complete: function () {
                        ngthis.loadingList = 1;
                        if ($(".topo-pic-box").length > 0) {
                            this.width = $(".topo-pic-box").height();
                        }
                    },
                    dataType: 'json'
                });
            }

        } else {
            if (this.whichSel == 2) {
                let id = +localStorage.getItem("groupID");

                this.getGroupConsumeList(id);
            } else {
                this.getMaintainGroupList();
            }

        }
        //console.log(this.topoGraphs);
    }

    createNewgraph(consumeGraphType: number) {
        this.editType = "1"
        let self = this;
        self.consumeGraphType = consumeGraphType || 0
        //获取标签
        this.getCoustomLableList()
        //将拓扑名称置空
        this.topoName = ""
        // consumeGraphType:0 为拓扑，1为自定义
        if (consumeGraphType == 0) {
            //创建拓扑图
            this.consumeGraphID = -1;
            self.topoGraphSelected = { "consumeGraphID": -1, "consumeGraphLink": "", "consumeGraphName": "", "consumeGraphType": 0, "createTime": null, "createUser": "admin", "deleted": false, "description": "", "groupID": "", "instanceObjectJson": "", "issued": false, "label": "", "modifyTime": null, "modifyUser": "", "thumbnailPath": "", "topologyJson": "" };
        }
        else if (consumeGraphType == 1) {

            //  this.consumeGraphID =-1;
            // self.topoGraphSelected = {"consumeGraphID":-1,"consumeGraphLink":"","consumeGraphName":"","consumeGraphType":0,"createTime":null,"createUser":"admin","deleted":false,"description":"","groupID":"","instanceObjectJson":"","issued":false,"label":"","modifyTime":null,"modifyUser":"","thumbnailPath":"","topologyJson":""};
            //创建自定义视图
            console.log("crete");
            let url = config.webServer + 'consumeGraph/addConsumeGraph.do';
            let data = { "consumeGraphType": consumeGraphType };
            $.ajax({
                // async: false,
                type: 'POST',
                xhrFields: { withCredentials: true },
                url: url,
                data: data,
                success: function (data: any) {
                    console.log(data);
                    if (data.code == '000000') {
                        if (this.consumeGraphID) {
                            // self.type = 'new';
                            self.topoGraphSelected = data.data;
                        }
                        //传回id,展开视图
                        console.log(data.data);
                        self.showTopoDetail(data.data);
                        //重新查询
                        self.getConsumeGraphListByType(self.selected, self.selectedtopoType);
                        ;
                        self.editType = "1"


                    } else {
                        console.log("创建失败");
                        console.log(data.message);
                    }
                },
                dataType: 'json'
            });
            // this.showTopoDetail(this.topoGraphSelected);
        }
        // this.topoName = this.topoGraphSelected.consumeGraphName;
        this.type = 'edit';

    }
    //获取机房信息
    getMachineRoom() {
        this.cabinetDetailListTwoArray = []
        let ngthis = this

        $.ajax({
            type: 'POST',
            async: false,
            xhrFields: { withCredentials: true },
            url: config.webServer + 'consumeGraph/getMechainRoomWithCabinetCount.do',
            data: {},
            success: function (data: any) {


                ngthis.machineInfoList = []

                ngthis.machineInfoList = data.data;
                if (ngthis.machineInfoList.length == 0) {
                    toastr["warning"]("搜索结果不存在", "消费管理-机柜视图");
                }

                layer.close(ngthis.layerindex)

            },
            complete: function () {
                // ngthis.loadingList = 1
            },
            dataType: 'json'
        });
    }

    //获取机柜信息
    getCabinetInfo(moduleID: number, instanceID: number, currentMachine: string) {
        this.showContent = "cabinet";
        let subData = { "moduleID": moduleID, instanceID: instanceID };
        this.currentMachine = currentMachine
        // this.loadingList = "";
        this.cabinetList = [];;
        let self = this
        this.openLayerLoad()
        setTimeout(() => {
            layer.close(self.layerindex);
        }, 5000)
        setTimeout(() => {
            self.getCabinelist(subData)
        }, 100)
        //this.getCabinelist(subData)

    }
    //获取机柜信息请求
    getCabinelist(subData: object) {
        let self = this
        $.ajax({
            type: 'POST',
            async: false,
            xhrFields: { withCredentials: true },
            url: config.webServer + 'consumeGraph/getCabinetWithState.do',
            data: subData,
            success: function (data: any) {
                // self.loadingList = 1;
                let CabFilterList: Array<any> = [];
                CabFilterList = data.data
                //根据机柜编号后四位进行筛选出机柜进行排列
                for (let i of CabFilterList) {
                    let startLength = i["机柜编号"].length - 4
                    let endLength = i["机柜编号"].length - 2
                    let newItem = {
                        id: '',
                        children: []

                    };
                    //对机柜名称进行修改，只取最后标识符“-”后边
                    let nameArray = i["名称"].split("-")

                    i.cabinetName = nameArray[nameArray.length - 1]
                    // i.cabinetName=i.cabinetName.substring(i.cabinetName.length-2)
                    //如果当前所筛选数组长度为0直接将机柜信息push到当前数组中
                    if (self.cabinetList.length == 0) {
                        newItem.id = i["机柜编号"].substring(startLength, endLength)
                        newItem.children.push(i)
                        self.cabinetList.push(newItem)
                    } else {
                        //对当前机柜数组内进行筛选，判断当前机柜数组中是否存在与cabinetList的id一样的，从而将其分组
                        let filterLength = []
                        filterLength = self.cabinetList.filter(v => {
                            return v.id == i["机柜编号"].substring(startLength, endLength)
                        })

                        //如果存在则将其push到children元素中，否则新建newItem

                        if (filterLength.length > 0) {

                            for (let j of self.cabinetList) {
                                if (j.id == i["机柜编号"].substring(startLength, endLength)) {
                                    j.children.push(i)
                                }
                            }

                        } else {


                            newItem.id = i["机柜编号"].substring(startLength, endLength)
                            newItem.children.push(i)
                            self.cabinetList.push(newItem)
                        }
                    }


                }
                // self.loadingList = 1
                layer.close(self.layerindex)


            },
            complete: function () {
            },
            dataType: 'json'
        });
    }

    //获取机柜详细信息
    getCabinetDetailInfo(moduleID: any, instanceID: any) {


        let subData = { moduleID: moduleID, instanceID: instanceID }
        let self = this
        // self.cabinetDetailList =[]
        self.loadingList = "";
        // for(let j=1;j<=42;j++){
        //     let newItem ={"statsu":false,name:'空',id:''}
        //     newItem.id = j
        //     this.cabinetDetailList.push(newItem)
        // }
        for (let i of self.cabinetDetailList) {
            i.status = false
            i.name = "空",
                i.className = "label-empty"
            i.ushu = '1'
        }
        for (let i of self.preDetailList) {
            i.status = false
            i.name = "空",
                i.className = "label-empty"
            i.ushu = '1'
        }
        return new Promise((resolve, reject) => {
            $.ajax({
                type: 'POST',
                async: true,
                xhrFields: { withCredentials: true },
                url: config.webServer + 'instance/getCarbinetRelationshipedPC.do',
                data: subData,
                success: function (data: any) {
                    let filterList: Array<any> = [];
                    let preList: Array<any> = [];
                    for (let i of data.data) {
                        if (i.ralationshipModule == 'PC服务器') {
                            filterList = [...filterList, ...i.instance]
                            preList = [...preList, ...i.preAllocation]
                        }
                    }
                    filterList.map(item => {

                        if (!!item['所在机柜内部坐标'] && (item['所在机柜内部坐标'].indexOf("-")) != -1) {
                            let arr = []
                            arr = item['所在机柜内部坐标'].substring(1).split("-")

                            let startIndex = arr[0]
                            let endIndex = arr[arr.length - 1]
                            for (let i = Number(startIndex); i <= Number(endIndex); i++) {

                                self.cabinetDetailList[41 - (i - 1)].name = !!item['名称'] ? item['名称'] : "名称暂时缺失！"
                                self.cabinetDetailList[41 - (i - 1)].status = true
                                if (endIndex - startIndex > 4) {
                                    self.cabinetDetailList[41 - (i - 1)].className = "label-continuity6-" + (i - startIndex + 1)
                                    self.cabinetDetailList[41 - (i - 1)].ushu = "6"
                                } else if (endIndex - startIndex > 2) {
                                    self.cabinetDetailList[41 - (i - 1)].className = "label-continuity4-" + (i - startIndex + 1)
                                    self.cabinetDetailList[41 - (i - 1)].ushu = "4"
                                } else {
                                    self.cabinetDetailList[41 - (i - 1)].className = "label-continuity2-" + (i - startIndex + 1)
                                    self.cabinetDetailList[41 - (i - 1)].ushu = "2"
                                }

                            }
                        } else if (!!item['所在机柜内部坐标']) {

                            let index = item['所在机柜内部坐标'].substring(1)
                            self.cabinetDetailList[41 - (index - 1)].name = !!item['名称'] ? item['名称'] : "名称暂时缺失！"
                            self.cabinetDetailList[41 - (index - 1)].status = true
                            self.cabinetDetailList[41 - (index - 1)].className = "label-full"
                            self.cabinetDetailList[41 - (index - 1)].ushu = "1"
                        }
                    })
                    preList.map(item => {
                        if (!!item['preU'] && (item['preU'].indexOf("-")) != -1) {
                            let arr = []
                            arr = item['preU'].substring(1).split("-")

                            let startIndex = arr[0]
                            let endIndex = arr[arr.length - 1]
                            for (let i = Number(startIndex); i <= Number(endIndex); i++) {
                                self.preDetailList[41 - (i - 1)].name = !!item['pcName'] ? item['pcName'] : "名称暂时缺失！"
                                self.preDetailList[41 - (i - 1)].status = true
                                if (endIndex - startIndex > 4) {
                                    self.preDetailList[41 - (i - 1)].className = "label-continuity6-" + (i - startIndex + 1)
                                    self.preDetailList[41 - (i - 1)].ushu = "6"
                                } else if (endIndex - startIndex > 2) {
                                    self.preDetailList[41 - (i - 1)].className = "label-continuity4-" + (i - startIndex + 1)
                                    self.preDetailList[41 - (i - 1)].ushu = "4"
                                } else {
                                    self.preDetailList[41 - (i - 1)].className = "label-continuity2-" + (i - startIndex + 1)
                                    self.preDetailList[41 - (i - 1)].ushu = "2"
                                }

                            }
                        } else if (!!item['preU']) {

                            let index = item['preU'].substring(1)
                            self.preDetailList[41 - (index - 1)].name = !!item['pcName'] ? item['pcName'] : "名称暂时缺失！"
                            self.preDetailList[41 - (index - 1)].status = true
                            self.preDetailList[41 - (index - 1)].className = "label-full"
                            self.preDetailList[41 - (index - 1)].ushu = "1"
                        }
                    })
                    let totalList: Array<any> = [];
                    for (let ctemp of self.cabinetDetailList) {
                        for (let ptemp of self.preDetailList) {
                            if (ctemp.id == ptemp.id) {
                                if (ctemp.name == "空") {
                                    totalList.push(ptemp)
                                } else {
                                    totalList.push(ctemp)
                                }
                            }
                        }
                    }

                    resolve(JSON.stringify(totalList))

                },
                complete: function () {
                    self.loadingList = 1;
                },
                dataType: 'json'
            });

        })


    }

    //
    gobackMachine() {
        console.log("返回机房列表")
        if (this.showContent == "machine") {
            this.selected = 1;
            this.selectedtopoType = 0;
            this.getConsumeGraphListByType(this.selected, this.selectedtopoType);
        } else if (this.showContent == "cabinet") {
            this.showContent = "machine"
            this.selected = 1;
            this.selectedtopoType = 4;
            this.getConsumeGraphListByType(this.selected, this.selectedtopoType);


        }
    }


    computedClass(data: number) {
        // let num= (data/42).toFixed(2) * 100;
        // if( num>=0 && num <50){
        //     return "Boxgreen"
        // }else if(num >=50 && num<=80){
        //     return "Boxyellow"
        // }else{
        //     return "Boxred"
        // }
        if (data > 23) {
            return "Boxred"
        } else {
            return "Boxgreen"
        }
    }


    //新增一条拓扑图信息
    addConsumeGraph() {
        console.log("addConsumeGraph");
        let ngthis = this;
        //判断是否可提交
        this.topoDiscription = this.topoDiscription || ""
        if (!this.topoName || this.topoName.trim() == "") {
            this.isSubmit = 1;

        } else {
            this.isSubmit = 0;
        }
        let consumeGraphType = this.opt.filter(val => {
            return val.select == true
        })
        //可提交
        if (this.isSubmit == 0) {
            document.getElementById("top_close").click();
            let url: string, data: any;
            let labelString: string = "";
            for (let i = 0; i < this.currentLable.length; i++) {
                if (i == 0) {
                    labelString += this.currentLable[0].labelName;
                } else {
                    labelString += "," + this.currentLable[i].labelName
                }

            }
            this.labelStr = labelString;
            console.log("labStr", this.labelStr);
            //提交数据，保存成功后将生成的拓扑图信息返回（与编辑时获取的拓扑图信息相比只有拓扑JSON是空的）
            //修改消费
            if (this.consumeGraphID && this.consumeGraphID != null && this.consumeGraphID != -1) {
                url = config.webServer + 'consumeGraph/modifyConsumeGraph.do';
                data = { "consumeGraphID": this.consumeGraphID, "consumeGraphName": this.topoName, "description": this.topoDiscription, "label": labelString };
                // this.consumeGraphID = null;

                $.ajax({
                    type: 'POST',
                    xhrFields: { withCredentials: true },
                    url: url,
                    data: data,
                    success: function (data: any) {
                        if (data.code == '000000') {
                            if (this.consumeGraphID) {
                                ngthis.type = 'new';
                                ngthis.topoGraphSelected = data.data;
                            }
                            // ngthis.getConsumeGraphList();
                            ngthis.getConsumeGraphListByType(ngthis.selected, ngthis.selectedtopoType);

                            //ngthis.getConsumeGraphListByType(3,ngthis.selectedtopoType);
                            // alert("保存成功！")    
                            console.log("bab");
                            swal("保存成功", "请继续操作！", "success")
                            ngthis.cancelSaveTopology("", 1, ngthis.consumeGraphID)
                        } else {
                            console.log(data.message);
                            swal("保存失败", data.message, "error")
                        }
                        ngthis.currentLable = []
                    },
                    dataType: 'json'
                });
            }
            //新增消费
            else {
                // url = config.webServer+'consumeGraph/addConsumeGraph.do';
                // data = {"consumeGraphName":this.topoName, "consumeGraphType":consumeGraphType[0].code, "description":this.topoDiscription,"label": labelString};
            }
        }
    }

    //切换tab
    // showOrNot(state: number) {
    //     this.delayShow = false;
    //     this.currentPage = 1;
    //     this.selected = state;
    //     this.level = state;
    //     if(state !== 2) {
    //         this.whichSel = 1;
    //     }
    //     this.loadingFun();
    //     this.getConsumeGraphList();
    // }

    showOrNot(state: number) {
        this.delayShow = false;
        this.currentPage = 1;
        this.selected = state;
        this.level = state;
        this.currentType = state;
        this.selectedtopoType = 0
        // this.selectedtopoType = 10;
        if (state !== 2) {
            this.whichSel = 1;
        }
        this.loadingFun();
        // this.getConsumeGraphList();
        this.showType(this.selectedtopoType)
        // this.getConsumeGraphListByType(this.selected,this.selectedtopoType);
    }



    //   根据选择场景切换tab
    showType(type: number) {
        let self = this
        this.delayShow = false;
        this.loadingFun();
        this.reportDetail = ""
        //this.getConsumeGraphList(type);
        //  let currentType = this.currentType || 1;
        this.consumeGraphType = type;
        this.selectedtopoType = type;

        switch (this.selected) {
            case 1:
                console.log("消费广场下");
                this.showContent = "machine"
                break;
            case 2:
                console.log("小组下");
                this.showContent = ""
                break;
            case 3:
                console.log("我的视图");
                this.showContent = ""
                break;
            default:
                console.log("未选择类型");
                this.showContent = ""
        }
        if (type == 2 && this.selectedtopoType == 2) {
            this.loadingList = 1
            return false
        }
        setTimeout(() => {
            self.getConsumeGraphListByType(self.selected, self.selectedtopoType);
        }, 100)
    }

    //点击编辑按钮
    editTopology() {
        this.type = 'edit';
    }

    //保存编辑、新增拓扑图
    saveTopology() {
        // swal({
        //     title: '确定要吗？',
        //     type: "warning",
        //     showCancelButton: true,
        //     confirmButtonClass: "btn-info",
        //     confirmButtonText: "确定",
        //     cancelButtonText: "取消",
        //     closeOnConfirm: false,
        //     closeOnCancel: true
        // },function(isConfirm: any) {
        //     if(isConfirm) {
        //         this.topoGraphSelected = null;
        //         this.type = 'small';
        //         //重新获取拓扑图列表
        //         this.getConsumeGraphList();
        //         swal("保存成功", "请继续操作！", "success")
        //     }
        // })

        // if(this.topoName =='' || this.topoName.trim() == ''){
        //     this.resertAdding('1', null );
        //     console.log("新加的")
        //     $('#addTopoModal').modal('show');
        // }
        // else {
        //     console.log("不弹出了");
        // }
    }

    //取消保存
    cancelSaveTopology(e?: any, consumeGraphType: number, consumeGraphID: number, ) {
        // console.log(this.consumeGraphID);
        // console.log(this.topoName);
        var regex = /^[a-z0-9A-Z_\u4e00-\u9fa5]+$/;
        var isright = regex.test(this.topoName);
        // console.log(isright);

        if (e == 'delete' && this.consumeGraphID != -1 && consumeGraphType == 0) {
            if (isright == false) {
                $.ajax({
                    type: 'POST',
                    xhrFields: { withCredentials: true },
                    // url:config.webServer+'consumeGraph/deleteConsumeGraph.do',
                    url: config.webServer + 'consumeGraph/IsDeleteGraph.do?IsDeleted=true',
                    data: { "consumeGraphID": this.consumeGraphID },
                    dataType: 'json',
                    success: function (data: any) {
                        if (data.code == '000000') {
                            // ngthis.getConsumeGraphList();
                            //swal("删除成功", "请继续操作！", "success")
                        }
                        //else swal("删除失败", "请继续操作！", "error");
                    }
                })
            }
        } else if (consumeGraphType == 1 && consumeGraphID != -1) {
            //自定义消费
            //进行查询
            let newSelected = this.topoGraphs.filter(item => {
                return item.consumeGraphID == consumeGraphID
            })
            if (newSelected.length !== 0) {
                delete newSelected[0]["consumeGraphID"]
                delete newSelected[0]["consumeGraphType"]
                delete newSelected[0]["createUser"]
                delete newSelected[0]["deleted"]
                delete newSelected[0]["issued"]
                delete newSelected[0]["createTime"]
                delete newSelected[0]["modifyTime"]
                delete newSelected[0]["modifyUser"]
                //删除已有元素

                let flag = false
                //数据没有更改，表示与新建的时候没有区别执行删除操作
                for (let i in newSelected[0]) {
                    if (!!newSelected[0][i]) {
                        flag = true
                        break;
                    }
                }
                if (!flag) {
                    //执行删除
                    $.ajax({
                        type: 'POST',
                        xhrFields: { withCredentials: true },
                        // url:config.webServer+'consumeGraph/deleteConsumeGraph.do',
                        url: config.webServer + 'consumeGraph/IsDeleteGraph.do?IsDeleted=true',
                        data: { "consumeGraphID": consumeGraphID },
                        dataType: 'json',
                        success: function (data: any) {
                            if (data.code == '000000') {
                                // ngthis.getConsumeGraphList();
                                // ngthis.getConsumeGraphListByType(ngthis.selected,ngthis.selectedtopoType)
                                console.log("删除成功", "请继续操作！", "success")
                            } else {
                                console.log("删除失败", "请继续操作！", "error");
                            }

                        }
                    })
                }
            }

        }

        this.type = 'small';
        this.currentPage = 1;
        this.topoGraphSelected = null;
        if (this.selected == 2) {
            this.intoConumeList(this.thisGroupID, 1, 1)
        } else {
            this.currentLable = [];
            console.log("cancelSaveTopo");
            this.topoName = '';
            this.topoDiscription = '';
            this.topoGraphSelected = null;
            this.topoLable = ''
            // this.getConsumeGraphList();
            this.getConsumeGraphListByType(this.selected, this.selectedtopoType);
        }


    }

    getWidth(event: any) {
        this.width = event;
    }
    //重置是否可提交标记
    resertAdding(editType: string, topoInfo: any) {
        console.log("reset");
        this.newLabelName = "";
        this.isSubmit = 0;
        this.topoName = null;
        this.topoDiscription = "";
        this.editType = editType;
        this.currentLable = [];
        this.selectedIndex = 0;
        this.subCustomLabelList = []
        if (editType == '2' && null != topoInfo) {
            this.topoName = topoInfo.consumeGraphName;
            // this.topoLable = topoInfo.Lable;
            this.topoDiscription = topoInfo.description;
            this.consumeGraphID = topoInfo.consumeGraphID;
            if (topoInfo.label !== "") {
                for (let i = 0; i < topoInfo.label.split(",").length; i++) {
                    let obj = {}
                    obj["labelName"] = topoInfo.label.split(",")[i]
                    this.currentLable.push(obj)
                }
            }
            $('#addTopoModal').modal('show');

        }
        if (this.selected == 3) {
            // debugger
            this.getCoustomLableList()
        }
    }

    //鼠标放置在标题上显示编辑和删除拓扑图按钮
    showDeleteTopoDiv(event: any) {
        if (this.selected == 3) {
            if (event.type == "mouseover") {
                $(event.target).find(".topoLableDiv").css("display", "none");
                $(event.target).find(".deleteTopoDiv").show();
            } else {
                $(event.target).find(".deleteTopoDiv").css("display", "none");
                $(event.target).find(".topoLableDiv").show();
            }
        }

    }

    pageChange(event: any) {
        console.log("pageChange");
        if (this.currentPage != event) {
            this.currentPage = event;
            //this.getConsumeGraphList();
            this.getConsumeGraphListByType(this.selected, this.selectedtopoType);
        }

    }

    //删除拓扑图
    deleteConsumeGraph(consumeGraphID: number) {
        let ngthis = this;
        swal({
            title: '确定要删除吗？',
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-info",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {

                    $.ajax({
                        type: 'POST',
                        xhrFields: { withCredentials: true },
                        // url:config.webServer+'consumeGraph/deleteConsumeGraph.do',
                        url: config.webServer + 'consumeGraph/IsDeleteGraph.do?IsDeleted=true',
                        data: { "consumeGraphID": consumeGraphID },
                        dataType: 'json',
                        success: function (data: any) {
                            if (data.code == '000000') {
                                // ngthis.getConsumeGraphList();
                                ngthis.getConsumeGraphListByType(ngthis.selected, ngthis.selectedtopoType)
                                swal("删除成功", "请继续操作！", "success")
                            }
                            else swal("删除失败", "请继续操作！", "error");
                        }
                    })
                }
            }
        )
    }




    ngOnChanges() {

    }


    //小组新增的代码
    maintainGroupList: Array<any> = [];
    getMaintainGroupList() {

        let ngthis = this;
        this.loadingList = 0
        $.ajax({
            url: config.webServer + "maintainGroup/getMaintainGroupList.do",
            xhrFields: { withCredentials: true },
            type: "post",
            data: { "pageNum": ngthis.currentPage, "consumeGraphType": ngthis.selectedtopoType, "keyword": ngthis.keywords, "pageSize": 10000, "inThisGroup": true },
            success: function (data: any) {
                ngthis.endPage = ngthis.pageLength = data.data.pageCount;
                ngthis.totalNumber = data.data.resultCount;
                ngthis.maintainGroupList = data.data;
            },
            complete: function () {
                ngthis.loadingList = 1;
            },
            dataType: 'json'
        })
    }




    thisGroupID: number;
    intoConumeList(id: number, topocount: number, cuscount: number) {
        let count = this.selectedtopoType == 0 ? topocount : cuscount;
        if (count !== 0) {
            this.loadingList = 0;
            this.whichSel = 2;
            this.thisGroupID = id;
            localStorage.setItem("groupID", id + '')
            localStorage.setItem("pageCur", this.currentPage + '')
            this.currentPage = 1;
            this.getGroupConsumeList(this.thisGroupID)
        } else {
            if (!document.getElementById("toast-container")) {
                toastr["warning"]("当前维护组无列表", "消费组管理")
            }
        }

    }
    //新增函数
    correctness: boolean;
    getGroupConsumeList(id: number) {
        let ngthis = this;
        this.loadingList = 0
        // id = +localStorage.getItem("groupID")
        $.ajax({
            type: 'POST',
            xhrFields: { withCredentials: true },
            url: config.webServer + 'consumeGraph/getConsumeGraphList.do',
            data: { "pageNum": ngthis.currentPage, "consumeGraphType": ngthis.selectedtopoType, "keyword": ngthis.keywords, "level": 2, "isDeleted": ngthis.deleted, "pageSize": 10000, "groupID": id },
            success: function (data: any) {
                if (data.data.code = "000000") {
                    // this.delayShow = true;
                    if (data.data.pageCount == 0) {
                        ngthis.endPage = ngthis.pageLength = 1;
                    } else {
                        ngthis.endPage = ngthis.pageLength = data.data.pageCount
                    }

                    ngthis.topoGraphs = data.data.resultSet;


                    ngthis.totalNumber = data.data.resultCount;
                    if (ngthis.topoGraphs.length == 0) {
                        ngthis.correctness = true;
                    } else {
                        ngthis.correctness = false;
                    }
                    ngthis.loadingList = 1
                }
                ngthis.keywords = '';
            },
            dataType: 'json'
        });
    }

    flag: boolean = true;

    subCustomLabelDisplay() {
        this.flag = false;
        document.getElementById("newLabelInput").focus();
        if (this.subCustomLabelList.length > 0) {
            this.subCustomLabelList = [];
        } else {
            this.getLabelListByInput(null);
        }

    }

    disSelectLabel(index: number) {
        this.currentLable.splice(index, 1);
        this.getCoustomLableList();
        this.clearList();

    }

    getCoustomLableList() {
        let url = 'authorityLabel/getLabelByLabelGroupID.do'
        let param = 'labelKind=消费组标签';
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.customLabelList = data['data']
                this.tempcustomLabelList = [...this.customLabelList]
            } else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }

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

    resertLastValue() {
        this.newLabelNameLast = this.newLabelName;
    }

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
            this.currentLable.push({ "labelName": this.subCustomLabelList[this.selectedIndex], "labelID": "", "labelKind": "消费组标签" });
            this.newLabelName = "";
            this.getLabelListByInput(null);
        } else if (this.newLabelName) {
            let url = 'authorityLabel/addLabel.do?'
            let newLableInfo = {
                "description": "",
                "labelKind": "消费组标签",
                "labelName": this.newLabelName,
                "rule": ""
            }
            let param = 'labelInfo=' + JSON.stringify(newLableInfo)
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data.code == '000000') {
                    this.subCustomLabelList.push(this.newLabelName);
                    this.currentLable.push({ "labelName": this.newLabelName, "labelID": "", "labelKind": "消费组标签" });
                    this.tempcustomLabelList.push({ "labelName": this.newLabelName, "labelID": "", "labelKind": "消费组标签" });
                    this.newLabelName = "";
                    this.getLabelListByInput(null);
                } else {
                    toastr["error"](data.message, '提示：');
                }
            })
        }

    }

    chooseLabelFromList(label: string) {
        for (let i in this.customLabelList) {
            if (this.customLabelList[i].labelName == label) {
                this.currentLable.push(this.customLabelList[i])
            }
        }
        this.subCustomLabelDisplay();

    }

    resertSelectedIndex(index: number) {
        this.selectedIndex = index;
    }
    clearList() {
        this.subCustomLabelList = [];
    }

    goback() {
        this.whichSel = 1;
        this.currentPage = +localStorage.getItem("pageCur");
        console.log(this.selected, this.selectedtopoType);
        // this.CmdbService.moduleNodeInfo.unsubscribe()
        // this.getMaintainGroupList()
    }

    listFade() {
        //     this.subCustomLabelList = []
    }

    removeDownLst() {
        if (this.subCustomLabelList.length > 0 && this.flag) {
            this.subCustomLabelList = [];
        }
        this.flag = true;
    }

    //新增功能：添加列表
    optionChange(op: any) {
        for (let ele of this.opt) {
            if (ele.name !== op.name) {
                ele.select = false
            }
        }
        console.log(op)
    }

    //
    getReportDetail(type: string) {
        console.log(type)
        this.reportDetail = "reportDetail"
        this.reportType = type
    }
    getBack(type: string) {
        this.reportDetail = type
    }
    openLayerLoad() {
        this.layerindex = layer.load(0, { shade: [0.5, '#ccc'] });
    }
    layerindex: number
    //机柜详情展示
    async toggleShow(index: number, cabinet: object) {

        this.openLayerLoad()
        setTimeout(() => {
            layer.close(this.layerindex);
        }, 5000)
        setTimeout(() => {
            this.toggleShow2(index, cabinet)
        }, 100)



    }

    async toggleShow2(index: number, cabinet: object) {
        let self = this
        self.chosseIndex = index + 1
        console.log('cabinet', cabinet);
        if (!!self.cabinetDetailListTwoArray[index + 1]) {
            //当前机柜内存在则不做请求
            setTimeout(() => {
                self.cabinetDetailListTwoArray[index + 1] = null
                layer.close(self.layerindex)
            }, 1000);

        } else {
            //进行请求
            self.cabinetDetailListTwoArray[index + 1] = [
                {
                    cabinetIndex: index + 1,
                    //机柜数组
                    cabinetList: []
                }
            ]

            // $('#cabinetDeitalInfo').show();
            // return 
            //  await this.showCabinetDeitalInfo()
            for (let canbinetInstance of cabinet.children) {
                let detaiInfoItem = {
                    name: '',
                    moduleID: '',
                    instanceID: '',
                    cabinetDetailList: [],
                }
                let list = await self.getCabinetDetailInfo(canbinetInstance.private_ralationshipModuleID, canbinetInstance.private_id)
                detaiInfoItem.name = canbinetInstance.cabinetName
                detaiInfoItem.moduleID = canbinetInstance.private_ralationshipModuleID
                detaiInfoItem.instanceID = canbinetInstance.private_id
                detaiInfoItem.cabinetDetailList = JSON.parse(list)
                //机柜名称
                setTimeout(() => {
                    layer.close(self.layerindex)
                    self.cabinetDetailListTwoArray[index + 1][0].cabinetList.push(detaiInfoItem)
                }, 1000);

            }
        }
    }
    // 预分配部分
    showPreModal(cabinetDetail: any, list: any, index: any) {
        let self = this;
        $.ajax({
            type: 'POST',
            async: true,
            xhrFields: { withCredentials: true },
            url: config.webServer + 'authorityRole/checkUserIsPreUAllocationAdmin.do',
            data: '',
            success: function (data: any) {
                if (data.data) {
                    let tempCDList;
                    if (cabinetDetail.name == self.dangbanname) {
                        self.firstU = cabinetDetail.id;
                        setTimeout(() => {
                            self.pretype = "挡板";
                        }, 100);
                    } else {
                        setTimeout(() => {
                            self.pretype = "主机";
                        }, 100);
                        self.pretype = "主机";
                        if (cabinetDetail.className == "label-continuity2-2" || cabinetDetail.className == "label-continuity4-2" || cabinetDetail.className == "label-continuity6-2") {
                            self.firstU = (Number(cabinetDetail.id) - 1).toString();
                        } else if (cabinetDetail.className == "label-continuity4-3" || cabinetDetail.className == "label-continuity6-3") {
                            self.firstU = (Number(cabinetDetail.id) - 2).toString();
                        } else if (cabinetDetail.className == "label-continuity4-4" || cabinetDetail.className == "label-continuity6-4") {
                            self.firstU = (Number(cabinetDetail.id) - 3).toString();
                        } else if (cabinetDetail.className == "label-continuity6-5") {
                            self.firstU = (Number(cabinetDetail.id) - 4).toString();
                        } else if (cabinetDetail.className == "label-continuity6-6") {
                            self.firstU = (Number(cabinetDetail.id) - 5).toString();
                        } else {
                            self.firstU = cabinetDetail.id;
                        }
                        self.ushu2 = true;
                        self.ushu4 = true;
                        self.ushu6 = true;
                    }
                    self.preUshu = cabinetDetail.ushu
                    self.preName = cabinetDetail.name;
                    self.delName = cabinetDetail.name;
                    self.preIndex = index;
                    self.isnew = cabinetDetail.name == "空";
                    self.curList = list;
                    self.titleName = list.name;
                    self.preModalId = list.moduleID;
                    self.preinsId = list.instanceID;
                    tempCDList = list['cabinetDetailList'];
                    if (cabinetDetail.isPre) {
                        // 展示预分配窗口

                        for (let temp of tempCDList) {
                            if ((Number(temp.id) == Number(cabinetDetail.id) + 1) && (temp.name != "空")) {
                                self.ushu2 = false;

                            }
                            for (let i = 1; i < 4; i++) {
                                if (((Number(temp.id) == Number(cabinetDetail.id) + i) && temp.name != "空")) {
                                    self.ushu4 = false;

                                }
                            }
                            for (let i = 1; i < 6; i++) {
                                if (((Number(temp.id) == Number(cabinetDetail.id) + i) && temp.name != "空")) {
                                    self.ushu6 = false;

                                }
                            }
                        }
                        setTimeout(() => {
                            self.preLayer = layer.open({
                                type: 1,
                                title: "预分配 " + list.name + " U" + cabinetDetail.id,
                                content: $('#preModal'),
                                area: ['450px', '350px'],
                                shade: 0,
                                maxmin: false,
                                moveOut: true,
                                offset: 'auto',
                                zIndex: layer.zIndex,
                                success: function (layero: any) {
                                    layer.setTop(layero);
                                },
                                end: function () {
                                    $('#preModal').css({ display: 'none' })
                                }
                            });
                        }, 500);
                    }
                } else {
                    toastr["error"]('没有权限', "机柜预分配");
                }
            },
            dataType: 'json'
        });
    }
    addPreModal() {
        let self = this;
        let url = 'consumeGraph/insertOrUpdateCarbinetPreAllocation.do?', param;
        if (self.pretype == "主机") {
            let tempu = "";
            self.finalU = self.preUshu == "1" ? '' : (Number(self.firstU) + Number(self.preUshu) - 1).toString()
            if (self.finalU.trim().length > 0) {
                tempu = "U" + self.firstU + "-" + self.finalU;
            } else {
                tempu = "U" + self.firstU;
            }
            for (let temp of self.curList['cabinetDetailList']) {
                if (temp.name == self.preName) {
                    toastr["error"](self.preName + '已经预分配在本机柜', "机柜预分配");
                    return;
                }
            }
            param = 'moduleID=' + self.preModalId + '&instanceID=' + self.preinsId + '&pcName=' + self.preName + '&preU=' + tempu;
        } else {
            let tempu = "U" + self.firstU;
            param = 'moduleID=' + self.preModalId + '&instanceID=' + self.preinsId + '&pcName=' + this.dangbanname +'&preU=' + tempu;
        }
        self.CmdbService.postDataByFullUrl(url, param).subscribe(async data => {
            if (data['code'] == '000000') {
                toastr["success"](data['message'], "机柜预分配");
                layer.close(self.preLayer);
                let list = await self.getCabinetDetailInfo(self.preModalId, self.preinsId)
                setTimeout(() => {
                    for (let temp of self.cabinetDetailListTwoArray[self.preIndex][0].cabinetList) {
                        if (temp.name == self.titleName) {
                            temp.cabinetDetailList = JSON.parse(list.toString())
                        }
                    }
                }, 1000);


            } else {
                toastr["error"](data['message'], "机柜预分配");
                layer.close(self.preLayer);
            }
        })
    }
    closePreModal() {
        layer.close(this.preLayer);

    }
    deletePreModal() {
        let self = this;
        let url = 'consumeGraph/deleteCarbinetPreAllocation.do?',param;
        param = 'moduleID=' + self.preModalId + '&instanceID=' + self.preinsId + '&pcName=' + self.delName
        if(self.pretype == "挡板"){
            param +='&preU=U' + self.firstU;console.log(param);
        }
        self.CmdbService.postDataByFullUrl(url, param).subscribe(async data => {
            if (data['code'] == '000000') {
                toastr["success"](data['data'], "机柜预分配");
                layer.close(self.preLayer);
                let list = await self.getCabinetDetailInfo(self.preModalId, self.preinsId)
                setTimeout(() => {
                    for (let temp of self.cabinetDetailListTwoArray[self.preIndex][0].cabinetList) {
                        if (temp.name == self.titleName) {
                            temp.cabinetDetailList = JSON.parse(list.toString())
                        }
                    }
                }, 1000);
            } else {
                toastr["error"]('删除失败', "机柜预分配");
                layer.close(self.preLayer);
            }
        })
    }
    getFinalU() {
        this.finalU = this.preUshu == "1" ? '' : (Number(this.firstU) + Number(this.preUshu) - 1).toString()
        return ' - ' + this.finalU
    }
}