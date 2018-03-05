import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../service/cmdb-service.service';

declare var $: any;
declare var echarts: any;

@Component({

    selector: 'Cmdb-guage',
    templateUrl: './../view/cmdb-guage.component.html'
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

    // @Input()
    // height: number

    constructor(private CmdbService: CmdbService) {

    }



    ngAfterViewInit() {
        var curThis = this
        curThis.myChart = echarts.init(document.getElementById(this.id));
        //指定图表的配置项和数据


        this.initChart()

    }
    initChart() {
        var curThis = this
        if (this.myChart == null) {
            // this.setOption();
            return;
        }
        this.option = {
            tooltip: {
                trigger: "axis"
            },
            title: {
                text: "配置统计",
                padding: [0, 0, 0, 10]
            },
            legend: {
                data: ['已认领', '未认领'],
                // selectedMode: false
            },
            grid: {
                left: '1%',
                right: '1%',
                bottom: '3%',
                top: this.title == '' ? '5%' : '26%',
                // top: '8%',
                containLabel: true
            },
            toolbox: {
                show: !0,
                showTitle: 0,
                feature: {
                    mark: {
                        show: 0
                    },
                    dataView: {
                        show: 0,
                        readOnly: !1
                    },
                    magicType: {
                        show: 0,
                    },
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
            calculable: !0,
            xAxis: {
                type: 'category',
                data: this.xData,
                axisLabel: {
                    rotate: 20,
                    interval: 0
                }
            },
            yAxis: {
                type: 'value',
                splitLine: {
                    lineStyle: {
                        type: 'dotted'
                    }
                }
            },
            dataZoom: [
                {
                    type: 'inside'
                }
            ],
            series: [{
                name: '已认领',
                type: 'bar',
                legendHoverLink: true,
                stack: '1',
                barMinWidth: 36, // 最大宽度
                barCategoryGap: '40%',
                data: this.series1,
                itemStyle: {
                    normal: {
                        color: '#4074F1'
                    }
                }
            }, {
                name: '未认领',
                type: 'bar',
                legendHoverLink: true,
                stack: '1',
                barMaxWidth: 60, // 最大宽度                
                data: this.series2,
                itemStyle: {
                    normal: {
                        color: '#EE4CAD'
                    }
                }
            }]
        };

        curThis.myChart.setOption(this.option);
        this.initFinished = true;

    }




    ngOnInit() {
        let curThis = this
        // window.onresize = function () {
        //     curThis.myChart.resize()
        // }
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                curThis.myChart.resize()
            });
        this.CmdbService.getSize().subscribe(size => {
            this.myChart.resize()
        })
    }
    ngOnChanges(changes: SimpleChanges) {
        console.log(this.series1)
        this.initChart()


    }


}