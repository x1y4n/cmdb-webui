import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../service/cmdb-service.service';

declare var $: any;
declare var echarts: any;

@Component({

    selector: 'Cmdb-guage',
    templateUrl: './../view/Cmdb-guage.component.html'
})
export class CmdbGuageComponent implements OnInit, AfterViewInit, OnChanges {

    @Input()
    title: string = ''

    @Input()
    category: any

    data: any

    id = Math.random().toString(); //生成可以唯一表示当前dom的id


    myChart: any //chart

    option: any //chart option

    initFinished: boolean = false;

    //x数据名
    @Input()
    xData: Array<any> = []

    //series1数据
    @Input()
    series1: Array<any> = []
    //series2数据
    @Input()
    series2: Array<any> = []

    constructor(private CmdbService: CmdbService) {

    }



    ngAfterViewInit() {
        var curThis = this
        curThis.myChart = echarts.init(document.getElementById(this.id));
        //指定图表的配置项和数据

        // setTimeout(() => {
        this.initChart()
        // }, 1000);
        // window.addEventListener('resize', () => {
        //     // this.initChart()
        // })

    }
    initChart() {
        var curThis = this
        if (this.myChart == null) {
            // this.setOption();
            return;
        }
        this.option = {
            title: {
                text: this.title
            },
            tooltip: {
                trigger: 'axis'
            },
            legend: {
                data: ['已认领', '未认领']
            },
            grid: {
                left: '1%',
                right: '1%',
                bottom: '3%',
                top: this.title == '' ? '5%' : '20%',
                // top: '8%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: this.xData,
                axisLabel: {
                    rotate: 20,
                    interval: 0
                }
            },
            yAxis: {
                type: 'value'
            },
            // series: this.data
            series: [{
                name: '已认领',
                type: 'bar',
                legendHoverLink: true,
                stack: '1',
                barMaxWidth: 60,//最大宽度
                data: this.series1,
                itemStyle: {
                    normal: {
                        color: '#037FD6'
                    }
                }
            }, {
                name: '未认领',
                type: 'bar',
                legendHoverLink: true,
                stack: '1',
                barMaxWidth: 60,//最大宽度                
                data: this.series2,
                itemStyle: {
                    normal: {
                        color: '#03A9F4'
                    }
                }
            }]
        }

        curThis.myChart.setOption(this.option);
        this.initFinished = true;

    }




    ngOnInit() {
        let curThis = this
        window.onresize = function () {
            curThis.myChart.resize()
        }
        this.CmdbService.getSize().subscribe(size => {
            this.myChart.resize()
        })
    }
    ngOnChanges(changes: SimpleChanges) {
        console.log(this.series1)
        // setTimeout(() => {
        this.initChart()
        // }, 3000);
        // this.initChart()

    }

    // Changes(changes: SimpleChanges) {
    //     // if (changes['value'].currentValue != changes['value'].previousValue) {
    //     //     if (this.option) {
    //     this.myChart.setOption(this.option);
    //     //         this.option.series[0].data[0].value = this.value;
    //     //     }
    //     // }
    // }

}