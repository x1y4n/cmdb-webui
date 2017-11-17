import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { CmdbTableComponent } from '../../../core/table/component/cmdb-table.component'
import { CmdbGuageComponent } from '../../../core/chart/component/cmdb-guage.component'
import { CmdbPieChartComponent } from '../../../core/chart/component/cmdb-pie-chart.component'
import { CmdbFullPieChartComponent } from '../../../core/chart/component/cmdb-fullpie-chart.component'
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
import { TimelineComponent } from '../../../core/timeline/component/timeline.component'

declare var $: any;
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
    ulShowFlag: number
    ulShowFlagtype: number = 1;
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
    data: any = []
    //选中rowid
    selRowID: string = ''

    //所有表头字段
    allRow: Array<any> = []

    //认领flag
    maintian: string = '0'
    //table关键字搜索
    keywords: string = ''
    //高级搜索
    advancedSearch: any = {}

    ngOnInit() {
        this.getTree()
        this.getMaintainPie()
        this.getLineCharts()
        this.getData()

    }

    //取配置资源占比饼数据
    getMaintainPie() {
        let url = 'warehouse/countWarehouseInstance.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.mainData = [
                    { name: '已配置', value: data["data"]['maintain'] },
                    { name: '未配置', value: data["data"]['notMaintain'] }
                ]
            } else {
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
        let url = 'warehouse/getWarehouseInstance.do?moduleID=' + this.tabInfos + '&maintain=' + this.maintian
        let params = 'keyword=' + this.keywords + '&advancedSearch=' + this.advancedSearch
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data["code"] == "000000") {
                this.keywords = ''
                this.data = data['data']
            } else {
            }
        });
    }

    //取得所有表头给子组件
    getAllRow() {
        let url = 'warehouse/getWarehouseInstanceAttributes.do?moduleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.allRow = data['data']

            } else {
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
                        this.getAllRow()
                        break
                    } 
                }
                this.keyword = ''
            } else {

            }
        });
    }
    //切换tab
    tabClick(tabInfos: any, index: any) {
        this.tabInfos = tabInfos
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
    showDetail(id: string) {
        this.selRowID = id
        console.log(this.selRowID)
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
            for (let tit of params.data) {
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

    ngOnChanges() {
        // this.getAllRow()
    }

}

