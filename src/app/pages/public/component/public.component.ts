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

    insDetail: any = {}

    //时间轴数据
    timelineData: Array<any> = []

    // 当前实例
    curIns: string = '';


    index: number = -1;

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
        this.route.queryParams.subscribe(keywords => {
            console.log(keywords.keywords)
            this.keyword = keywords.keywords
            this.index = -1;
            this.queryES()
        })

        let curThis = this
        setTimeout(() => {
            curThis.insDetail = curThis.CmdbService.initDialog($("#insDetail"), curThis)
        }, 100);

        
    }


    showLayer() {
        // this.modalList.push({
        //     modalId: id,
            // allRelaGroup: groupTest,

            // data: dataTest,
            // allInfo: moudleTest,
            // editModuleIns: editModuleInsTest,
            // selOptions: selOptionsTest,
            // selRef: selRefTest,
            // curIndex: 1
        // })

        // setTimeout(() => {
            var that = this;
            layer.open({
                type: 1,
                title:' ',
                area: ['958px', '566px'],
                shade: 0,
                maxmin: true,
                moveOut: true,
                offset: 'auto',
                content: $(`#insDetail`),

                // btn: ['继续弹出', '全部关闭'], 
                yes: function () {
                    $(that).click();
                },
                btn2: function () {
                    // layer.closeAll();
                },

                zIndex: layer.zIndex,
                success: function (layero: any) {
                    layer.setTop(layero);
                }
            });
        // })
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
                if(!muduleName) {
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
        if(obj !== null && Object.prototype.toString.call(obj) == "[object Object]") {
            let transfoemedData = []
            let all = 0
            for( let key in obj) {
                if(obj.hasOwnProperty(key)) {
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
    allTh: any = {}
    selRowName: string = "";
    selRow: any = {}
    saveName: Array<any> = []
    showDetail(row: any) {
        this.ind = 0
        this.newModInsFlag = 1
        this.selRow = row
        this.isMaintain = row.isUsable
        this.saveAllResult[this.ind] = {}
        this.saveAllResult[this.ind] = {
            insAttrData: '',
            attrData: '',
            InsRela: '',
            timelineData: '',
            allRelaGroup: '',
        };
        let url = 'instance/queryInstance.do?moduleID=' + row.moduleID + '&pageSize=99999&pageNum=1&instanceID=' + row.ID;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                if(data.data.resultSet.length !== 0) {
                    this.selRowName = data.data.resultSet[0]['名称'];
                    this.insAttrData = data.data.resultSet[0];
                    this.getAttrGroup();
                    //把结果保存
                    this.saveAllResult[this.ind]['insAttrData'] = this.insAttrData;
                    this.saveAllResult[this.ind]['attrData'] = this.getAttrData(row.moduleID);
                    this.saveAllResult[this.ind]['allRelaGroup'] = this.getAllRelaGroup(row.moduleID);
                    this.saveAllResult[this.ind]['timelineData'] = this.getTimeLineData(row.moduleID, row.ID);
                    this.saveAllResult[this.ind]['InsRela'] = this.getInsRela(row.moduleID, row.ID);
                    this.saveName.push(this.selRowName);
                    
                    // this.insDetail.dialog("open")
                    this.showLayer()
                } else {
                    toastr["error"]("当前实例不存在", '提示：');
                }
                
            }
        });
    }

    

    //从第二次开始 row private_ralationshipModuleID 名称
    showDetails(row: any) {
        this.newModInsFlag = 1
        this.ind += 1
        this.insAttrData = row
        this.isMaintain = row.isUsable
        this.saveAllResult[this.ind] = {}
        this.saveAllResult[this.ind] = {
            insAttrData: '',
            nextAttrData: '',
            InsRela: '',
            timelineData: '',
            allRelaGroup: '',
        }
        this.selRowName = row['名称'];
        this.saveName.push(this.selRowName);
        this.saveAllResult[this.ind]['insAttrData'] = row;
        this.getAttrData(row.private_ralationshipModuleID);
        this.getAllRelaGroup(row.private_ralationshipModuleID)
        this.getInsRela(row.private_ralationshipModuleID, row.private_id)
        this.getTimeLineData(row.private_ralationshipModuleID, row.private_id)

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
                            // this.allTh[ins.ralationshipModuleID] = ins.thData
                            // console.log(this.allTh)
                            this.InsRela = insRela
                            arr[ind]['InsRela'] = this.InsRela
                            this.saveAllResult = arr
                            return this.InsRela
                        }
                    })
                }

            }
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
    isFade: boolean = true
    fadeShow() {
        this.isFade = !this.isFade;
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
        let ind = this.ind
        let arr = this.saveAllResult
        let url = 'warehouse/getRecord.do?moduleID=' + moduleID + '&instanceID=' + instanceID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.timelineData = data.data
                arr[ind]['timelineData'] = this.timelineData
                this.saveAllResult = arr
                // return data.data

            }
        })
    }

    transformhighLight(res: Array<any>) {
        let tag = '<span style="color: red">' + this.keyword + '</span>';
        let re = new RegExp(this.keyword, 'g');
        let blank;
        if(Array.isArray(res)) {
            for(let item of res) {
                for(let key of Object.keys(item)) {
                    blank = item[key].toString()
                    if(blank.indexOf(this.keyword) > -1) {
                        item[key] = blank.replace(re, tag)
                    }
                }
            }
        }
        return res;
    }
}