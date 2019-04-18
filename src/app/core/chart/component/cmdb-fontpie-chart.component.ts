import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../service/cmdb-service.service';
declare var echarts: any;
declare var $: any;
// const pData =[
//     {name: "手机开户系统", value: 1},
//     {name: "国泰君安君弘系统", value: 514},
//     {name: "锐智系统", value: 14},
//     {name: "蓝鲸发现", value: 21},
//     {name: "用户中心", value: 121},
//     {name: "手机开户系统2", value: 1},
//     {name: "国泰君安君弘系统2", value: 514},
//     {name: "锐智系统2", value: 14},
//     {name: "蓝鲸发现2", value: 21},
//     {name: "用户中心2", value: 121},
//     {name: "手机开户系统3", value: 1},
//     {name: "国泰君安君弘系统3", value: 514},
//     {name: "锐智系统3", value: 14},
//     {name: "蓝鲸发现3", value: 21},
//     {name: "用户中心3", value: 121},
//     {name: "手机开户系统4", value: 1},
//     {name: "国泰君安君弘系统4", value: 514},
// ]
// const aData =["手机开户系统", "国泰君安君弘系统", "锐智系统", "蓝鲸发现", "用户中心",
// "手机开户系统2", "国泰君安君弘系统2", "锐智系统2", "蓝鲸发现2", "用户中心2",
// "手机开户系统3",
//  "国泰君安君弘系统3", "锐智系统3", "蓝鲸发现3", "用户中心3","手机开户系统4", "国泰君安君弘系统4",
// ]
@Component({

    selector: 'Cmdb-fontpie-chart',
    templateUrl: './../view/cmdb-fontpie-chart.component.html'

})
export class CmdbFontPieChartComponent implements OnInit, AfterViewInit, OnChanges {
    id = Math.random().toString();

    chart: any

    option: any

    @Input()
    value: number = 65
    //页面变化时候宽度
    // @Input()
    // width: number

    @Input()
    data: any

    @Input()
    title: string

    //表line类型名
    @Input()
    legends: Array<any> = []

    @Input()
    pData: Array<any> = []
    @Input()
    aData: Array<any> = []



    jduge: boolean = false

    constructor(private CmdbService: CmdbService) {

    }

    ngOnInit() {
        let curThis = this
        window.addEventListener('resize', () => {
            curThis.chart.resize()
            //curThis.setOption()
            // console.log('windowresize')
        })
        // let curThis = this

        // window.onresize = function () {
        //     curThis.chart.resize()
        // }

        this.CmdbService.getSize().subscribe(size => {
            this.chart.resize()
        })

    }

    ngAfterViewInit() {
        this.chart = echarts.init(document.getElementById(this.id));
        this.setOption();


    }



    setOption() {
        if (this.chart == null) {
            return;
        }
        this.option = {
            title: {
                text: '自动发现统计',
                x: 'center'
            },
            tooltip: {
                trigger: 'item',
                formatter: "{a} <br/>{b} : {c} ({d}%)",
                position: function (point: any, params: any, dom: any, rectv: any, size: any) {
                    // 固定在顶部
                    return [point[0], '50%'];
                }
            },

            legend: {
                orient: 'virtical',
                x: 'left',
                y: 'bottom',
                data: this.aData,
            },
            color: ['#037FD6', '#F38A7C', '#E066FF', '#C0FF3E', '#7EC0EE','#fd403a', '#fe8204', '#fcf101', '#2cbf33', '#c2bd26'],

            toolbox: {
                showTitle: 0,
                show: !0,
                feature: {
                    restore: {
                        show: !0,
                        showTitle: 0
                    },
                    saveAsImage: {
                        show: !0,
                        showTitle: 0
                    }
                }
            },
            calculable: 0,
            series: [
                {
                    name: "",
                    type: 'pie',
                    radius: '55%',
                    center: this.pData.length > 10 ? (this.pData.length > 14 ? ['80%', '50%']: ['60%', '50%']): ['50%', '50%'],
                    data: this.pData,


                    label: {
                        textStyle: {
                            color: 'rgba(255, 255, 255, 0.3)'
                        },
                        normal: {
                            show: false

                        }
                    },
                    labelLine: {
                        lineStyle: {
                            color: 'rgba(255, 255, 255, 0.3)'
                        },
                        normal: {
                            show: false
                        }
                    },


                    itemStyle: {
                        emphasis: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        }
                    }
                }
            ]
        };

        this.chart.setOption(this.option);
        // $('canvas:parent').attr('margin', '0 auto')
    }



    // judge(data: any) {
    //     if (data && data.length > 0) {
    //         this.jduge = false
    //         this.data = data
    //     } else {
    //         this.jduge = true
    //         this.data = [{ value: 0, name: '暂无告警信息' }]
    //     }
    // }
    ngOnChanges(changes: SimpleChanges) {
        // if (changes['data'].currentValue != changes['data'].previousValue) {
        // this.judge(changes['data'].currentValue)
        this.setOption();

        // }
    }
}