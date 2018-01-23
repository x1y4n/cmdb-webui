import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../service/cmdb-service.service';

declare var $: any;
declare var echarts: any;

@Component({

    selector: 'Cmdb-line',
    templateUrl: './../view/cmdb-line.component.html'
})
export class CmdbLineComponent implements OnInit, AfterViewInit, OnChanges {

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
				text: "Weekly Weather",
				subtext: "Lorem ipsum"
			},
			tooltip: {
				trigger: "axis"
			},
			legend: {
				data: ["High", "Low"]
			},
			toolbox: {
				show: !0,
				feature: {
					mark: {
						show: !0
					},
					dataView: {
						show: !0,
						readOnly: !1
					},
					magicType: {
						show: !0,
						type: ["line", "bar"]
					},
					restore: {
						show: !0
					},
					saveAsImage: {
						show: !0
					}
				}
			},
			calculable: !0,
			xAxis: [{
					type: "category",
					boundaryGap: !1,
					data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
				}
			],
			yAxis: [{
					type: "value",
					axisLabel: {
						formatter: "{value} °C"
					}
				}
			],
			series: [{
					name: "High",
					type: "line",
					data: [11, 11, 15, 13, 12, 13, 10],
					markPoint: {
						data: [{
								type: "max",
								name: "Max"
							}, {
								type: "min",
								name: "Min"
							}
						]
					},
					markLine: {
						data: [{
								type: "average",
								name: "Mean"
							}
						]
					}
				}, {
					name: "Low",
					type: "line",
					data: [1, -2, 2, 5, 3, 2, 0],
					markPoint: {
						data: [{
								name: "Lowest",
								value: -2,
								xAxis: 1,
								yAxis: -1.5
							}
						]
					},
					markLine: {
						data: [{
								type: "average",
								name: "Mean"
							}
						]
					}
				}
			]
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