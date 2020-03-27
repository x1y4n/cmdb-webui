import {
    Component,
    OnInit,
    Output,
    Input,
    EventEmitter,
} from "@angular/core";
// import "layui"
import * as XLSX from "xlsx";

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var swal: any;
declare var laydate: any;
declare var layer: any;

@Component({
    selector: "report-tableView",
    templateUrl: "../view/reportTableView.component.html",
    styleUrls: [
        "./style.css",
        `.float_header {
        position: relative;
        top: expression(eval(this.parentElement.parentElement.parentElement.scrollTop-2));
        background-color: #5D7B9D;
        color: White;
        font-weight: bold;
        height: 20px;
        z-index: 2;
        }
        .table tbody tr td{
            font-size: 12px;
            padding:5px
        }
        .table thead tr th{
            font-size: 12px;
            padding:5px
        }
    `
    ]
})
export class reportTableView implements OnInit {
    fixedColumnIndex: Array<string> = [];
    fixedColumnCount: number = 5;
    curRowID: number;
    InstanceAttribute: Array<any> = [];
    relationshipModuleName: Array<any> = [];
    detailRelationListArray: Array<any> = [];
    detailRelationListArrayShow: Array<any> = [];
    modueleListArray: Array<any> = [];
    @Input() type: string = "";
    queryType: string = "";
    equipStatus: string = "";
    queryTime: string = "";
    loadingList: string = "";
    pageHeight: number = 0;
    totalPage: number = 0;
    totalNumber: number = 0;
    selectPage: number = 1;
    selectPage2: number = 1;
    blackrateList: Array<any> = [];
    instanceName: string = "";
    instanceID: number = -1;
    modelID: number = -1;
    modelName: string = "";
    pageSize: number = 14;
    keyword: string = "";
    blackSubsys: Array<any> = [];
    blackmodel: Array<any> = [];
    modelblackrateList: Array<any> = [];
    wait: any;
    kblselect: number = 1;
    loginInfoList: Array<any> = [];
    claimRateList: Array<any> = [];
    @Output()
    back = new EventEmitter<string>();
    comprehensiveArray: Array<any> = [
        { name: "设备到期时查询", type: "Equipment_expires" },
        { name: "设备健康状态", type: "Equipment_health_status" },
        { name: "核对查询", type: "Check_query" }
    ];
    selectType: string = "";
    equipStatusArray: Array<any> = [];
    rkValue: string = "";
    condition: string = "";

    // 空白率
    modelRequired: string = "";
    dateType: Object = {};
    modelRequiredList: Array<any> = ['必填项', '全部'];
    dateTypeList: Array<any> = [];

    // 意见反馈列表
    opinionListkey = [{label:'反馈id',value:'id'},{label:'反馈内容',value:'feedbackContent'},{label:'反馈人',value:'feedbackPerson'},{label:'反馈截图地址',value:'feedbackPicturePath'},{label:'反馈类型',value:'feedbackType'},{label:'反馈时间',value:'feedbackTime'}]
    opinionList: Array<any> = [];

    // 错误反馈列表
    errorListkey = [{label:'反馈id',value:'id'},{label:'主机名',value:'hostName'},{label:'主机IP',value:'hostIP'},{label:'实例ID',value:'moduleInstanceID'},{label:'属性错误',value:'attributeValueIncorrect'},{label:'关系错误',value:'relationshipIncorrect'},{label:'反馈时间',value:'feedbackTime'},{label:'反馈人',value:'feedbackPerson'},{label:'处理时间',value:'handleTime'}]
    errorList: Array<any> = [];

