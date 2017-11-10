import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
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

    @Input()
    height: number = 300

    @Input()
    data: any

    @Input()
    title: string

    jduge: boolean = false

    constructor() {

    }

    ngOnInit() {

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
                text: '配置总数',
                x: 'center'
            },
            tooltip: {
                trigger: 'item',
                formatter: "{a} <br/>{b} : {c} ({d}%)"
            },
            color: ['#037FD6', '#03A9F4'],
            series: [
                {
                    name: '配置总数',
                    type: 'pie',
                    radius: '55%',
                    center: ['50%', '40%'],

                    data: [
                        { value: 20, name: '已认领' },
                        { value: 8, name: '未认领' },
                    ],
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
        //     this.judge(changes['data'].currentValue)
        //     this.setOption();
        // }
    }
}