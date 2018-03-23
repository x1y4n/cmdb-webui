import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../service/cmdb-service.service';
declare var $: any;
declare var echarts: any;

@Component({

    selector: 'Cmdb-line-chart',
    templateUrl: './../view/cmdb-line-chart.component.html'
})
export class CmdbLineComponent implements OnInit, AfterViewInit, OnChanges {

    @Input()
    title: string = ''

    id = Math.random().toString(); //生成可以唯一表示当前dom的id


    myChart: any //chart

    option: any //chart option

    initFinished: boolean = false;

    //x数据名
    xData: Array<any> = []

    //表line类型名
    @Input()
    legend: Array<any> = []

    //所有数据
    @Input()
    datas: Array<any> = []
    series: Array<any> = []

    //是否选择
    selected: any = {}

    colors: Array<any> = ['#CF3B36', '#36A0CF', '#3C36CF']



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
                text: "配置趋势",
                padding: [0, 0, 0, 10]
            },
            tooltip: {
                trigger: "axis"
            },
            legend: {
                data: this.legend,
                selected: this.selected
            },
            grid: {
                left: '5%',
                right: '2%',
                bottom: '15%',
                top: '22%',
            },
            dataZoom: [
                {
                    type: 'slider',
                    show: true,
                    xAxisIndex: [0],
                    start: 75,
                    end: 100
                },
                {
                    type: 'inside',
                    xAxisIndex: [0],
                    start: 75,
                    end: 100
                },
            ],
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
            calculable: !0,
            xAxis: [{
                type: "category",
                boundaryGap: !1,
                data: this.xData,
                // name: '日期/天',
                nameLocation: 'middle',
                nameGap: 20
            }
            ],
            yAxis: [{
                type: "value",
                offset:'-5',
                // name: '数量/个',
                nameLocation: 'end',
                nameGap: 40,
                axisLabel: {
                    formatter: "{value}",
                    rotate: 40,
                    interval: 0
                },
                nameRotate: 90,
                splitLine: {
                    lineStyle: {
                        type: 'dotted'
                    }
                }
            }
            ],
            series: this.series
        }

        // let ecConfig = require('echarts/config');
        // curThis.myChart.on(ecConfig.EVENT.MAP_SELECTED, function (param: any) {
        //     var selected = param.selected;
        // })


        // curThis.myChart.on('legendselectchanged', function () {
        //     let arr: Array<any> = []
        //     for (let len of curThis.legend) {
        //         arr.push(curThis.option.legend.selected[len])
        //     }
        //     // curThis.option.legend.selected.
        //     if (arr.indexOf(true) == -1) {
        //         curThis.option.legend.selected[curThis.legend[0]] = true
        //         curThis.myChart.clear()
        //         curThis.myChart.setOption(this.option);
        //     }
        // })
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

    //处理数据
    sortData(data: any) {
        let obj = {}
        let seriess = []
        for (let i = 0; i < this.legend.length; i++) {
            obj = {
                name: this.legend[i],
                type: "line",
                data: data['datas'][i][this.legend[i]],
                smooth: true,
                showSymbol: false,
                itemStyle: {
                    normal: {
                        color: this.colors[i]
                    }
                },
            }
            seriess.push(obj)
        }
        this.series = seriess
        this.xData = data.time
    }

    ngOnChanges(changes: SimpleChanges) {
        if (this.datas.length == 0) {
            return
        } else {
            this.sortData(this.datas)
        }
        for (let len of this.legend) {
            this.selected[len] = true
        }
        this.initChart()
    }

}