    getRequestModel() {
        let self = this;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "consumeGraph/queryBlankRateOfAllModule.do",
            data: { moduleID: this.modelID, limitDateAttr: self.dateType, required: self.modelRequired == '必填项' ? true : false, startTime: $("#test2").val(), endTime: $("#test3").val() },
            success: function (data: any) {
                if (data.code == "000000") {
                    layer.close(self.wait);
                    if (
                        JSON.stringify(data.data) == "{}" ||
                        JSON.stringify(data.data[self.modelName]) == "{}"
                    ) {
                        self.modelblackrateList = [];
                        toastr["warning"]("没有数据");
                        return;
                    }

                    let tempList: Array<any> = [];
                    let blist = [];
                    for (let t in data.data[self.modelName]) {
                        blist.push({ name: t, blackrate: data.data[self.modelName][t] });
                    }
                    tempList.push({ name: self.modelName, brlist: blist });
                    self.modelblackrateList = tempList;

                }
            },
            dataType: "json"
        });
    }



    constructor() { }

    ngOnInit() {
        this.relationshipModuleName = [];
        this.InstanceAttribute = [];
        this.detailRelationListArray = [];
        this.loadingList = "loadingSuccess";
        this.pageHeight = document.documentElement.clientHeight - 280;
        this.detailRelationListArrayShow = [];
        this.getSubsysBlack();
        this.getAllModel();
        // 登录时长
        this.getLoginInfo();
        this.getClaimRate();
        this.getRemovedMachine()
        this.getOpinionList()
        this.getErrorList()
    }
    ngAfterViewInit() {
        if (this.type == "Device_in_and_out") {
            laydate.render({
                elem: "#test2",
                range: "~",
                theme: "#3A88FF",
                value: ""
            });
        }
        //综合查询默认
        // if(this.type=='comprehensiveSerach'){
        //     this.selectType=='Equipment_expires'
        // }
    }
    showOrNot(state: number) {
        this.kblselect = state;
    }
    getLoginInfo() {
        let self = this;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "consumeGraph/countUserLoginNumberAndDuration.do",
            data: {},
            success: function (data: any) {
                if (data.code == "000000") {
                    self.loginInfoList = data.data;
                }
            },
            dataType: "json"
        });
    }
    getClaimRate() {
        let self = this;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "consumeGraph/countClaimRateByAppSystem.do",
            data: {},
            success: function (data: any) {
                if (data.code == "000000") {
                    self.claimRateList = data.data;
                }
            },
            dataType: "json"
        });
    }
    getSubsysBlack() {
        //空白率的应用子系统
        let self = this;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "instance/queryInstance.do?moduleID=108",
            data: {
                pageSize: "10",
                pageNum: this.selectPage2,
                keyword: this.keyword
            },
            success: function (data: any) {
                if (data.code == "000000") {
                    self.blackSubsys = data.data.resultSet;
                }
            },
            dataType: "json"
        });
    }

    // 待下架主机
    removedmachinekey:any = []
    removedmachinelist:any = []
    getRemovedMachine() {
        // 待下架主机清单
        let self = this;

        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "moduleAttributes/getAttributesList.do?moduleID=83",
            success: function (data: any) {
                if (data.code == "000000") {
                    self.removedmachinekey = data.data
                }
            },
            dataType: "json"
        });
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "consumeGraph/queryPowerOff.do",
            success: function (data: any) {
                if (data.code == "000000") {
                    self.removedmachinelist = data.data
                }
            },
            dataType: "json"
        });
    }
    // 预览图片
    previewImage = '';
    previewVisible = false;
    getTrueImageURL(url:any){
        this.previewImage = config.webServer + url
        this.previewVisible = true
    }
    getOpinionList() {
        // 意见反馈
        let self = this;

        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "usageFeedback/list.do?pageNum=1&&pageSize=99999",
            success: function (data: any) {
                if (data.code == "000000") {
                    self.opinionList = data.data
                }
            },
            dataType: "json"
        });
    }
    getErrorList() {
        // 错误反馈
        let self = this;

        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "dataFeedback/list.do?pageNum=1&&pageSize=99999",
            success: function (data: any) {
                if (data.code == "000000") {
                    self.errorList = data.data
                }
            },
            dataType: "json"
        });
    }
    changeValid(index:number){
        let self = this;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "dataFeedback/update.do",
            data:{id:self.errorList[index].id,valid:self.errorList[index].valid,handled:self.errorList[index].handled},
            success: function (data: any) {
                if (data.code == "000000") {
                    toastr["success"]("处理成功");
                }else{
                    toastr["error"]("处理失败");
                    self.getErrorList()
                }
            },
            dataType: "json"
        });
    }
    getAllModel() {
        //所有模型
        let self = this;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "module/getAllModuleList.do",
            data: "",
            success: function (data: any) {
                if (data.code == "000000") {
                    self.blackmodel = data.data;
                }
            },
            dataType: "json"
        });
    }
    getMoreSubsysBlack() {
        // 加载更多
        let self = this;
        self.selectPage2 = self.selectPage2 + 1;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "instance/queryInstance.do?moduleID=108",
            data: {
                pageSize: "10",
                pageNum: self.selectPage2,
                keyword: self.keyword
            },
            success: function (data: any) {
                if (data.code == "000000") {
                    self.blackSubsys = self.blackSubsys.concat(data.data.resultSet);
                }
            },
            dataType: "json"
        });
    }
    searchModel(key: any) {
        this.keyword = key;
        this.selectPage2 = 1;
        this.getSubsysBlack();
    }
    getBlackRateOfModule(id: any, name: any) {
        //空白率
        let self = this;
        self.modelID = id;
        self.modelName = name;
        self.wait = layer.open({
            type: 3,
            time: 10000,
            zIndex: layer.zIndex,
            success: function (layero: any) {
                layer.setTop(layero);
            }
        });
        setTimeout(() => {
            laydate.render({
                elem: "#test2",
                theme: "#3A88FF",
                value: ""
            });
            laydate.render({
                elem: "#test3",
                theme: "#3A88FF",
                value: ""
            });
        }, 100);
        self.dateTypeList = []
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "moduleAttributes/getAttributesList.do",
            data: { moduleID: id },
            success: function (data: any) {
                if (data.code == "000000") {
                    for (let i of data.data) {
                        if (i.attributesType == 'DATE') {
                            self.dateTypeList.push(i);
                        }
                    }
                }
            },
            dataType: "json"
        });

        self.getRequestModel();
    }
    getBlackRate(id: any) {
        //空白率
        let self = this;
        self.instanceID = id;
        self.wait = layer.open({
            type: 3,
            time: 10000,
            zIndex: layer.zIndex,
            success: function (layero: any) {
                layer.setTop(layero);
            }
        });
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "consumeGraph/queryBlankRateByAppSubSystem.do",
            data: { instanceID: id },
            success: function (data: any) {
                if (data.code == "000000") {
                    layer.close(self.wait);
                    if (JSON.stringify(data.data) == "{}") {
                        self.instanceName = "";
                        self.blackrateList = [];
                        toastr["warning"]("没有数据");
                        return;
                    }
                    let tempList = [];
                    for (let i in data.data) {
                        self.instanceName = i;
                        for (let j in data.data[i]) {
                            let name = j;
                            let blist = [];
                            for (let t in data.data[i][j]) {
                                blist.push({ name: t, blackrate: data.data[i][j][t] });
                            }
                            tempList.push({ name: name, brlist: blist });
                        }
                    }
                    self.blackrateList = tempList;
                }
            },
            dataType: "json"
        });
    }
    getRequest() {
        //初始化数据
        let self = this;
        self.detailRelationListArray = [];
        self.InstanceAttribute = [];
        self.relationshipModuleName = [];
        self.fixedColumnIndex = [];
        self.modueleListArray = [];
        self.selectPage = 1;
        self.totalNumber = 0;
        self.totalPage = 0;

        let subData = {
            queryType: "",
            startTime: "",
            endTime: ""
        };
        //进行时间分割
        if (this.type == "Device_in_and_out") {
            if (
                $("#test2")
                    .val()
                    .trim().length > 0 &&
                $("#test2")
                    .val()
                    .indexOf("~") != -1
            ) {
                let time = $("#test2")
                    .val()
                    .split("~");
                subData.startTime = time[0].trim();
                subData.endTime = time[1].trim();
            }
        } else if (
            this.queryType == "ma" ||
            this.queryType == "zc" ||
            this.queryType == "ck"
        ) {
            //如果查询类型为ma值到期，资产，出库，则起始日期显示
            subData.startTime = $("#test2").val();
            subData.endTime = $("#test3").val();

            if (!!subData.startTime && !!subData.endTime) {
                let time1 = new Date(subData.startTime).getTime(),
                    time2 = new Date(subData.endTime).getTime();
                if (time1 - time2 > 0) {
                    toastr["warning"]("开始日期不得大于结束日期");
                    return false;
                }
            }
        }
        //将多余的键给删除
        delete subData["condition"];
        delete subData["value"];
        delete subData["status"];

        //对queryType进行分类
        if (
            this.selectType == "Check_query" ||
            this.selectType == "Equipment_expires"
        ) {
            //核对查询和设备到期查询
            subData.queryType = this.queryType;
            if (this.queryType == "rk") {
                //将多余的键给删除
                delete subData["startTime"];
                delete subData["endTime"];
                //增加新的参数并赋值
                subData['condition'] = this.condition;
                subData['value'] = this.rkValue;
            }
        } else if (this.selectType == "Equipment_health_status") {
            //健康查询
            subData.queryType = "jk";
            delete subData["startTime"];
            delete subData["endTime"];
            subData['status'] = this.equipStatus;
        } else if (this.type == "Device_in_and_out") {
            //设备出入库
            subData.queryType = "";
        }

        this.loadingList = "loading";
        //进行分类查询
        //如果不为出入库视图
        if (this.type !== "Device_in_and_out") {
            this.getNoreportsView(subData);
        } else {
            //进入报表视图查询
            this.getreportTableView(subData);
        }
    }

    //获取出入库视图
    getreportTableView(subData: Object) {
        let self = this;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "consumeGraph/entryExitStatistics.do",
            data: subData,
            success: function (data: any) {
                if (data.code == "000000") {
                    //如果返回的结果集不为空则执行以下操作
                    if (!!data.data) {
                        //InstanceAttribute为table的表头
                        self.InstanceAttribute.push({ attributesName: "设备类型" });
                        //先获取到结果的keys的集合
                        let firstHeader = Object.keys(data.data);
                        //对得到的对象第一个子对象进行表头的合并
                        Object.keys(data.data[firstHeader[0]]).map(item => {
                            self.InstanceAttribute.push({ attributesName: item });
                        });
                        //对tbody的元素进行合并
                        firstHeader.map(item => {
                            let newItem = {
                                设备类型: ""
                            };
                            newItem["设备类型"] = item;

                            Object.assign(newItem, data.data[item]);
                            self.detailRelationListArray.push(newItem);
                        });

                        self.detailRelationListArrayShow = self.detailRelationListArray.slice(
                            0,
                            10
                        );
                        self.totalNumber = self.detailRelationListArray.length;
                        self.totalPage = Math.ceil(self.totalNumber / self.pageSize);
                        self.loadingList = "loadingSuccess";
                    } else {
                        toastr["warning"]("搜索结果为空");
                    }
                } else {
                    self.loadingList = "loadingSuccess";
                    // self.selectPage =1
                    self.totalNumber = 0;
                    self.totalPage = 0;
                    toastr["warning"](data.message);
                }
            },
            dataType: "json"
        });
    }
    //获取非出入库报表视图
    getNoreportsView(subData: Object) {
        let self = this;
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "consumeGraph/reportQuery.do",
            data: subData,
            success: function (data: any) {
                if (data.code == "000000") {
                    // this.delayShow = true;

                    if (!!data.data.resultSet && data.data.resultSet.length > 0) {
                        self.getOwnColunm(
                            data.data.resultSet[0].moduleID,
                            () => {
                                //获取到模型管理的自定义的表头
                                //如果取到的结果集长度大于0
                                //取第一个元素的所有键值作为table的表头
                                Object.keys(data.data.resultSet[0]).map((item, index) => {
                                    //模型管理的表头是否包含

                                    let flag = self.modueleListArray.filter(subItem => {
                                        return subItem.ralaModuleName == item;
                                    });
                                    //如果不包含，则将其push到可拖拽table内
                                    if (flag.length == 0) {
                                        self.InstanceAttribute.push({ attributesName: item });
                                    }
                                });
                            },
                            "other"
                        );
                        //保存原始取得数据源
                        self.detailRelationListArray = data.data.resultSet;
                        //进行首次分页切割
                        self.detailRelationListArrayShow = self.detailRelationListArray.slice(
                            0,
                            self.pageSize
                        );
                        //获取总条数
                        self.totalNumber = self.detailRelationListArray.length;
                        //获取总页数，向上进1，采用math.ceil
                        self.totalPage = Math.ceil(self.totalNumber / self.pageSize);
                    } else {
                        toastr["warning"]("搜索结果不存在");
                    }
                    self.loadingList = "loadingSuccess";
                } else {
                    self.loadingList = "loadingSuccess";
                    self.totalNumber = 0;
                    self.totalPage = 0;
                    toastr["warning"](data.message);
                }
            },
            dataType: "json"
        });
    }
    //获取模型自定义属性排列列
    getOwnColunm(moduleID: number, fn: Function, type: string) {
        let self = this;
        let subData = {
            moduleID: moduleID,
            includeDisabed: true
        };
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "moduleAttributes/getAttributesList.do",
            data: subData,
            success: function (data: any) {
                let subData = {
                    attributesID: ""
                };

                if (data.code == "000000") {
                    if (type == "other") {
                        //除序号默认第一列固定
                        self.fixedColumnIndex.push(data.data[0].attributesName);
                        if (self.selectType == "Equipment_health_status") {
                            //健康状态
                            self.fixedColumnIndex.push("健康状态");
                        } else {
                            if (self.queryType == "ma") {
                                //服务器-MA到期告警
                                self.fixedColumnIndex.push("MA到期时间");
                            } else if (self.queryType == "rk") {
                                //入库查询
                                self.fixedColumnIndex.push("入库变更单号");
                            } else if (self.queryType == "zc") {
                                //资产编号
                                self.fixedColumnIndex.push("资产编号");
                                self.fixedColumnIndex.push("入库日期");
                            } else if (self.queryType == "ck") {
                                //出库单号
                                self.fixedColumnIndex.push("出库变更单号");
                                self.fixedColumnIndex.push("出库日期");
                            }
                        }

                        data.data.map((item: any, index: any) => {
                            self.modueleListArray.push({
                                ralaModuleName: item.attributesName
                            });

                            // if(index>fixedColumnCount){
                            //    self.InstanceAttribute.push({attributesName:item.attributesName})
                            // }else{

                            self.relationshipModuleName.push({
                                ralaModuleName: item.attributesName
                            });
                            // }
                        });

                        fn();
                    } else if (type == "health") {
                        for (let i of data.data) {
                            if (i.attributesName == "健康状态") {
                                subData.attributesID = i.attributesID;
                                break;
                            }
                        }
                        self.getAttributeList(subData);
                    }
                }
            },
            dataType: "json"
        });
    }

    enter(n: string) { }

    dragoverRow(ind: number) {
        event.preventDefault();
    }
    //拖动

    dragRela(ind: number) {
        //起
        this.curRowID = ind;
    }
    dropRela(ind: number) {
        //落
        console.log("drop" + ind);
        //落下时先移除原本行
        let curRow = this.InstanceAttribute.splice(this.curRowID, 1);
        // //再把原本行插入新的位置
        this.InstanceAttribute.splice(ind, 0, curRow[0]);
    }

    // fixedColumn(index: number) {
    //     let ind = this.fixedColumnIndex.indexOf(index)
    //     if (ind > -1) {
    //         this.fixedColumnIndex.splice(ind, 1)
    //     } else {
    //         if (this.fixedColumnIndex.length < this.fixedColumnCount) {
    //             this.fixedColumnIndex.push(index)
    //         } else {
    //             this.fixedColumnIndex.splice(this.fixedColumnCount - 1, 1, index)
    //         }
    //     }
    // }

    fixedColumn(indexStr: any) {
        let ind = this.fixedColumnIndex.indexOf(indexStr);
        if (ind > -1) {
            this.fixedColumnIndex.splice(ind, 1);
        } else {
            if (this.fixedColumnIndex.length < this.fixedColumnCount) {
                this.fixedColumnIndex.push(indexStr);
            } else {
                this.fixedColumnIndex.splice(this.fixedColumnCount - 1, 1, indexStr);
            }
        }
        console.log(this.fixedColumnIndex);
    }
    sortCol: boolean = false;
    sort(name: string, f?: number) {
        // this.sortCol = !this.sortCol
        // if (!f) {
        //     this.detailRelationListArray.sort((a, b): any => {
        //         if (this.sortCol) {
        //             return a[name].localeCompare(b[name])
        //         } else {
        //             return b[name].localeCompare(a[name])
        //         }
        //     })
        // } else {
        //     this.detailRelationListArray.sort((a, b): any => {
        //         if (this.sortCol) {
        //             return a[name]['InstanceName'].localeCompare(b[name]['InstanceName'])
        //         } else {
        //             return b[name]['InstanceName'].localeCompare(a[name]['InstanceName'])
        //         }
        //     })
        // }
    }

    add: boolean = false; //treu为展开， false为折叠
    section: any = {};
    folder(str: string, i: number) {
        if (str == "all") {
            let flag = true;
            this.add = !this.add;
            flag = this.add;
            this.detailRelationListArray.forEach((val, ind) => {
                this.section[ind] = flag;
            });
        } else {
            this.section[i] = !this.section[i];
            let tag = true;
            for (var key in this.section) {
                tag = false;
                if (this.section[key]) {
                    tag = true;
                }
            }
            if (tag) {
                this.add = true;
            }
        }
    }
    // 设备到期change函数
    getCheckquery() {
        if (
            this.queryType == "ma" ||
            this.queryType == "zc" ||
            this.queryType == "ck"
        ) {
            setTimeout(() => {
                console.log($("#test2"));
                laydate.render({
                    elem: "#test2",
                    theme: "#3A88FF",
                    value: ""
                });
                laydate.render({
                    elem: "#test3",
                    theme: "#3A88FF",
                    value: ""
                });
            }, 100);
        }
    }

    //报表类型变化参数
    getCompreheniveType() {
        if (this.selectType == "Equipment_health_status") {
            this.getOwnColunm(82, () => { }, "health");
        }
    }
    //获取健康状态
    getAttributeList(subData: Object) {
        let self = this;
        this.equipStatusArray = [];
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "moduleAttributes/getAttributesOption.do",
            data: subData,
            success: function (data: any) {
                if (data.code == "000000") {
                    self.equipStatusArray = [];
                    let listArray = data.data[0].Value.split(",");

                    listArray.map((item: any) => {
                        let subItem = {
                            label: "",
                            value: ""
                        };
                        subItem.label = item;
                        subItem.value = item;
                        self.equipStatusArray.push(subItem);
                    });
                }
            },
            dataType: "json"
        });
    }
    //导出excle
    exportToexcle() {
        swal(
            {
                title: "确认导出",
                text: "选择是否导出文件",
                type: "warning",
                showCancelButton: true,
                confirmButtonColor: "#DD6B55",
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                closeOnConfirm: true,
                closeOnCancel: true
            },
            (isConfirm: any) => {
                if (isConfirm) {
                    let excelTable: Array<any> = [];

                    for (let i of this.detailRelationListArray) {
                        let excelRow: Object = {};
                        //module name message
                        for (let k of this.relationshipModuleName) {
                            excelRow[k.ralaModuleName] = i[k.ralaModuleName];
                        }
                        //instance message
                        for (let j of this.InstanceAttribute) {
                            excelRow[j.attributesName] = i[j.attributesName];
                        }
                        excelTable.push(excelRow);
                    }
                    //console.log('array',this.detailRelationListArray);
                    this.jsonToSheet(excelTable, "excel.xls");
                    excelTable = [];
                }
            }
        );
    }
    //json转excel方法
    jsonToSheet(json: any[], filename: string): void {
        //gengerate worksheet
        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
        //generate workbook and worhsheet
        const workbook: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
        //save file
        XLSX.writeFile(workbook, filename);
    }

    pageChange(val: number) {
        this.selectPage = val;
        if (val == 1) {
            //分页查询
            this.detailRelationListArrayShow = this.detailRelationListArray.slice(
                0,
                this.pageSize
            );
        } else {
            //进行分页切割
            let prev = this.pageSize * (val - 1),
                next = this.pageSize * val;
            this.detailRelationListArrayShow = [];
            this.detailRelationListArrayShow = this.detailRelationListArray.slice(
                prev,
                next
            );
        }
    }
    goBack() {
        this.back.emit("");
    }
    //判断是否为英文
    isEn(str: string) {
        return new RegExp("^[a-zA-Z]+$").test(str);
    }
    formatDuring(mss: any) {
        let hours = Math.floor(mss / (60 * 60));
        let minutes = Math.floor((mss % (60 * 60)) / (60));
        let sec = Math.floor((mss % (60 * 60)) % (60));
        return hours + "小时" + minutes + "分钟" + sec + "秒";
    }

}

