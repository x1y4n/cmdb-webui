export const echartsServerData = {
  grid: {
    left: "16px",
    right: "3%",
    top: "45px",
    bottom: "3%",
    containLabel: true,
  },
  legend: {
    x: "right",
    y: "top",
    data: ["库房", "已上架"],
    itemGap: 5,
  },
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  xAxis: {
    data: ["库房", "已上架"],
    axisTick: {
      alignWithLabel: true,
    },
    axisLine: {
      show: false,
    },
  },
  yAxis: {
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  series: [
    {
      name: "库房",
      type: "bar",
      data: '',
      //设置柱子的宽度
      barWidth: 30,
      z: 3,
      label: {
        position: "top",
        show: true,
        distance: -10,
      },
      //配置样式
      itemStyle: {
        //通常情况下：
        normal: {
          //每个柱子的颜色即为colorList数组里的每一项，如果柱子数目多于colorList的长度，则柱子颜色循环使用该数组
          color: function (params: any) {
            var colorList = ["#5AB3FF", "#34E399"];
            return colorList[params.dataIndex];
          },
          label: {
            show: true, //开启显示
            position: "top", //在上方显示
            distance: -10,
            textStyle: {
              //数值样式
              color: "#666",
              fontSize: 12,
            },
          },
        },
      },
    },
  ], //控制边距
};
export const echartsAllServerData = {
  tooltip: {
    trigger: "axis",
    // trigger: 'item',
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  grid: {
    left: "16px",
    right: "3%",
    top: "45px",
    bottom: "3%",
    containLabel: true,
  },
  legend: {
    x: "right",
    y: "top",
    data: ["库房", "已上架"],
    itemGap: 5,
  },
  xAxis: {
    type: "category",
    data: '',
    axisTick: {
      alignWithLabel: true,
    },
    axisLine: {
      show: false,
    },
    axisLabel: {
      interval: 0, //横轴信息全部显示
    },
  },
  yAxis: {
    type: "value",
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  dataZoom: [
    {
      type: "slider",
      show: true,
      start: 94,
      end: 100,
      handleSize: 8,
    },
    {
      type: "inside",
      start: 94,
      end: 100,
    },
    {
      type: "slider",
      show: true,
      yAxisIndex: 0,
      filterMode: "empty",
      width: 12,
      height: "70%",
      handleSize: 8,
      showDataShadow: false,
      left: "93%",
    },
  ],
  series: [
    {
      name: "库房",
      type: "bar",
      barWidth: 20,
      itemStyle: {
        normal: {
          color: "#5AB3FF",
          label: {
            show: true, //开启显示
            position: "top", //在上方显示
            distance: -10,
            textStyle: {
              //数值样式
              color: "#666",
              fontSize: 12,
            },
          },
        },
      },
      data: '',
    },
    {
      name: "已上架",
      type: "bar",
      barWidth: 20,
      itemStyle: {
        normal: {
          color: "#34E399",
          label: {
            show: true, //开启显示
            position: "top", //在上方显示
            distance: -10,
            textStyle: {
              //数值样式
              color: "#666",
              fontSize: 12,
            },
          },
        },
      },
      data: '',
    },
  ],
};
export const echartsHostData = {
  grid: {
    left: "16px",
    right: "3%",
    top: "45px",
    bottom: "3%",
    containLabel: true,
  },
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  xAxis: {
    data: ["运行中", "已关机"],
    axisTick: {
      alignWithLabel: true,
    },
    axisLine: {
      show: false,
    },
  },
  yAxis: {
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  series: [
    {
      type: "bar",
      data: '',
      //设置柱子的宽度
      barWidth: 30,
      z: 3,
      label: {
        position: "top",
        show: true,
        distance: -10,
      },
      //配置样式
      itemStyle: {
        //通常情况下：
        normal: {
          //每个柱子的颜色即为colorList数组里的每一项，如果柱子数目多于colorList的长度，则柱子颜色循环使用该数组
          color: function (params: any) {
            var colorList = ["#5AB3FF", "#34E399"];
            return colorList[params.dataIndex];
          },
          label: {
            show: true, //开启显示
            position: "top", //在上方显示
            distance: -10,
            textStyle: {
              //数值样式
              color: "#666",
              fontSize: 12,
            },
          },
        },
      },
    },
  ], //控制边距
};
export const echartsAllHostData = {
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  grid: {
    left: "16px",
    right: "3%",
    top: "45px",
    bottom: "3%",
    containLabel: true,
  },
  legend: {
    x: "right",
    y: "top",
    data: ["运行中", "已关机"],
  },
  xAxis: {
    type: "category",
    data: ["卡园", "外高桥"],
    axisTick: {
      alignWithLabel: true,
    },
    axisLine: {
      show: false,
    },
    axisLabel: {
      interval: 0, //横轴信息全部显示
    },
  },
  yAxis: {
    type: "value",
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  series: [
    {
      name: "运行中",
      type: "bar",
      barWidth: 20,
      itemStyle: {
        normal: {
          color: "#5AB3FF",
          label: {
            show: true, //开启显示
            position: "top", //在上方显示
            distance: -10,
            textStyle: {
              //数值样式
              color: "#666",
              fontSize: 12,
            },
          },
        },
      },
      data: '',
    },
    {
      name: "已关机",
      type: "bar",
      barWidth: 20,
      itemStyle: {
        normal: {
          color: "#34E399",
          label: {
            show: true, //开启显示
            position: "top", //在上方显示
            distance: -10,
            textStyle: {
              //数值样式
              color: "#666",
              fontSize: 12,
            },
          },
        },
      },
      data: '',
    },
  ],
};

export const echartsHostTypeData = {
  legend: {
    orient: "vertical",
    x: "left",
    y: "bottom",
    data: ["物理机", "虚拟机"],
  },
  tooltip: {
    trigger: "item",
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  series: [
    {
      type: "pie",
      radius: ["0%", "60%"],
      avoidLabelOverlap: true,
      label: {
        show: false,
        position: "center",
        normal: {
          formatter: `{d}%`,
        },
      },
      data: [
        {
          value: 0,
          name: "物理机",
          itemStyle: { normal: { color: "#5AD88B" } },
        },
        {
          value: 0,
          name: "虚拟机",
          itemStyle: { normal: { color: "#625BF9" } },
        },
      ],
    },
  ],
};

export const echartsHostEnvData = {
  legend: {
    orient: "vertical",
    x: "left",
    y: "bottom",
    data: ["生产", "灾备", "测试", "仿真"],
  },
  tooltip: {
    trigger: "item",
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  series: [
    {
      type: "pie",
      radius: ["0%", "60%"],
      avoidLabelOverlap: true,
      label: {
        show: false,
        position: "center",
        normal: {
          formatter: `{d}%`,
        },
      },
      data: [
        {
          value: 0,
          name: "生产",
          itemStyle: { normal: { color: "#5E93FF" } },
        },
        {
          value: 0,
          name: "灾备",
          itemStyle: { normal: { color: "#FFE84B" } },
        },
        {
          value: 0,
          name: "测试",
          itemStyle: { normal: { color: "#5AD8A6" } },
        },
        {
          value: 0,
          name: "仿真",
          itemStyle: { normal: { color: "#FF6B4E" } },
        },
      ],
    },
  ],
};

export const echartsLinuxVersionData = {
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  grid: {
    left: "16px",
    right: "3%",
    top: "5%",
    bottom: "3%",
    containLabel: true,
  },
  xAxis: {
    type: "value",
    axisTick: {
      show: false,
    },
    axisLine: {
      show: false,
    },
  },
  yAxis: {
    type: "category",
    data: '',
    axisLine: {
      show: false,
    },
    axisTick: {
      alignWithLabel: true,
    },
    axisLabel: {
      interval: 0,//横轴信息全部显示
      formatter: function(val: any) { //文本标签格式化
        console.log(val.length, val)
        return val.length > 10 ? `${val.substring(0,10)}...` : val
      }
    },
  },
  series: [
    {
      name: "主机OS版本统计Top5-Linux",
      type: "bar",
      barWidth: "15px",
      itemStyle: {
        normal: {
          color: "#1A96FF",
          label: {
            show: true, //开启显示
            position: "right", //在右方显示
            distance: 0,
            offset: 'middle',
            textStyle: {
              //数值样式
              color: "#666",
              fontSize: 12,
            },
          },
        },
      },
      data: '',
    },
  ],
};

export const echartsWindowsVersionData = {
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  grid: {
    left: "16px",
    right: "3%",
    top: "5%",
    bottom: "3%",
    containLabel: true,
  },
  xAxis: {
    type: "value",
    axisTick: {
      show: false,
    },
    axisLine: {
      show: false,
    },
  },
  yAxis: {
    type: "category",
    data: '',
    axisLine: {
      show: false,
    },
    axisTick: {
      alignWithLabel: true,
    },
    axisLabel: {
      interval: 0,//横轴信息全部显示
      formatter: function(val: any) { //文本标签格式化
        return val.length > 10 ? `${val.substring(0,10)}...` : val
      }
    },
  },
  series: [
    {
      name: "主机OS版本统计Top5-Windows",
      type: "bar",
      barWidth: "15px",
      stack: 'chart',
      z: 3,
      itemStyle: {
        normal: {
          color: "#34E399",
          label: {
            show: true, //开启显示
            position: "right", //在右方显示
            distance: 0,
            textStyle: {
              //数值样式
              color: "#666",
              fontSize: 12,
            },
          },
        },
      },
      data: '',
    },
  ],
};

// 主机状态占比
export const echartsHostStatusRateData = {
  legend: {
    orient: "vertical",
    x: "left",
    y: "bottom",
    data: ["运行中", "已关机"],
  },
  tooltip: {
    trigger: "item",
    backgroundColor: "rgba(255,255,255,0.7)",
    textStyle: {
      color: "#666",
    },
    extraCssText: "box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);",
  },
  series: [
    {
      type: "pie",
      radius: ["0%", "60%"],
      avoidLabelOverlap: true,
      label: {
        show: false,
        position: "center",
        normal: {
          formatter: `{d}%`,
        },
      },
      data: [
        {
          value: 0,
          name: "运行中",
          itemStyle: { normal: { color: "#5B74FD" } },
        },
        {
          value: 0,
          name: "已关机",
          itemStyle: { normal: { color: "#F9695B" } },
        },
      ],
    },
  ],
};
