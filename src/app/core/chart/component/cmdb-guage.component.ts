import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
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


    private myChart: any //chart

    private option: any //chart option

    initFinished: boolean = false;



    constructor() {

    }

    ngAfterViewInit() {
        this.myChart = echarts.init(document.getElementById(this.id));
        //指定图表的配置项和数据

        this.initChart();
        let _this = this;
        window.addEventListener('resize', () => {
            // _this.setOption();
        })

    }
    initChart() {
        if (this.initFinished) {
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
                bottom: '15%',
                top: this.title == '' ? '5%' : '20%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: ['应用', '服务器', '联盟广告', '视频广告', '搜索引擎', '百度', '谷歌', '必应']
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
                data: [150, 232, 201, 154, 190, 330, 410],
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
                data: [60, 72, 71, 74, 190, 130, 110],
                itemStyle: {
                    normal: {
                        color: '#03A9F4'
                    }
                }
            }];
        }

        // if (this.dataMax != null) {
        //     this.option.yAxis['max'] = this.dataMax;
        // }
        // if (this.top0) {
        //     this.option.grid['top'] = 'top';
        // }
        // this.setDataZoom();
        this.myChart.setOption(this.option);
        this.initFinished = true;

    }

    // setOption() {
    //     this.myChart.setOption({
    //         series: this.data,
    //         xAxis: {
    //             type: 'category',
    //             splitLine: {
    //                 show: false
    //             },
    //             axisTick: {
    //                 show: this.showAxisTick
    //             },
    //             axisLabel: {
    //                 show: this.showAxisLabel
    //             },
    //             axisLine: {
    //                 show: this.showAxisLine
    //             },
    //             data: this.xAxis
    //         }
    //     })
    // }



    ngOnInit() {

    }
    ngOnChanges(changes: SimpleChanges) {

    }

    // Changes(changes: SimpleChanges) {
    // if (changes['value'].currentValue != changes['value'].previousValue) {
    //     if (this.option) {
    //         this.option.series[0].data[0].value = this.value;
    //         this.myChart.setOption(this.option);
    //     }
    // }
    // }

}