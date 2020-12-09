import { Component, OnInit, ɵConsole } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../../core/service/cmdb-service.service';
import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
registerLocaleData(zh);
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators
} from '@angular/forms';


declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({

  selector: 'configmodify-main',
  templateUrl: './../view/configmodify-main.component.html',
  styleUrls: ['base-style.css', './style.css']
})
export class ConfigmodifyMainComponent implements OnInit {
  constructor(private fb: FormBuilder, private CmdbService: CmdbService) { }
  isAutoDiscover: Boolean = true;
  validateForm: FormGroup;
  validateForm1: FormGroup;
  controlArray: any = [
    { name: '时间范围', key: '时间范围' },
    { name: '维护组名称', key: 'maintainGroupName', lists: [] },
    { name: 'IP', key: 'ip', lists: [] },
    { name: '主机名', key: 'hostName', lists: [] },
  ];
  dateTime: Object = {
    startTime: '',
    endTime: ''
  };
  autoDiscoverListAll: Array<any> = [];
  autoDiscoverList: Array<any> = [];
  controlSettingArray: any = [
    { name: '是否发送通知', key: '是否发送通知' },
    { name: '通知方式', key: '通知方式', lists: [] },
    { name: '通知频率', key: '通知频率', lists: [] },
    {
      name: '被通知配置项', key: '被通知配置项', lists: [
        { label: '所有', value: '所有' }, { label: '自定义', value: '自定义' }
      ]
    },
  ];
  isNoticed: Boolean = false;
  noticeWay: Array<any> = [];
  noticeFrequency: String = '';
  isAll: Boolean = true;
  checkOptionsOne = [
    { label: '短信', value: '短信' },
    { label: '微信', value: '微信' }
  ];
  notifyFrequencyList = [
    { label: '有更改时发', value: '有更改时发' },
    { label: '每天一次', value: '每天一次' },
    { label: '每周一次', value: '每周一次' },
    { label: '每月一次', value: '每月一次' }
  ]
  wait: any;
  title: String = ''
  maintainval: Number = 0
  selectTableListAll: Array<any> = []
  selectTableList: Array<any> = []
  // columnList: Array<any> = [

