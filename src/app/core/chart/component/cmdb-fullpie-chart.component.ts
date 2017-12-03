import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs/Observable';
declare var echarts: any;
declare var $: any;

@Component({

    selector: 'Cmdb-fullpie-chart',
    templateUrl: './../view/Cmdb-fullpie-chart.component.html'

})
export class CmdbFullPieChartComponent implements OnInit, AfterViewInit, OnChanges {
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

    @Input()
    mainDatas: Array<any> = []

    jduge: boolean = false

    constructor() {

    }

    ngOnInit() {
        let curThis = this
        window.addEventListener('resize', () => {
            curThis.setOption()
            //curThis.setOption()
            console.log('windowresize')
        })
    }

    ngAfterViewInit() {
        this.chart = echarts.init(document.getElementById(this.id));
        this.setOption();
        let curThis = this
        // setTimeout(function () {

        //     window.onresize = function () {

        //         curThis.setOption()

        //     }

        // }, 200)

    }

    setOption() {
        if (this.chart == null) {
            return;
        }
        this.option = {
            title: {
                text: '配置总数',
                x: 'center'
            },
            tooltip: {
                trigger: 'item',
                formatter: "{b} <br/> {c} ({d}%)",
                position: function (point: any, params: any, dom: any, rectv: any, size: any) {
                    // 固定在顶部
                    return [point[0], '50%'];
                }
            },
            color: ['#037FD6', '#03A9F4'],
            series: [
                {
                    name: '配置总数',
                    type: 'pie',
                    radius: '55%',
                    center: ['50%', '50%'],
                    data: this.mainDatas,
                    label: {
                        normal: {
                            show: false

                        }
                    },
                    labelLine: {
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
        $('canvas:parent').attr('margin', '0 auto')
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