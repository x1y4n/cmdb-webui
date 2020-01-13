import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, Injectable } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { keysPipe } from '../public.pipe';
import { TimelineComponent } from '../../../core/timeline/component/timeline.component';
import { HtmlPipe } from '../htmlPipe.pipe'
declare var toastr: any;
declare var config: any;
declare var $: any;
declare var swal: any;
declare var layer: any;


@Component({
    selector: 'public',
    templateUrl: './../view/public.component.html',
    styleUrls: ['../view/style.css']
})
@Injectable()
export class PublicComponent implements OnInit, OnChanges {
    //页面的高度自适应
    pageHeight: number
    tabHeight: number

    // 查询关键字
    keyword: string = ''

    // 结果
    result: Array<any> = []
    htmlTxt: string = '<span style="color:red">hahah</span>'

    // 分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 20
    selectPage: number = 1
    totalNumber: number = 1


    //时间轴数据
    timelineData: Array<any> = []

    // 当前实例
    curIns: string = '';


    index: number = -1;
    modalList: any[] = [];
    ids: any[] = [];
    wait: any;
    moduleNumber: any = []

    globalSearch: any;

    //定义一个加载变量
    loading: number = 0;

    constructor(
        private CmdbService: CmdbService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit() {
        this.pageHeight = document.documentElement.clientHeight - 105
        this.tabHeight = document.documentElement.clientHeight - 145
        this.globalSearch = document.body.offsetWidth - 270
        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 105
                this.tabHeight = document.documentElement.clientHeight - 145

                this.globalSearch = document.body.offsetWidth - 270
                // console.log(this.pageHeight);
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
        this.route.queryParams.subscribe((item:any) => {
            this.keyword = item.keywords
            this.index = -1;
            this.queryES()
        })



    }


    showLayer(row: any) {
        var that = this;
        let temp = {
            title: that.insAttrData['名称'],
            Id: row.ID,
            newModInsFlag: 1,
            allRelaGroup: that.allRelaGroup,
            attrGroup: that.attrGroup,
            nextAttrData: that.nextAttrData,
            insAttrData: that.insAttrData,
            InsRela: that.InsRela,
            timelineData: that.timelineData,
            isFade: true,
            isLoadingFinish: false,
        }
        var mlength = that.modalList.length;
        that.ids.push(row.ID);
        that.modalList.push(temp);
        console.log("sss",that.modalList);
        setTimeout(() => {
            layer.open({
                type: 1,
                title: temp.title,
                area: ['1150px', '650px'],
                shade: 0,
                maxmin: true,
                moveOut: true,
                offset: 'auto',
                content: $(`#${row.ID}`),
                zIndex: layer.zIndex,
                success: function (layero: any) {
                    layer.setTop(layero);
                    layer.close(that.wait);
                },
                end: function () {
                    //右上角关闭回调
                    that.modalList.splice(mlength, 1);
                    that.ids.splice(that.ids.indexOf(row.ID), 1);
                },
            });
        }, 1);

    }

    moduleName: string = ""

    chooseModule(index: number, name: string) {
        this.moduleName = name || "";
        this.curPage = this.selectPage = 1
        this.index = index;
        this.queryES(name)
    }

    // 全局搜索查询
    queryES(muduleName?: string) {
        this.loading = 0
        muduleName = muduleName || ""
        let url = 'es/search.do?'
        let params = 'queryItem=' + this.keyword + '&pageNum=' + this.selectPage + '&pageSize=' + this.pageLength + "&moduleName=" + muduleName
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            this.loading = 1;
            if (data.code == '000000') {
                if (!muduleName) {
                    this.moduleNumber = this.transformData(data.data.moduleCount);
                }
                this.result = this.transformhighLight(data.data.resultSet)
                this.curPage = data.data.pageNum
                this.totalPage = data.data.pageCount
                this.totalNumber = data.data.resultCount
            }
        })
    }

    allCount: number = 0;

    //统计全部的实例数
    transformData(obj: any) {
        if (obj !== null && Object.prototype.toString.call(obj) == "[object Object]") {
            let transfoemedData = []
            let all = 0
            for (let key in obj) {
                if (obj.hasOwnProperty(key)) {
                    all += Number(obj[key])
                    transfoemedData.push({
                        moduleName: key,
                        moduleCount: obj[key]
                    })
                }
            }
            this.allCount = all;
            return transfoemedData
        }
    }

    //将返回的实例数据进行过滤，去掉不需要的信息
    filterData() {
        let reg = /^[a-zA-Z]+$/
    }

    // 分页
    pageChange(selectPage: any) {
        if (selectPage != undefined && Number(selectPage) != this.selectPage) {
            this.selectPage = Number(selectPage);
            this.queryES(this.moduleName)
        }
    }

    // 跳转详情
    // showDetail(res: any) {
    //     console.log(res)
    // 查出是实例停在原处弹框 mouduleInstance
    // if (res._TYPE_ == 'mouduleInstance') {
    // this.curIns = res.moduleName
    // this.insDetail.dialog('open')
    // } else if (res._TYPE_ == 'maintainGroup') {
    // // 维护组跳到维护
    // this.router.navigate(['maintain'], { queryParams: { type: 'GS' }, relativeTo: this.route.parent })
    // this.CmdbService.setResult(res)
    // } else if (res._TYPE_ == 'consumeGroup') {
    //     this.router.navigate(['consume'], { queryParams: { type: 'GS' }, relativeTo: this.route.parent })
    //     this.CmdbService.setResult(res)
    // }

    // }

    jump() {
        // this.router.navigate(['maintain'], { queryParams: { type: 'GS' }, relativeTo: this.route.parent })
    }


    ngOnChanges() {

    }


    //点进去
    //第一次双击row子发送的id ModuleInstanceID ModuleName
    ind: number = 0;
    newModInsFlag: number = 1
    insAttrData: any = [];
    nextAttrData: any = []
    isMaintain: any;
    attrGroup: Array<any> = []
    allRelaGroup: any;
    saveAllResult: Array<any> = [];
    InsRela: Array<any> = [];
    selRowName: string = "";
    selRow: any = {}
    saveName: Array<any> = []
    async showDetail(row: any) {
        if (this.ids.indexOf(row.ID) != -1) {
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
        let that = this;
        that.ind = 0
        that.newModInsFlag = 1
        that.selRow = row
        that.isMaintain = row.isUsable
        that.saveAllResult[that.ind] = {}
        that.saveAllResult[that.ind] = {
            insAttrData: '',
            attrData: '',
            InsRela: '',
            timelineData: '',
            allRelaGroup: '',
        };
        let url = 'instance/queryInstance.do?moduleID=' + row.moduleID + '&pageSize=99999&pageNum=1&instanceID=' + row.ID;
        that.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                if (data.data.resultSet.length !== 0) {
                    that.selRowName = data.data.resultSet[0]['名称'];
                    that.insAttrData = data.data.resultSet[0];
                    that.getAttrGroup();
                    //把结果保存
                    that.saveAllResult[that.ind]['insAttrData'] = that.insAttrData;
                    that.saveAllResult[that.ind]['attrData'] = that.getAttrData(row.moduleID);
                    that.saveAllResult[that.ind]['allRelaGroup'] = that.getAllRelaGroup(row.moduleID);
                    that.saveAllResult[that.ind]['timelineData'] = that.getTimeLineData(row.moduleID, row.ID);
                    that.saveName.push(that.selRowName);
                    // this.insDetail.dialog("open")
                    setTimeout(() => {
                        that.showLayer(row);
                    }, 1000);

                } else {
                    toastr["error"]("当前实例不存在", '提示：');
                    layer.close(that.wait);
                }

            }
        });
        let tempins= await this.getInsRela(row.moduleID, row.ID);
        this.saveAllResult[this.ind]['InsRela'] = tempins;
        setTimeout(() => {
            for (let temp of this.modalList) {
                if (temp.Id == row.ID) {
                    temp['InsRela'] = tempins;
                    temp['isLoadingFinish'] = true;
                }
            }
        }, 1000);
    }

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
        this.saveAllResult[this.ind] = {}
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
        let tempins= await this.getInsRela(row.private_ralationshipModuleID, row.private_id);
        setTimeout(() => {
            for (let temp of this.modalList) {
                if (temp.Id == row.private_id) {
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
            Id: row.private_id,
            allRelaGroup: that.allRelaGroup,
            title: row['名称'],
            attrGroup: that.attrGroup,
            insAttrData: that.insAttrData,
            nextAttrData: that.nextAttrData,
            InsRela: that.InsRela,
            newModInsFlag: 1,
            isFade: true,
            timelineData: that.timelineData,
            isLoadingFinish: false,
        });
        console.log(that.modalList);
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
                    that.modalList.splice(mlength, 1);
                    that.ids.splice(that.ids.indexOf(row.private_id), 1);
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
                this.nextAttrData = data.data
                console.log(this.nextAttrData)
                arr[ind]['nextAttrData'] = this.nextAttrData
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
                                ins.thData = [];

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
                                return this.InsRela
                            }
                        })
                    }

                }
            })

        })

    }

    backIns() {
        this.newModInsFlag = 1
        this.ind = this.ind - 1
        this.selRowName = this.saveName[this.ind]
        this.saveName.splice(this.ind + 1, 1)
        this.insAttrData = this.saveAllResult[this.ind]['insAttrData']
        this.timelineData = this.saveAllResult[this.ind]['timelineData']
        this.nextAttrData = this.saveAllResult[this.ind]['nextAttrData']
        this.InsRela = this.saveAllResult[this.ind]['InsRela']
        this.allRelaGroup = this.saveAllResult[this.ind]['allRelaGroup']
        this.saveAllResult.splice(this.ind + 1, 1)
    }

    getStyle(name: string) {
        if (name === '名称') {
            return {
                'max-width': 'fit-content'
            }
        } else {
            return {
                'max-width': '110px'
            }
        }
    }

    //动态时间轴
    fadeShow(modal: any) {
        modal.isFade = !modal.isFade;
    }


    //所选择的维护圈
    selMainID: string = ''

    //选择所属的维护圈子
    chooseGroup(id: string) {
        let url = 'warehouse/setMaintainGroup.do?maintainGroupID=' + id
        let params = 'instanceID=' + this.selRow.InstanceID
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                swal("认领成功", "", "success");
                //提醒父组件重新发请求获取数据
                // this.mainMDiv = false
                this.selRow.InstanceID = ''
                this.selMainID = ''
                // this.getData()
                $('#rowDetail').modal('hide')
            } else {
                swal("认领失败", data.message, "error");
            }
        })
    }

    //获取时间轴数据
    getTimeLineData(moduleID: string, instanceID: string) {
        var curThis = this
        let ind = curThis.ind
        let arr = curThis.saveAllResult
        let url = 'warehouse/getRecord.do?moduleID=' + moduleID + '&instanceID=' + instanceID
        curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                // curThis.timelineData = data.data
                // arr[ind]['timelineData'] = this.timelineData
                // this.saveAllResult = arr

                let timelineDatas = data.data
                curThis.timelineData = []
                timelineDatas.forEach((item: any) => {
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

                arr[ind]['timelineData'] = curThis.timelineData
                this.saveAllResult = arr
                // return data.data

            }
        })
    }

    transformhighLight(res: Array<any>) {
        let tag = '<span style="color: red">' + this.keyword + '</span>';
        let re = new RegExp(this.keyword, 'g');
        let blank;
        if (Array.isArray(res)) {
            for (let item of res) {
                for (let key of Object.keys(item)) {
                    blank = item[key].toString()
                    if (blank.indexOf(this.keyword) > -1 && key.toString() != 'ID' && key.toString() != 'moduleID') {
                        item[key] = blank.replace(re, tag)
                    }
                }
            }
        }
        return res;
    }
}