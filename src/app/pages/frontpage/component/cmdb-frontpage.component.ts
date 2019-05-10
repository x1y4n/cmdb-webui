import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, enableProdMode, ComponentFactoryResolver } from '@angular/core';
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
declare var toastr: any;
declare var config: any;
declare var swal: any;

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
    chartDate: Array<any> = []

    //配置趋势数据
    legend: Array<any> = ["主机", "服务器", "应用系统"]
    series3s: Array<any> = []

    //自动发现
    series4s:Array<any> = []
    series5s:Array<any> = []
    
    

    //配置总数
    all: string = ''

    //上传完后发送标记给父刷新table
    @Output()
    uploadFlag: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    anyPcSelect: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    anyHostSelect: EventEmitter<any> = new EventEmitter<any>()

    //今日入库
    today: string = ''
    
    //空白率
    blankRate: string = ''

    //自动发现率
    automationRate: string = ''

    //配置动态
    tableDatas: Array<any> = []

    data1: Array<any> = []
    data2: Array<any> = []
    //部分待认领
    typedatas: Array<any> = []

    pcCount: number
    hostCount: number
    appSubSystemCount: number
    total: number
    agentInstall: number = 0
    agentOnline: number = 0

    //pc待认领
    pcDatas: Array<any> = []

    //host待认领
    hostDatas: Array<any> = []

    //切换tab页面
    show: number = 2; //初始化为ci页面

    showChangeLabelDiv: number

    //pc全选
    allPcCheck: boolean = false

    //Host全选
    allHostCheck: boolean = false

    isOpenAppSys: boolean = false;

    //选中的认领id
    selmtID: Array<any> = []

     //所选维护组id
     selMainID: string = ''
     autoTime: string = ""
     

    //所属维护组为多个时
    mainMGroup: Array<any> = []

    // height: number

    ngOnInit() {
        this.getMaintainPie()
        this.getLineCharts()
        this.getLineCharts2()
        this.getFontPieCharts()
        this.getDashChart()
        this.getAutoTime()
        this.getTables()
        this.getTable()
   
        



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
                let chartDate = []
                // for(let i =0;i<=29;i++){
                    chartDate.push(data['data'][29])
                    chartDate.push(data['data'][18])
                    chartDate.push(data['data'][32])
                    chartDate.push(data['data'][37])
                    chartDate.push(data['data'][34])
                    chartDate.push(data['data'][39])
                    chartDate.push(data['data'][16])
                    chartDate.push(data['data'][13])
                    chartDate.push(data['data'][37])
                    chartDate.push(data['data'][8])
                    chartDate.push(data['data'][0])
                    chartDate.push(data['data'][25])
                    chartDate.push(data['data'][3])
                    chartDate.push(data['data'][26])
                    chartDate.push(data['data'][19])
                // }
                this.chartDate = chartDate;
               
                console.log(this.chartDate)
                for (let datas of chartDate) {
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
                console.log(this.series3s)
            }
        });
        
    }

    //获取自动化饼图
    getFontPieCharts(){
        let url = 'warehouse/countAutoFind.do'
        this.CmdbService.postDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.series4s = data.data

                this.series4s.forEach((item: any) =>{
                    const pie = item.name
                    this.series5s.push(pie)
                })
                console.log(this.series5s)

            } else {
        }
            console.log("饼图")
            console.log(this.series4s)

        });
        
    }

    

    //获取配置总数 今日入库 仪表盘
    getDashChart() {
        let url = 'warehouse/getConfigCount.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.all = data.data.all
                this.today = data.data.today
                this.blankRate = data.data.blankRate
                this.automationRate = data.data.automationRate
                this.hostCount = data.data.hostCount
                this.pcCount = data.data.pcCount
                this.appSubSystemCount = data.data.appSubSystemCount
                this.agentInstall = data.data.autoFindAgentCount 
                this.agentOnline = data.data.autoFindAgentOnlineCount
            } else {
            }
        });
    }
        //获取自动发现时间
        getAutoTime() {
            let url = 'warehouse/getAutofindTime.do'
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.autoTime = data.data.time;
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

    shareModal(res: string ){
       $("#shareModal").modal('show')
       if(res =='PC服务器'){
        this.show = 1
       }else{
        this.show = 2
       }
    }

    //获取部分待认领
    getTable() {
        let url = 'warehouse/oneShouldClaim.do?'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                var curThis = this
                curThis.typedatas = []
               let datas = data['data']
               if(datas){
                   if(datas.pc && datas.pc.resultSet && datas.pc.resultSet.length > 0){
                       datas.pc.resultSet.forEach((item: any)=>{
                        const pcItem = {'name':item.名称, 'type':item.类型,'time':item.时间, 'person':item.人员, 'ciCode':item.ciCode}
                        curThis.typedatas.push(pcItem)
                       })
                   }
                   if(datas.host && datas.host.resultSet && datas.host.resultSet.length > 0){
                       datas.host.resultSet.forEach((item: any) =>{
                        const hostItem = {'name':item.名称, 'type':item.类型,'time':item.时间, 'person':item.人员, 'ciCode':item.ciCode}
                        curThis.typedatas.push(hostItem)
                      })
                   }
               }
              this.total = datas.pc.rowCount + datas.host.rowCount
              console.log("woshizuihaode")
              console.log(this.total)
               console.log(curThis.typedatas);

            } else {
            }
        });
    }


    



    ngOnChanges() {
        this.getMaintainPie()
        this.getLineCharts()
        this.getLineCharts2()
        this.getFontPieCharts()
        this.getDashChart()
        this.getTables()
        this.getTable()
       
        
    }

}

