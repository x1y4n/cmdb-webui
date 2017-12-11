import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CmdbService } from '../../service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';

declare var echarts: any;
@Component({

    selector: 'Cmdb-pie-chart',
    templateUrl: './../view/Cmdb-pie-chart.component.html'

})
export class CmdbPieChartComponent implements OnInit, AfterViewInit, OnChanges {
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

    constructor(private CmdbService: CmdbService) {

    }

    ngOnInit() {
        let curThis = this
        this.CmdbService.getSize().subscribe(size => {
            curThis.chart.resize()
        })
        window.addEventListener('resize', () => {
            curThis.chart.resize()
            //curThis.setOption()
            // console.log('windowresize')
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
                text: '配置自动化覆盖率',
                x: 'center'
            },
            color: ['#037FD6', '#03A9F4'],
            series: [
                {
                    name: '访问来源',
                    type: 'pie',
                    radius: ['40%', '60%'],
                    center: ['50%', '42%'],
                    avoidLabelOverlap: false,
                    label: {
                        normal: {
                            show: true,
                            position: 'center',
                            textStyle: {
                                fontSize: '30',
                                fontWeight: 'bold'
                            }
                        },
                        emphasis: {
                            show: true,
                            textStyle: {
                                fontSize: '30',
                                fontWeight: 'bold'
                            }
                        }
                    },
                    labelLine: {
                        normal: {
                            show: false
                        }
                    },
                    data: [
                        { value: 1, name: '50%' },
                    ]
                }
            ]
        };
        this.chart.setOption(this.option);
    }

    ngOnChanges(changes: SimpleChanges) {
        this.chart.setOption()
    }
}