import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import { CmdbTableComponent } from '../../../core/table/component/cmdb-table.component'
import { CmdbGuageComponent } from '../../../core/chart/component/cmdb-guage.component'
import { CmdbPieChartComponent } from '../../../core/chart/component/cmdb-pie-chart.component'
import { CmdbFullPieChartComponent } from '../../../core/chart/component/cmdb-fullpie-chart.component'
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
import { TimelineComponent } from '../../../core/timeline/component/timeline.component'
import { ZorkPagingComponent } from '../../../core/paging/component/zork-paging.component'

declare var $: any;
declare var toastr: any
@Component({
    selector: 'cmdb-store',
    templateUrl: './../view/cmdb-store.component.html',
    styleUrls: ['./style.css']
})
export class CmdbStoreComponent implements OnInit, OnChanges {
    constructor(private CmdbService: CmdbService, private router: Router) { }

    //导航内容
    tabs: Array<any>
    //导航keyword
    keyword: string = ''

    //选中模型分组id
    selectCateID: string = ''
    //选中模型id
    selectModelID: string = ''
    //收缩nav flag
    ulShowFlag: string = ''
    ulShowFlagtype: number = 0;
    //获取第一个moduleID
    firstMID: string = ''

    //传选中模型id给子
    tabInfos: string = ''

    //配置资源占比饼数据
    mainData: Array<any> = []

    //lineCharts图数据
    xDatas: Array<any> = []
    series1s: Array<any> = []
    series2s: Array<any> = []
    title: string = '配置统计'

    //表格数据
    data: Array<any> = []
    //选中rowid name
    selRowID: string = ''
    selRowName: string = ''

    //所有表头字段
    allRow: Array<object> = []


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



    //页面宽度变化传给子
    width: number

    //分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1

    ngOnInit() {
        this.getTree()
        this.getMaintainPie()
        this.getLineCharts()
        this.getData()
        this.ulShowFlagtype == 0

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
                // console.log('ddd' + document.documentElement.clientHeight );
                this.width = (document.documentElement.clientWidth - 225) * 0.15
                console.log(this.width);
            });

    }

    //分页
    pageChange(selectPage: any) {
        this.selectPage = Number(selectPage);
    }

    //取配置资源占比饼数据
    getMaintainPie() {
        let url = 'warehouse/countWarehouseInstance.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.mainData = [
                    { name: '已认领', value: data["data"]['maintain'] },
                    { name: '未认领', value: data["data"]['notMaintain'] }
                ]
            } else {
                toastr["error"](data['message'], '提示：');
            }
        });
    }

    //取第三个图linecharts数据
    getLineCharts() {
        let url = 'warehouse/analyzeObject.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                for (let datas of JSON.parse(data['data'])) {
                    this.xDatas.push(datas['moduleName'])
                    this.series1s.push(datas['instance']['maintain'])
                    this.series2s.push(datas['instance']['notMaintain'])
                }
                console.log(this.xDatas)
                console.log(this.series1s)
                console.log(this.series2s)
            } else {
            }
        });
    }

    //取得表格数据 params:moduleID maintain  keyword advancedSearch
    getData() {
        if (this.tabInfos && this.tabInfos != '') {
            let url = 'warehouse/getWarehouseInstance.do?moduleID=' + this.tabInfos + '&maintain=' + this.maintian + '&pageNum=' + Number(this.selectPage)
            let params = 'keyword=' + this.keywords + '&advancedSearch=' + this.advancedSearch
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    this.keywords = ''
                    this.totalPage = data['data'].pageCount
                    this.curPage = data['data'].curPage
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
                // this.allRow.concat(data['data'])
                // console.log('allrow' + this.allRow)
                for (let i = 0; i < data['data'].length; i++) {
                    this.allRow.push(data['data'][i])
                }
                console.log('allrow' + this.allRow)

            } else {
                toastr["error"](data['message'], '提示：');
            }
        });
    }


    //取得资源管理树数据
    getTree(keyword?: string) {
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        let url = 'module/getModuleLsit.do?keyword=' + this.keyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];
                for (let group of this.tabs) {
                    if (group['Children'] != []) {
                        //获取第一个组下的第一个模型id 第一组下没就找第二组
                        this.tabInfos = group['Children'][0]['moduleID']
                        this.selectModelID = this.tabInfos
                        this.ulShowFlag = group.CategoryID
                        this.selectCateID = group.CategoryID
                        this.getAllRow()
                        break
                    }
                }
                this.keyword = ''
            } else {
                toastr["error"](data['message'], '提示：');
            }
        });
    }
    //切换tab
    tabClick(tabInfos: any, index: any) {
        this.tabInfos = tabInfos
        this.selectPage = 1
        this.getAllRow()
        for (let i in this.tabs) {
            if (this.tabs[i].CategoryID == index) {
                this.selectCateID = index
                for (let j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['moduleID'] == tabInfos) { this.selectModelID = tabInfos }
                }
            }
        }
    }

    //获取模型组列表/根据关键字搜索
    searchModel(keyword?: string) {
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        let url = 'module/getModuleLsit.do?keyword=' + this.keyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];

                this.keyword = ''
            } else {
                toastr["error"](data['message'], '提示：');
            }

        });
    }

    //tab收缩手撸方法 改变选中样式
    toggleTab(index: any) {
        if (this.ulShowFlag == index) {
            if (this.ulShowFlagtype == 0) {
                this.ulShowFlagtype = 1;
            } else {
                this.ulShowFlagtype = 0;
            }
        } else {
            this.ulShowFlag = index
            this.ulShowFlagtype = 0;
        }
        this.selectCateID = index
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
        $('#rowDetail').modal('show')

    }
    //搜索关键字
    keyChange(keyChange: string) {
        this.keywords = keyChange
        this.getData()
    }
    //获取table选中表头
    selTitChange(params: any) {
        if (params.flag == 0) {
            let obj = {}
            for (let tit of params.datas) {
                obj[tit] = ''
            }
            this.advancedSearch = JSON.stringify(obj)
        } else {
            this.advancedSearch = JSON.stringify(params.data)
        }
        this.getData()
    }

    //获取认领过滤选择
    maintChange(maintain: string) {
        this.maintian = maintain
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
        this.getData()
    }



    ngOnChanges() {
        this.getData()
        this.getMaintainPie()
        this.getLineCharts()

        // this.getAllRow()
    }

}

