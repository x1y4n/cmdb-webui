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

    //传选中模型id给子
    tabInfos: string = ''

    //配置资源占比饼数据
    mainData: Array<any> = []

    //lineCharts图数据
    xData: Array<any> = []
    series1: Array<any> = []
    series2: Array<any> = []
    //选中rowid
    selRowID: string = ''

    ngOnInit() {
        this.getTree()
        this.getMaintainPie()
        this.getLineCharts()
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
                    this.xData.push(datas['moduleName'])
                    this.series1.push(datas['instance']['maintain'])
                    this.series2.push(datas['instance']['notMaintain'])
                }
                console.log(this.xData)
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
                this.keyword = ''
            } else {

            }
        });
    }
    //切换tab发送给父 改变选中样式
    tabClick(tabInfos: any, index: any) {
        this.tabInfos = tabInfos
        for (let i in this.tabs) {
            if (this.tabs[i].CategoryID == index) {
                this.selectCateID = index
                for (let j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['moduleID'] == tabInfos) { this.selectModelID = tabInfos }
                }
            }
        }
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

    ngOnChanges() {

    }

}

