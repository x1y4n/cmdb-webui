import { Component, Input, OnInit, AfterViewInit, OnChanges, SimpleChanges } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import {NgxEchartsModule} from 'ngx-echarts'

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
declare var echarts: any;
@Component({
  selector: "report-echarts",
  templateUrl: "./../view/report-echarts.component.html",
})
export class ReportEchartsComponent implements OnChanges, OnInit {
  pageHeight: number;
  id: string;
  echarts: any;
  @Input() height: string = '260';
  @Input() echartData: any = {};
  
  constructor(private sanitizer: DomSanitizer) {}
  ngOnChanges(changes: SimpleChanges) {
    setTimeout(() => {
      if(!(this.echartData.series[0] && this.echartData.series[0].data.length)) return
      const eleEcharts = document.getElementById(this.id)
      this.echarts = echarts.init(eleEcharts);
      this.initEchart()
    }, 300);
  }
  ngOnInit() {
    this.pageHeight = document.documentElement.clientHeight - 110;
    this.id = this.getGuid()
    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.resizeEchart()
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
  }
  ngAfterViewInit() {
    if(!(this.echartData.series[0] && this.echartData.series[0].data.length)) return
    const eleEcharts = document.getElementById(this.id)
    this.echarts = echarts.init(eleEcharts);
    this.initEchart()
  }

  // guid
  getGuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0
      var v = c === 'x' ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
  }
  initEchart () {
    if (!this.echartData) {
      return
    }
    let option = {
      title: this.echartData.title,
      xAxis: this.echartData.xAxis,
      tooltip: this.echartData.tooltip,
      legend: this.echartData.legend,
      grid: this.echartData.grid,
      yAxis: this.echartData.yAxis,
      series: this.echartData.series,
      animationEasing: 'elasticOut',
    }
    this.echarts.setOption(option)
    this.echarts.off('click')
    // this.echarts.on('click', (params:any) => {
      // this.$emit('curNodeClick', params)
    // })
    // axisLabel tooltip显示
    this.echarts.on('mouseover', this.axisenter)
    this.echarts.on('mouseout', this.axisout)
  }
  // 重置echart图的大小，由父组件通过ref方式调用
  resizeEchart() {
    this.echarts && this.echarts.resize()
  }
  axisenter(params: any) {
    if (
      params.componentType === 'yAxis' ||
      params.componentType === 'xAxis'
    ) {
      let offsetX = params.event.offsetX + 10
      let offsetY = params.event.offsetY + 10
      this.echarts.setOption({
        tooltip: {
          formatter: params.value,
          alwaysShowContent: true,
        },
      })
      this.echarts.dispatchAction({
        type: 'showTip',
        seriesIndex: 0,
        dataIndex: 0,
        position: [offsetX, offsetY],
      })
    }
  }
  axisout(params: any) {
    if (
      params.componentType === 'yAxis' ||
      params.componentType === 'xAxis'
    ) {
      this.echarts.setOption({
        tooltip: {
          formatter: '',
          alwaysShowContent: false,
        },
      })
    }
  }
}
