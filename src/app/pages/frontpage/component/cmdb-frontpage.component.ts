import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, enableProdMode } from '@angular/core';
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
import { CmdbLineComponent } from '../../../core/chart/component/cmdb-line-chart.component'
import { CmdbDashboardComponent } from '../../../core/chart/component/cmdb-dashboard.component'

enableProdMode();

declare var $: any;
declare var toastr: any
@Component({
    selector: 'front-page',
    templateUrl: './../view/cmdb-frontpage.component.html',
    styleUrls: ['./style.css']
})
export class CmdbFrontPageComponent implements OnInit, OnChanges {
    constructor(private CmdbService: CmdbService, private router: Router) { }


    //配置资源占比饼数据
    mainData: Array<any> = []

    //配置统计图数据
    xDatas: Array<any> = []
    series1s: Array<any> = []
    series2s: Array<any> = []

    //配置趋势数据
    legend: Array<any> = ["主机", "服务器", "应用系统"]
    series3s: Array<any> = []

    //配置总数
    all: string = ''

    //今日入库
    today: string = ''

    //配置动态
    tableDatas: Array<any> = []

    // height: number

    ngOnInit() {
        this.getMaintainPie()
        this.getLineCharts()
        this.getLineCharts2()
        this.getDashChart()
        this.getTables()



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


        // Observable.fromEvent(window, 'resize')
        //     .debounceTime(100) // 以免频繁处理
        //     .subscribe((event) => {
        //         // 这里处理页面变化时的操作
        //         // console.log('ddd' + document.documentElement.clientHeight );
        //         // this.height = document.documentElement.clientHeight * 0.4
        //     });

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

    //取第配置统计数据
    getLineCharts() {
        let url = 'warehouse/analyzeObject.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                let xDatas = []
                let series1s = []
                let series2s = []
                for (let datas of data['data']) {
                    xDatas.push(datas['moduleName'])
                    series1s.push(datas['instance']['maintain'])
                    series2s.push(datas['instance']['notMaintain'])
                }
                this.xDatas = xDatas;
                this.series1s = series1s;
                this.series2s = series2s;
                console.log(this.xDatas)
                console.log(this.series1s)
                console.log(this.series2s)
            } else {
            }
        });
    }

    //获取配置趋势数据 折线图
    getLineCharts2() {
        let url = 'warehouse/getConfigTrend.do'
        let param = 'typeName=' + JSON.stringify(this.legend)
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data["code"] == "000000") {
                this.series3s = data.data
            } else {
            }
        });
    }

    //获取配置总数 今日入库 仪表盘
    getDashChart() {
        let url = 'warehouse/getConfigCount.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.all = data.data.all
                this.today = data.data.today
            } else {
            }
        });
    }

    //获取配置动态
    getTables() {
        let url = 'warehouse/getLastestConfigRecord.do?size=8'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tableDatas = data.data
                for (let row of data.data) {
                    if (row.description.charAt(row.description.length - 1) == '，') {
                        row.description = row.description.substr(0, row.description.length - 1);
                    }

                }
            } else {
            }
        });
    }




    ngOnChanges() {
        this.getMaintainPie()
        this.getLineCharts()
        this.getLineCharts2()
        this.getDashChart()
        this.getTables()
    }

}

