import {
  Component,
  OnInit,
  AfterViewInit,
  Input,
  OnChanges,
  SimpleChanges
} from "@angular/core";
import { Observable } from "rxjs/Observable";
import { CmdbService } from "../../service/cmdb-service.service";
declare var $: any;
declare var echarts: any;

@Component({
  selector: "cmdb-watermark-chart",
  templateUrl: "./../view/cmdb-watermark.component.html"
})
export class CmdbWaterMarkComponent implements OnInit, AfterViewInit {
  @Input()
  title: string = "";

  id = Math.random().toString(); //生成可以唯一表示当前dom的id

  myChart: any; //chart

  option: any; //chart option

  initFinished: boolean = false;

  // 所有数据
  @Input()
  datas: Array<any> = [];

  constructor(private CmdbService: CmdbService) {}

  ngAfterViewInit() {
    var curThis = this;
    curThis.myChart = echarts.init(document.getElementById(this.id));
    //指定图表的配置项和数据

    // setTimeout(() => {
    this.initChart();
    // }, 1000);
    // window.addEventListener('resize', () => {
    //     // this.initChart()
    // })
  }
  initChart() {
    var curThis = this;
    if (curThis.myChart == null) {
      // this.setOption();
      return;
    }
    let legend = [];
    let data = [];
    for (let temp of curThis.datas) {
      if (temp.blackrate != "0.00%") {
        legend.push(temp.name);
        data.push(temp.blackrate);
      }
    }
    let finaldata = data.map(function(key) {
      var str = key.replace("%", "");
      return str;
    });
    this.option = {
      title: [
        {
          text: curThis.title,
          x: "25%",
          textAlign: "center"
        }
      ],
      grid: [
        {
          top: 50,
          width: "95%",
          bottom: 0,
          left: 0,
          containLabel: true
        }
      ],
      xAxis: [
        {
          type: "value",
          splitLine: {
            show: false
          },
          axisLabel: {
            show: true,
            interval: "auto",
            formatter: "{value} %"
          }
        }
      ],
      yAxis: [
        {
          type: "category",
          data: legend,
          axisLabel: {
            interval: 0,
            rotate: 30
          },
          splitLine: {
            show: false
          }
        }
      ],
      series: [
        {
          type: "bar",
          stack: "chart",
          label: {
            normal: {
              position: "insideTopLeft",
              show: true,
              formatter: "{c}%",
              textStyle: {
                color: "black"
              }
            }
          },
          itemStyle: {
            normal: {
              color: "#3a88ff"
            }
          },
          data: finaldata
        }
      ]
    };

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

    let autoHeight = legend.length * 30 + 50;
    curThis.myChart.getDom().style.height = autoHeight + "px";
    curThis.myChart.getDom().childNodes[0].style.height = autoHeight + "px";
    curThis.myChart
      .getDom()
      .childNodes[0].childNodes[0].setAttribute("height", autoHeight);
    curThis.myChart.getDom().childNodes[0].childNodes[0].style.height =
      autoHeight + "px";
    curThis.myChart.resize();
    this.initFinished = true;
  }

  ngOnInit() {
    let curThis = this;
    // window.onresize = function () {
    //     curThis.myChart.resize()
    // }
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe(event => {
        // 这里处理页面变化时的操作
        curThis.myChart.resize();
      });
    curThis.CmdbService.getSize().subscribe(size => {
      curThis.myChart.resize();
    });
  }

  // //处理数据
  // sortData(data: any) {
  //     let obj = {}
  //     let seriess = []
  //     for (let i = 0; i < this.legend.length; i++) {
  //         obj = {
  //             name: this.legend[i],
  //             type: "line",
  //             data: data['datas'][i][this.legend[i]],
  //             smooth: true,
  //             showSymbol: false,
  //             itemStyle: {
  //                 normal: {
  //                     color: this.colors[i]
  //                 }
  //             },
  //         }
  //         seriess.push(obj)
  //     }
  //     this.series = seriess
  //     this.xData = data.time
  // }

  // ngOnChanges(changes: SimpleChanges) {
  //     if (this.datas.length == 0) {
  //         return
  //     } else {
  //         this.sortData(this.datas)
  //     }
  //     for (let len of this.legend) {
  //         this.selected[len] = true
  //     }
  //     this.initChart()
  // }
}