  // ]
  autoDiscovertotal: number = 0
  autoDiscoverpageNum: number = 1
  autoDiscoverpageSize: number = 10
  autoDiscoverLoading: Boolean = false
  noticeInstance: Array<any> = []
  noticeMaintain: Array<any> = []
  keyword: String = ''
  pageSize: number = 10
  pageNum: number = 1
  total: number = 0
  loading: Boolean = false
  allChecked = false;
  indeterminate = false;
  noticeSettingID: Number = 0
  maintainGroupIDs: Array<any> = []
  maintainGroupName: String = ''
  instanceIDs: Array<any> = []
  selectedIDs: Array<any> = []
  selectedDatas: Array<any> = []
  hasServerMaintainGroup: false  // 当前用户维护组是否包含服务器维护组
  //页面的高度自适应
  pageHeight: number
  pageWeight: Number
  ngOnInit() {
    // 获取维护组数据
    this.pageHeight = document.documentElement.clientHeight - 110
    this.pageWeight = document.documentElement.clientWidth - 226
    Observable.fromEvent(window, 'resize')
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110
        this.pageWeight = document.documentElement.clientWidth - 226
      });
    this.validateForm = this.fb.group({});
    for (let i of this.controlArray) {
      this.validateForm.addControl(i.key, new FormControl());
    }
    this.validateForm1 = this.fb.group({});
    for (let i of this.controlSettingArray) {
      this.validateForm1.addControl(i.key, new FormControl());
    }
    this.initAutoForm()
    this.getNoticeFrequency()
    this.getMaintainGroup(2)
  }
  // 获取当前用户下的 所有维护组
  getMaintainGroup(val: number) {
    return new Promise(resolve => {
      this.loading = true
      let url = `maintainGroupMember/getMaintainGroupByUser.do?`
      let params = `isNoticeSetting=1&keyword=`
      this.CmdbService.getDataByFullUrl(url + params).subscribe(data => {
        if (data.code == '000000') {
          if(val === 1 && data.data.length > 0) this.validateForm.patchValue({ 'maintainGroupName': data.data[0].groupName })
          if(val === 2 && data.data.length > 0) this.hasServerMaintainGroup = data.data.some((item: any) => {
            return item['groupName'] === '服务器维护组'
          });
          console.log(this.hasServerMaintainGroup)
          resolve()
        }
      })
    })
  }
  toggleMenu(val: Boolean) {
    this.isAutoDiscover = val
    if (!val) {
      this.getNoticeSetting()
    } else {
      this.initAutoForm()
    }
  }
  // 初始化自动发现界面
  async initAutoForm() {
    this.validateForm.reset()
    await this.getMaintainGroup(1)
    this.validateForm.patchValue({ '时间范围': [new Date(new Date().getTime() - 24 * 60 * 60 * 1000), new Date()] })
    this.searchAutoDiscoverHost()
  }
  onChange(result: Array<any>): void {
    if (!result || result.length === 0) {
      this.dateTime['startTime'] = ''
      this.dateTime['endTime'] = ''
    } else {
      this.dateTime['startTime'] = this.formatDateTime(result[0])
      this.dateTime['endTime'] = this.formatDateTime(result[1])
    }
  }
  onOk(result: Date): void {
  }
  formatDateTime(date: any) {
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? ('0' + m) : m;
    var d = date.getDate();
    d = d < 10 ? ('0' + d) : d;
    var h = date.getHours();
    h = h < 10 ? ('0' + h) : h;
    var minute = date.getMinutes();
    minute = minute < 10 ? ('0' + minute) : minute;
    var second = date.getSeconds();
    second = second < 10 ? ('0' + second) : second;
    return y + '-' + m + '-' + d + ' ' + h + ':' + minute + ':' + second;
  }

  resetValidateForm(): void {
    this.validateForm.reset()
  }
  searchAutoDiscoverHost(): void {
    this.autoDiscoverpageNum = 1;
    this.autoDiscoverLoading = true
    let url = `autoFindConfirm/getConfirmList.do?`
    let params = `startTime=${this.dateTime['startTime']}&endTime=${this.dateTime['endTime']}&maintainGroupName=${this.validateForm.value.maintainGroupName || ''}`
      + `&ip=${this.validateForm.value.ip || ''}&hostName=${this.validateForm.value.hostName || ''}`
    this.autoDiscoverListAll.splice(0)
    this.CmdbService.getDataByFullUrl(url + params).subscribe(data => {
      if (data.code == '000000') {
        let arr = data.data.resultSet
        arr.forEach((ele: Object) => {
          let attributes = JSON.parse(ele['ChangeJson']).attributes
          if (attributes.length > 0) {
            attributes.forEach((attr: Object, index: number) => {
              if (index === 0) {
                this.autoDiscoverListAll.push({
                  GroupName: ele['GroupName'],
                  ip: ele['ip'],
                  InstanceName: ele['InstanceName'],
                  originValue: attr['originValue'],
                  autoFindValue: attr['autoFindValue'],
                  Time: ele['Time'],
                  attributeName: attr['attributeName'],
                  rowspan: 1
                  // rowspan: attributes.length
                })
              } else {
                this.autoDiscoverListAll.push({
                  GroupName: ele['GroupName'],
                  ip: ele['ip'],
                  InstanceName: ele['InstanceName'],
                  originValue: attr['originValue'],
                  autoFindValue: attr['autoFindValue'],
                  Time: ele['Time'],
                  attributeName: attr['attributeName'],
                  rowspan: 1,
                  // hidden: true
                })
              }
            });
          } else {
            this.autoDiscoverListAll.push({
              GroupName: ele['GroupName'],
              ip: ele['ip'],
              InstanceName: ele['InstanceName'],
              originValue: '',
              autoFindValue: '',
              Time: ele['Time'],
              attributeName: '',
              rowspan: 1
            })
          }
        });
        this.autoDiscovertotal = this.autoDiscoverListAll.length
      } else {
        toastr["warning"](data.message);
      }
      this.initAutoDiscoverData(true)
      this.autoDiscoverLoading = false
    })
  }
  initAutoDiscoverData(reset: boolean = false): void {
    if (reset) {
      this.pageNum = 1;
    }
    this.autoDiscoverList = this.autoDiscoverListAll.slice(this.autoDiscoverpageSize * (this.autoDiscoverpageNum - 1), this.autoDiscoverpageSize * this.autoDiscoverpageNum)
  }
  refreshStatus(): void {

  }
  notifyStyleChange(value: object[]): void {
    this.noticeWay.splice(0)
    value.forEach(item => {
      if (item['checked']) this.noticeWay.push(item['value'])
    })
  }
  // 获取通知频率
  getNoticeFrequency(): void {
    let url = `noticeSetting/getNoticeFrequency.do?`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        this.notifyFrequencyList = data.data
      }
    })
  }
  /**
   * 通知配置项为自定义时，选择方式
   * val: 0 维护组； 1 主机；  2 选择服务器  3 查看选择结果
   */
  selectMatainer(val: Number): void {
    this.keyword = ''
    this.maintainval = val
    this.title = val === 0 ? "维护组" : val === 1 ? '主机' : val === 2 ? '服务器' : '结果列表'
    this.wait = layer.open({
      type: 3,
      time: 5000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      }
    });
    if (this.maintainval === 0) {
      this.getMaintainGroupByUser()
    } else if (this.maintainval === 1 || this.maintainval === 2) {
      this.getInstanceListByGroupMember2()
    } else if (this.maintainval === 3) {
      this.getNoticeInstanceAndMaintain()
    }
    this.showLayer({}, val)
  }
  // 弹窗
  showLayer(row: any, val: Number) {
    const that = this
    setTimeout(() => {
      if (val === 3) {
        layer.open({
          type: 1,
          title: [`选择${that.title}`, 'text-align: left;font-size: 18px;font-weight: 600'],
          content: $(`#${this.title}`),
          area: ['1150px', '650px'],
          shade: 0,
          maxmin: false,
          moveOut: true,
          offset: 'auto',
          zIndex: layer.zIndex,
          btnAlign: 'r',
          success: function (layero: any) {
            layer.setTop(layero);
            layer.close(that.wait);
          },
          end: function () {
            //右上角关闭回调
          },
        });
      } else {
        layer.open({
          type: 1,
          title: [`选择${that.title}`, 'text-align: left;font-size: 18px;font-weight: 600'],
          content: $(`#${this.title}`),
          area: ['1150px', '650px'],
          shade: 0,
          maxmin: false,
          moveOut: true,
          offset: 'auto',
          zIndex: layer.zIndex,
          btn: ['确认', '取消'],
          btnAlign: 'r',
          success: function (layero: any) {
            layer.setTop(layero);
            layer.close(that.wait);
          },
          end: function () {
            //右上角关闭回调
          },
          yes: function (index: number, layero: any) {
            that.addInstance(index)
          },
          btn2: function (index: number, layero: any) {
            layer.close(index);
            that.allChecked = false
            that.indeterminate = false
            that.selectedDatas.splice(0)
            //return false 开启该代码可禁止点击该按钮关闭
          },
        });
      }
    }, 500);
  }
  // 获取已添加配置数据信息
  getNoticeInstances(): void {
    let url = `noticeSetting/getNoticeInstanceAndMaintain.do?noticeSettingID=${this.noticeSettingID}&keyword=${this.keyword}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        let idArr: Array<any> = []
        if(this.maintainval === 0) {
          // 处理维护组已选中数据回显逻辑
          data.data.noticeMaintain.forEach((item: Object) => {
            idArr.push(item['MaintainGroupID'])
          });
          this.selectTableListAll.forEach((item, index) => {
            if(idArr.indexOf(item['maintainGroupID']) !== -1) {
              item.checked = true
              let selectDataIndex = Math.floor(index / this.pageSize)
              if(!this.selectedDatas[selectDataIndex]) this.selectedDatas[selectDataIndex] = []
              this.selectedDatas[selectDataIndex].push(item['maintainGroupID'])
            }
          })
        } else if (this.maintainval === 1) {
          // 处理主机已选中数据回显逻辑
          data.data.noticeInstance.forEach((item: Object) => {
            if (item['ModuleID'] === 83) idArr.push(item['InstanceID'])
          });
          this.selectTableListAll.forEach((item, index) => {
            if(idArr.indexOf(item['ModuleInstanceID']) !== -1) {
              item.checked = true
              let selectDataIndex = Math.floor(index / this.pageSize)
              if(!this.selectedDatas[selectDataIndex]) this.selectedDatas[selectDataIndex] = []
              this.selectedDatas[selectDataIndex].push(item['ModuleInstanceID'])
            }
          })
        } else if (this.maintainval === 2) {
          // 处理服务器已选中数据回显逻辑
          data.data.noticeInstance.forEach((item: Object) => {
            if (item['ModuleID'] === 82) idArr.push(item['InstanceID'])
          });
          this.selectTableListAll.forEach((item, index) => {
            if(idArr.indexOf(item['ModuleInstanceID']) !== -1) {
              item.checked = true
              let selectDataIndex = Math.floor(index / this.pageSize)
              if(!this.selectedDatas[selectDataIndex]) this.selectedDatas[selectDataIndex] = []
              this.selectedDatas[selectDataIndex].push(item['ModuleInstanceID'])
            }
          })
        }
        // 处理表格第一页数据半选中、全选逻辑
        this.selectTableList = this.selectTableListAll.slice(this.pageSize * (this.pageNum - 1), this.pageSize * this.pageNum)
        this.refreshData()
      } else {
        toastr["warning"](data.message);
      }
    })
  }
  addInstance(closeIndex: number): void {
    this.selectedIDs.splice(0)
    this.selectedDatas.forEach(arr => {
      this.selectedIDs.push(...arr)
    })
    this.addNoticeInstanceOrMaintain(closeIndex)
  }
  keywordSearch(): void {
    if (this.maintainval === 0) {
      this.getMaintainGroupByUser()
    } else if (this.maintainval === 1 || this.maintainval === 2) {
      this.getInstanceListByGroupMember2()
    } else if (this.maintainval === 3) {
      this.getNoticeInstanceAndMaintain()
    }
  }
  resetValidateForm1(): void {
    this.getNoticeSetting()
  }
  saveValidateForm1(): void {
    this.updateNoticeSetting()
  }
  // 获取当前用户通知设置
  getNoticeSetting(): void {
    let url = `noticeSetting/getNoticeSetting.do?`
    this.initNotify()
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        if (data.data === '当前用户未设置通知配置') return toastr["warning"](data.message);
        let settingStr = data.data.match(/(?<=\{).*?(?=\})/g)
        let settingArr: Array<any>
        if (settingStr) settingArr = settingStr[0].split(', ')
        let obj = {}
        settingArr.forEach(item => {
          let arr = item.split('=')
          obj[arr[0]] = arr[1]
        })
        this.noticeSettingID = +obj['ID']
        this.isNoticed = eval(obj['isNoticed'])
        this.noticeFrequency = this.notifyFrequencyList.find(item => {
          return item['Frequency'] == obj['noticeFrequency']
        })['ID']
        this.isAll = eval(obj['isAll'])
        this.noticeWay = obj['noticeWay'].slice(1, obj['noticeWay'].length - 1).split(',')
        this.checkOptionsOne.forEach(item => {
          if (this.noticeWay.indexOf(item['value']) !== -1) {
            item['checked'] = true
          } else {
            item['checked'] = false
          }
        })
      } else {
        // toastr["warning"](data.message);
      }
    })
  }
  // 初始化通知设置界面
  initNotify() {
    this.isNoticed = false
    this.checkOptionsOne.forEach(item => {
      item['checked'] = false
    })
    this.noticeFrequency = ''
    this.isAll = true
  }
  // 修改通知设置
  updateNoticeSetting(): void {
    let url = `noticeSetting/updateNoticeSetting.do?` +
      `isNoticed=${this.isNoticed}&noticeWay=${this.noticeWay.join(',')}&noticeFrequency=${this.noticeFrequency}&isAll=${this.isAll}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        this.getNoticeSetting()
        toastr["success"]("通知设置更新成功", "提示：");
      } else {
        toastr["warning"](data.message);
      }
    })
  }
  // 获取当前用户通知配置项
  getNoticeInstanceAndMaintain(): void {
    this.loading = true
    let url = `noticeSetting/getNoticeInstanceAndMaintain.do?noticeSettingID=${this.noticeSettingID}&keyword=${this.keyword}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        this.noticeInstance = data.data.noticeInstance
        this.noticeMaintain = data.data.noticeMaintain
        this.selectTableListAll.splice(0)
        this.noticeMaintain.forEach(item => {
          item.hostName = 'all'
          this.selectTableListAll.push(item)
        })
        this.noticeInstance.forEach(item => {
          if (item.ModuleID === 83) {
            item.hostName = item.InstanceName,
            item.hostIp = item.ip,
            this.selectTableListAll.push(item)
          } else {
            item.serverName = item.InstanceName,
            item.serverIp = item.ip,
            this.selectTableListAll.push(item)
          }
        })
        this.total = this.selectTableListAll.length
        this.loading = false
        this.initData(true)
      } else {
        toastr["warning"](data.message);
      }
    })
  }

  // 添加当前用户配置项
  addNoticeInstanceOrMaintain(closeIndex: number): void {
    // maintainval  0 维护组； 1 主机；  2 选择服务器 
    let url = `noticeSetting/updateNoticeInstanceOrMaintain.do?noticeSettingID=${this.noticeSettingID}&`
    let params = ''
    if (this.maintainval === 0) {
      params = `maintainGroupIDs=${this.selectedIDs.join(',')}`
    } else if (this.maintainval === 1) {
      params = `moduleID=83&instanceIDs=${this.selectedIDs.join(',')}`
    } else if (this.maintainval === 2) {
      params = `moduleID=82&instanceIDs=${this.selectedIDs.join(',')}`
    }
    this.CmdbService.getDataByFullUrl(url + params).subscribe(data => {
      if (data.code == '000000') {
        toastr["success"]("更新成功", "提示：");
        layer.close(closeIndex);
        this.allChecked = false
        this.indeterminate = false
        this.selectedDatas.splice(0)
      } else {
        toastr["warning"](data.message);
      }
    })
  }
  // 获取当前用户下的主机或服务器
  getInstanceListByGroupMember2(): void {
    // maintainval  0 维护组； 1 主机；  2 选择服务器 
    this.loading = true
    let url = `maintainGroup/getInstanceListByGroupMember2.do?`
    let params = `moduleID=${this.maintainval === 1 ? 83 : 82}&pageSize=99999&pageNum=1&keyword=${this.keyword}`
    this.CmdbService.getDataByFullUrl(url + params).subscribe(data => {
      if (data.code == '000000') {
        this.total = data.data.resultCount
        this.selectTableListAll = data.data.resultSet
        this.loading = false
        this.initData(true)
        this.getNoticeInstances()
      } else {
        toastr["warning"](data.message);
      }
    })
  }
  // 获取当前用户下的 所有维护组
  getMaintainGroupByUser(): void {
    // maintainval  0 维护组； 1 主机；  2 选择服务器 
    this.loading = true
    let url = `maintainGroupMember/getMaintainGroupByUser.do?`
    let params = `isNoticeSetting=1&keyword=${this.keyword}`
    this.CmdbService.getDataByFullUrl(url + params).subscribe(data => {
      if (data.code == '000000') {
        this.selectTableListAll = data.data
        this.total = this.selectTableListAll.length
        this.loading = false
        this.initData(true)
        this.getNoticeInstances()
      } else {
        toastr["warning"](data.message);
      }
    })
  }
  initData(reset: boolean = false): void {
    if (reset) {
      this.allChecked = false
      this.indeterminate = false
      this.selectedDatas.splice(0)
      this.pageNum = 1;
    }
    this.selectTableList = this.selectTableListAll.slice(this.pageSize * (this.pageNum - 1), this.pageSize * this.pageNum)
    this.refreshData()
  }
  refreshData(): void {
    const allChecked = this.selectTableList.every(value => value.checked === true);
    const allUnChecked = this.selectTableList.every(value => !value.checked);
    const hasChecked = this.selectTableListAll.some(value => value.checked === true)
    this.allChecked = allChecked;
    this.indeterminate = (!allChecked) && (!allUnChecked);
    this.indeterminate = (!allChecked) && (!allUnChecked) || (!allChecked) && hasChecked
    this.selectedDatas[this.pageNum - 1] = []
    if (this.maintainval === 0) {
      this.selectTableList.forEach(data => {
        if (data.checked) {
          this.selectedDatas[this.pageNum - 1].push(data['maintainGroupID'])
        }
      });
    } else {
      this.selectTableList.forEach(data => {
        if (data.checked) {
          this.selectedDatas[this.pageNum - 1].push(data['ModuleInstanceID'])
        }
      });
    }
  }
  checkAll(value: boolean): void {
    this.selectTableList.forEach(data => data.checked = value);
    this.refreshData();
  }
  /**
   * 移除当前维护组或实例
   */
  toRemoveNoticeInstanceOrMaintain(val: Object): void {
    let url = `noticeSetting/deleteNoticeInstanceOrMaintain.do?`
    let params = `noticeSettingID=${val['NoticeSettingID']}&maintainGroupIDs=${val['MaintainGroupID'] || ''}&hostIDs=${val['ModuleID'] === 83 ? val['InstanceID'] : ''}&pcIDs=${val['ModuleID'] === 82 ? val['InstanceID'] : ''}`
    this.CmdbService.getDataByFullUrl(url + params).subscribe(data => {
      if (data.code == '000000') {
        this.getNoticeInstanceAndMaintain()
      } else {
        toastr["warning"](data.message);
      }
    })
  }
}