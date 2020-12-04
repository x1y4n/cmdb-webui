import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../../core/service/cmdb-service.service';
import {
  FormBuilder,
  FormGroup,
  FormControl
} from '@angular/forms'
import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
import { indexOf, values } from 'lodash';
import { fa_IR } from 'ng-zorro-antd';
registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({

  selector: 'hostserver-main',
  templateUrl: './../view/hostserver-main.component.html',
  styleUrls: ['./base-style.css', './style.css']
})

export class HostserverMainComponent implements OnInit {
  maintaingrouplist: Array<any> = [];
  maintainGroupID: Number = 0;
  activehost: Boolean = true;
  hostServerKeyword: String = '';
  pageIndex: number = 1;
  pageSize: number = 10;
  total: Number = 0;
  serverpageIndex: number = 1;
  serverpageSize: number = 10;
  servertotal: Number = 0;
  hostServerDataListAll: Array<any> = [];
  hostServerDataList: Array<any> = [];
  serverDataListAll: Array<any> = [];
  serverDataList: Array<any> = [];
  loading: Boolean = false;
  serverloading: Boolean = false
  orderBy: String = '';
  order: String = '';
  serverorderBy: String = '';
  serverorder: String = '';
  filterGender: Array<any> = [
    { text: 'male', value: 'male' },
    { text: 'female', value: 'female' }
  ];
  searchGenderList: Array<any> = [];

  allChecked1 = false;
  indeterminate1 = false;
  allChecked2 = false;
  indeterminate2 = false;
  advancedSearch: Object = {};
  isBatchEdit: Boolean = false

  // 服务器详情
  modalList: Array<any> = [];
  wait: any;
  title: string = '';
  newModInsFlag: Number = 1;

  modifiedloading: Boolean = false
  // 基础属性
  validateForm: FormGroup;
  controlArray: any = [
    { name: '名称', disabled: false, key: '名称' },
    { name: '状态', disabled: false, key: '状态', lists: [] },
    { name: '部署环境', disabled: false, key: '部署环境', lists: [] },
    { name: '运维负责人', disabled: false, key: '运维负责人', lists: [], nzServerSearch: true },
    { name: '所属应用系统', disabled: false, key: '所属应用系统', lists: [], nzServerSearch: true },
    { name: '是否为虚拟机', disabled: false, key: '是否为虚拟机', lists: [{ label: '是', value: 'true' }, { label: '否', value: 'false' }] }
  ];
  hasAutoFindHostField: Boolean = false
  patchHostValue: object = {}
  isEditAttrInfo: Boolean = false

  validateServerForm: FormGroup
  controlServerArray: any = [
    { name: '标签', key: '标签' },
    { name: '品牌', key: '品牌', lists: [] },
    { name: '产品序列号', key: '产品序列号', lists: [] },
    { name: '机柜编号', key: '机柜编号', lists: [], nzServerSearch: true },
    { name: '所在机柜内部坐标', key: '所在机柜内部坐标', lists: [], nzServerSearch: true },
    { name: 'U数', key: 'U数', lists: [{ label: '是', value: 'true' }, { label: '否', value: 'false' }] }
  ];

  validateFormServer: FormGroup;
  controlArrayServer: any = [
    { name: '时间范围', key: 'dateTime' },
    { name: '用户', key: 'username', lists: [] },
    {
      name: '类型', key: 'typeValue',
      lists: [{ label: '新增', value: '新增' }, { label: '修改', value: '修改' }, { label: '删除', value: '删除' }]
    },
  ];
  // 变更
  username: String = '';
  typeValue: String = '';
  startTime: string = '';
  endTime: string = '';
  modifiedListAll: Array<any> = [];
  modifiedList: Array<any> = [];
  modifiedtotal: number = 0
  modifiedpageSize: number = 10
  modifiedpageIndex: number = 1
  ModuleInstanceID: Number = 0
  selectedIDs: Array<any> = []
  selectedDatas: Array<any> = []
  serverColumn: Array<any> = []
  hostIDs: Array<any> = []  // 非自动发现主机

  removeHostOrServer: Boolean = false
  hostserverTitle: String = ''
  removerUserList: Array<any> = []
  removerUserListAll: Array<any> = []
  removerUserId: number = 0
  layerIndex: number = -1
  exportLoading: Boolean = false
  // 主机筛选字段
  filtersOfStatus: Array<any> = []
  filtersOfVirtualMachine: Array<any> = [
    { text: '是', value: '是'},
    { text: '否', value: '否' },
  ]
  filtersOfDeployEnv: Array<any> = []
  filterObject: Object = {
    status: "'运行中'",
    isVirtual: '',
    depEnvironment: ''
  }
  statusSelect: Array<any> = ['运行中']
  filterDropdownVisible: Boolean = false
  constructor(private fb: FormBuilder, private CmdbService: CmdbService) {
  }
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
    // 获取主机筛选字段
    this.getAttributesOption(2553, true)
    this.getAttributesOption(2630, true)
    this.validateForm = this.fb.group({});
    for (let i of this.controlArray) {
      this.validateForm.addControl(i.key, new FormControl());
    }
    this.validateServerForm = this.fb.group({});
    for (let i of this.controlServerArray) {
      this.validateServerForm.addControl(i.key, new FormControl());
    }
    this.validateFormServer = this.fb.group({});
    for (let i of this.controlArrayServer) {
      this.validateFormServer.addControl(i.key, new FormControl());
    }
    this.getMaintainGroupByUser()
    this.serverColumn = ['健康状态', '标签名称', '品牌', '型号', '产品序列号', '机柜编号',
      '所在机柜内部坐标', 'U数', '带外IP', '入库日期', '签收人', 'MA到期时间', '电源类型', '电源功率',
      '电源数量', '采购申请人', '采购项目', '采购原因', '合同号或采购流水号', '购买日期', '价格', '供应商', '服务商', '送货人',
      '入库人', '库存位置', '入库变更单号', '资产归属', '资产负责人', '资产编码', '财务编码', '财务条形码', '报废日期', '设备领用人',
      '出库日期', '出库变更单号', '用途描述', '开启超线程', '位置状态', '设备级别', '下架变更单号', '下架原因', '审计负责人', '审计状态',
      '最后审计时间']
    this.getAllUser('')
  }

  /**
   * 获取当前用户的维护组
   */
  getMaintainGroupByUser() {
    let url = 'maintainGroupMember/getMaintainGroupByUser.do'
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        if (!data.data || data.data.length === 0) {
          let userName = this.CmdbService.getUserName()
          toastr['warning'](`${userName}名下在CMDB中未找到任何维护组，如需维护主机服务器信息，请联系CMDB管理员创建维护组`)
        }
        this.maintaingrouplist = data.data
        if (data.data.length > 0) this.maintainGroupID = data.data[0].maintainGroupID
        this.getInstanceListByGroupID(83)
        this.getInstanceListByGroupID(82)
      }
    })
  }
  toggleMenu(val: Boolean) {
    this.activehost = val
    this.initData()
    this.searchData(true)
  }
  hostServerSearch() {
    this.pageIndex = 0
    this.serverpageIndex = 0
    this.getInstanceListByGroupID(this.activehost ? 83 : 82)
  }

  sort(sort: { key: string, value: string }): void {
    this.orderBy = sort.value ? sort.key : '';
    this.order = sort.value === "descend" ? "desc" : sort.value === 'ascend' ? 'asc' : '';
    this.getInstanceListByGroupID(83)
  }
  serversort(sort: { key: string, value: string }): void {
    this.serverorderBy = sort.value ? sort.key : '';
    this.serverorder = sort.value === "descend" ? "desc" : sort.value === 'ascend' ? 'asc' : '';
    this.getInstanceListByGroupID(82)
  }
  searchData(reset: boolean = false): void {
    if (reset) {
      this.pageIndex = 1;
      this.serverpageIndex = 1;
    }
    if (this.activehost) {
      this.hostServerDataList = this.hostServerDataListAll.slice(this.pageSize * (this.pageIndex - 1), this.pageSize * this.pageIndex)
    } else {
      this.serverDataList = this.serverDataListAll.slice(this.serverpageSize * (this.serverpageIndex - 1), this.serverpageSize * this.serverpageIndex)
    }
    this.refreshStatus()
  }

  updateFilter(value: string[]): void {
    this.searchGenderList = value;
    this.searchData(true);
  }

  filterChange(select: Array<any>, searchAddress: any) {
    this.filterDropdownVisible = false
    let arr: Array<any> = []
    select.forEach(ele => {
      arr.push("\'" + ele + "\'")
    });
    this.filterObject[searchAddress] = arr.join(',')
    this.getInstanceListByGroupID(83)
  }
  // 自定义筛选功能
  filterStatusChange(select: any) {
    this.statusSelect = select
  }
  resetStatus() {
    this.statusSelect = []
    this.filtersOfStatus.forEach(item => {
      item.byDefault = false
    })
    this.filterChange(this.statusSelect, 'status')
  }
  checkAll(value: boolean): void {
    if (this.activehost) {
      this.hostServerDataList.forEach(data => data.checked = value);
    } else {
      this.serverDataList.forEach(data => data.checked = value);
    }
    this.refreshStatus();
  }
  refreshStatus(): void {
    let allChecked1 = false
    let allUnChecked1 = false
    let hasChecked1 = false
    let allChecked2 = false
    let allUnChecked2 = false
    let hasChecked2 = false
    if (this.activehost) {
      allChecked1 = this.hostServerDataListAll.length > 0 && this.hostServerDataList.every(value => value.checked === true);
      allUnChecked1 = this.hostServerDataList.every(value => !value.checked);
      hasChecked1 = this.hostServerDataListAll.some(value => value.checked === true)
    } else {
      allChecked2 = this.serverDataListAll.length > 0 && this.serverDataList.every(value => value.checked === true);
      allUnChecked2 = this.serverDataList.every(value => !value.checked);
      hasChecked2 = this.serverDataListAll.some(value => value.checked === true)
    }

    if (this.activehost) {
      this.allChecked1 = allChecked1;
      this.indeterminate1 = (!allChecked1) && (!allUnChecked1) || (!allChecked1) && hasChecked1
    } else {
      this.allChecked2 = allChecked2;
      this.indeterminate2 = (!allChecked2) && (!allUnChecked2) || (!allChecked2) && hasChecked2
    }
    // 获取选中的主机/服务器信息
    if (this.activehost) {
      this.selectedDatas[this.pageIndex - 1] = []
      this.hostServerDataList.forEach(data => {
        if (data.checked) {
          this.selectedDatas[this.pageIndex - 1].push(data)
        }
      });
    } else {
      this.selectedDatas[this.serverpageIndex - 1] = []
      this.serverDataList.forEach(data => {
        if (data.checked) {
          this.selectedDatas[this.serverpageIndex - 1].push(data)
        }
      });
    }
    this.modalList.splice(0)
    this.selectedDatas.forEach(arr => {
      this.modalList.push(...arr)
    })
    this.modalList.forEach(item => {
      this.selectedIDs.push('ModuleInstanceID')
    })
  }
  maintainGroupChange() {
    this.hostServerKeyword = '';
    this.allChecked1 = false;
    this.indeterminate1 = false;
    this.allChecked2 = false;
    this.indeterminate2 = false
    this.pageIndex = 1;
    this.serverpageIndex = 1;
    this.selectedIDs.splice(0)
    this.selectedDatas.splice(0)
    this.resetFilters()
    this.getInstanceListByGroupID(83)
    this.getInstanceListByGroupID(82)
  }
  // 重置筛选数据
  resetFilters() {
    this.filtersOfStatus = [...this.filtersOfStatus]
    this.filtersOfVirtualMachine = [...this.filtersOfVirtualMachine]
    this.filtersOfDeployEnv = [...this.filtersOfDeployEnv]
    this.filterObject = {
      status: '',
      isVirtual: '',
      depEnvironment: ''
    }
  }
  initData() {
    this.hostServerKeyword = '';
    this.allChecked1 = false;
    this.indeterminate1 = false;
    this.allChecked2 = false;
    this.indeterminate2 = false
    this.pageIndex = 1;
    this.serverpageIndex = 1;
    this.selectedIDs.splice(0)
    this.selectedDatas.splice(0)
    this.filterObject = {
      status: '',
      isVirtual: '',
      depEnvironment: ''
    }
    if(this.activehost) {
      this.getInstanceListByGroupID(83)
    } else {
      this.getInstanceListByGroupID(82)
    }
  }
  /**
   * 根据模型id与维护组id获取实例
   */
  getInstanceListByGroupID(moduleID: number) {
    // let regex = "((25[0-5]|2[0-4]\\d|((1\\d{2})|([1-9]?\\d)))\\.){3}(25[0-5]|2[0-4]\\d|((1\\d{2})|([1-9]?\\d)))"
    // let isIp = false
    // this.hostServerKeyword.match(regex) ? isIp = true : isIp = false
    let url = ''
    // const {status, isVirtual, depEnvironment} = this.filterObject
    if (moduleID === 83) {
      url = `maintainGroup/getInstanceListByGroupID2.do?moduleID=${moduleID}`
        + `&maintainGroupID=${this.maintainGroupID}&pageSize=10000&pageNum=1&order=${this.order}&orderBy=${this.orderBy}`
        + `&keyword=${this.hostServerKeyword}&advancedSearch=${JSON.stringify(this.advancedSearch)}`
        + `&status=${this.filterObject['status']}&isVirtual=${this.filterObject['isVirtual']}&depEnvironment=${this.filterObject['depEnvironment']}`
      this.loading = true;
    } else {
      url = `maintainGroup/getInstanceListByGroupID2.do?moduleID=${moduleID}`
        + `&maintainGroupID=${this.maintainGroupID}&pageSize=10000&pageNum=1&order=${this.serverorder}&orderBy=${this.serverorderBy}`
        + `&keyword=${this.hostServerKeyword}&advancedSearch=${JSON.stringify(this.advancedSearch)}`
        + ``
      this.serverloading = true
    }
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        if (moduleID === 83) {
          this.hostServerDataListAll = data.data.resultSet
          this.hostServerDataListAll.forEach(item => {
            item.checked = false
          });
          this.total = data.data.resultCount
        } else {
          this.serverDataListAll = data.data.resultSet
          this.serverDataListAll.forEach(item => {
            item.checked = false
          });
          this.servertotal = data.data.resultCount
        }
        this.searchData(true)
      } else {
        toastr["warning"](data['message']);
      }
      moduleID === 83 ? this.loading = false : this.serverloading = false
     
    })
  }
  /**
   * 双击查看主机详情信息
   */
  async showDetail(val: Object) {
    this.newModInsFlag = 1
    this.removeHostOrServer = false
    this.modalList.splice(0)
    this.modalList.push(val)
    this.ModuleInstanceID = val['ModuleInstanceID']
    this.isBatchEdit = false
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.hostIDs = [val['ModuleInstanceID']]
    this.getHostFieldWithNotAutofind()
    this.modalList.forEach((model: Object, modelIndex: number) => {
      this.getRelationshipedInstance(model, modelIndex)
    })
    this.validateFormServer.patchValue({ 'dateTime': [new Date(new Date().getTime() - 24 * 60 * 60 * 1000), new Date()] })
    this.onTimeChange([new Date(new Date().getTime() - 24 * 60 * 60 * 1000), new Date()])
    this.getRecord()
    // 获取运维负责人 所属应用系统id信息
    if (this.activehost) {
      this.getAttributesOption(2553, false)
      this.getAttributesOption(2630, false)
      await this.getAttributesReference(2572, '')
      await this.getAttributesReference(3152, '')
      let maintainObj = this.controlArray[3].lists.find((item: Object) => {
        return item['label'] == val['运维负责人']
      })
      let maintainId = maintainObj ? maintainObj.value : ''
      let labelObj = this.controlArray[4].lists.find((item: Object) => {
        return item['label'] === val['所属应用系统']
      })
      let labelId = labelObj ? labelObj.value : ''
      let virtual: String = val['是否为虚拟机'] === '是' ? 'true' : 'false'
      this.controlArray[3].selectedDate = maintainId
      this.controlArray[4].selectedDate = labelId
      this.patchHostValue = {
        '名称': val['名称'], '状态': val['状态'], '部署环境': val['部署环境'], '运维负责人': val['运维负责人'], '所属应用系统': val['所属应用系统'], '是否为虚拟机': virtual
      }
      this.validateForm.patchValue({
        '名称': val['名称'], '状态': val['状态'], '部署环境': val['部署环境'], '运维负责人': val['运维负责人'], '所属应用系统': val['所属应用系统'], '是否为虚拟机': virtual
      })
      this.title = '主机详情'
    } else {
      this.getAttributesOption(204, false)
      this.validateServerForm.patchValue({
        '标签': val['标签'], '品牌': val['品牌'], '产品序列号': val['产品序列号'],
        '机柜编号': val['机柜编号'], '所在机柜内部坐标': val['所在机柜内部坐标'], 'U数': val['U数']
      })
      this.title = '服务器详情'
    }
    this.isEditAttrInfo = false
    this.showLayer(this.modalList);
  }
  getSelectValue(values: any, controlIndex: number) {
    if (controlIndex === 3) {
      this.validateForm.value['运维负责人'] = values
    } else if (controlIndex === 4) {
      this.validateForm.value['所属应用系统'] = values
    }
  }
  /**
   * 获取主机关系信息
   */
  getRelationshipedInstance(model: Object, modelIndex: number) {
    let url = `instance/getRelationshipedInstance.do?moduleID=${this.activehost ? 83 : 82}` +
      `&instanceID=${model['ModuleInstanceID']}&from=1&to=99999`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        this.modalList[modelIndex]['allRelaGroup'] = data.data
      }
    });
  }
  /**
   * 获取主机的非自动发现字段
   */
  getHostFieldWithNotAutofind() {
    let url = `instance/getHostFieldWithNotAutofind.do?hostIDs=${this.hostIDs.join(',')}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        this.hasAutoFindHostField = false
        this.controlArray.forEach((item: string, index: number) => {
          if (data.data.indexOf(item['name']) === -1) {
            this.validateForm.get(item['name']).disable()
          } else {
            this.hasAutoFindHostField = true
            this.validateForm.get(item['name']).enable()
          }
        });
      }
    });
  }
  /**
   * attributesID=204 主机品牌列表
   * 
   */
  getAttributesOption(val: Number, isFilter: Boolean): void {
    let url = `moduleAttributes/getAttributesOption.do?attributesID=${val}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        let listArr: Array<any> = []
        data.data[0].Value.split(',').forEach((ele: string) => {
          if (isFilter) {
            listArr.push({
              text: ele,
              value: ele,
              byDefault: ele === '运行中'
            })
          } else {
            listArr.push({
              label: ele,
              value: ele.toUpperCase()
            })
          }
        });
        console.log(this.filtersOfStatus)
        if (val === 2553 && isFilter) this.filtersOfStatus = listArr
        if (val === 2630 && isFilter) this.filtersOfDeployEnv = listArr
        if (val === 2553 && !isFilter) this.controlArray[1].lists = listArr
        if (val === 2630 && !isFilter) this.controlArray[2].lists = listArr
        if (val === 204 && !isFilter) this.controlServerArray[1].lists = listArr
      }
    });
  }
  getAttributesReference(val: Number, keyword: String) {
    return new Promise((resolve, reject) => {
      let url = `moduleAttributes/getAttributesReference.do?attributesID=${val}&keyword=${keyword}`
      this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        if (data.code == '000000') {
          let listArr: Array<any> = []
          if (val === 2572) {
            let arr = data.data
            arr.forEach((ele: Object) => {
              listArr.push({
                label: `${ele['Name']}|${ele['工号']}|${ele['部门']}`,
                value: ele['ID']
              })
            });
            this.controlArray[3].lists = listArr
          }
          if (val === 3152) {
            let arr = data.data
            arr.forEach((ele: Object) => {
              listArr.push({
                label: `${ele['Name']}`,
                value: ele['ID']
              })
            });
            this.controlArray[4].lists = listArr
          }
          resolve("ok");
        }
      });
    });
  }
  /**
   * 获取关系信息
   */

  /**
   * 远程搜索
   */
  onSearch(val: String, controlIndex: number) {
    if (controlIndex === 3) {
      this.getAttributesReference(2572, val)
    }
    if (controlIndex === 4) {
      this.getAttributesReference(3152, val)
    };
  }
  // 弹窗
  showLayer(row: any) {
    const that = this
    setTimeout(() => {
      this.layerIndex = layer.open({
        type: 1,
        title: [that.title, 'text-align: left;font-size: 18px;font-weight: 600'],
        content: $(`#${row['名称']}`),
        area: ['1150px', '650px'],
        shade: 0,
        maxmin: false,
        moveOut: true,
        offset: 'auto',
        zIndex: layer.zIndex,
        success: function (layero: any) {
          layer.setTop(layero);
          layer.close(that.wait);
        },
        end: function () {
          //右上角关闭回调
          layer.close(that.wait);
        },
      });
    }, 500);
  }

  editAttrInfo(): void {
    this.isEditAttrInfo = true
  }
  saveAttrInfo(): void {
    let url = `instance/batchModifyHost.do`
    const modifyInstances: Array<any> = []
    let batchModifyInstanceIDs: Array<any> = []
    this.modalList.forEach(modal => {
      batchModifyInstanceIDs.push(modal.ModuleInstanceID)
    })
    let editKeys = Object.keys(this.validateForm.value)
    let batchModifyInstanceField = {}
    editKeys.forEach(item => {
      if(this.validateForm.value[item]) {
        batchModifyInstanceField[item] = this.validateForm.value[item]
      }
    })
    let params = {
      moduleID: this.activehost ? 83 : 82,
      batchModifyInstanceIDs: batchModifyInstanceIDs,
      batchModifyInstanceField: batchModifyInstanceField,
      modifyInstances: modifyInstances,
    }
    this.CmdbService.postDataByFullUrl(url, params, "application/json").subscribe((data) => {
      if (data["code"] == "000000") {
        toastr["success"]("编辑成功", "提示：");
        this.isEditAttrInfo = false
        this.getInstanceListByGroupID(83)
        layer.close(this.layerIndex);
      } else {
        toastr["warning"](data['message']);
      }
    });
  }
  cancelEditAttrInfo(): void {
    this.isEditAttrInfo = false
    this.validateForm.reset();
    if (this.title === '主机详情') {
      this.validateForm.patchValue(this.patchHostValue)
    }
  }

  onTimeChange(result: Array<any>): void {
    if (!result || result.length === 0) {
      this.startTime = ''
      this.endTime = ''
    } else {
      this.startTime = this.formatDateTime(result[0])
      this.endTime = this.formatDateTime(result[1])
    }
  }

  onTimeOk(result: Date): void {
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

  /**
   * 操作
   */
  async editDetail() {
    if (this.selectedIDs.length === 0) {
      return toastr["warning"](`请选择编辑的主机`);
    }
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    // 重置当前弹框
    this.newModInsFlag = 1
    this.hostIDs = this.selectedIDs
    this.getHostFieldWithNotAutofind()

    this.validateForm.reset();
    this.getAttributesOption(2553, false)
    this.getAttributesOption(2630, false)
    await this.getAttributesReference(2572, '')
    await this.getAttributesReference(3152, '')
    this.showLayer(this.modalList)
    this.removeHostOrServer = false
    this.title = '批量编辑'
    this.isBatchEdit = true
  }
  // 弹窗
  showLayerRemove(row: any) {
    const that = this
    setTimeout(() => {
      layer.open({
        type: 1,
        title: [that.title, 'text-align: left;font-size: 18px;font-weight: 600'],
        content: $(`#${row['名称']}`),
        area: ['1150px', '650px'],
        shade: 0,
        maxmin: false,
        moveOut: true,
        offset: 'auto',
        zIndex: layer.zIndex,
        btn: ['保存', '取消'],
        success: function (layero: any) {
          layer.setTop(layero);
          layer.close(that.wait);
        },
        end: function () {
          //右上角关闭回调
          layer.close(that.wait);
        },
        yes: function (index: number, layero: any) {
          that.toRemove(index)
        },
        btn2: function (index: number, layero: any) {
          layer.close(index);
          that.toCancelRemove()
          //return false 开启该代码可禁止点击该按钮关闭
        },
      });
    }, 500);
  }
  // 获取移交维护组管理员
  getAllUser(keyword: String): void {
    let url = `moduleAttributes/getAttributesReference.do?attributesID=2572&keyword=${keyword}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        data.data.forEach((item: Object) => {
          item['label'] = `${item['Name']}|${item['工号']}|${item['部门']}`
        });
        this.removerUserListAll = data.data
        this.initReceiverData(keyword)
      }
    });
  }
  // 只展示前二十条数据
  initReceiverData(keyword: String) {
    let filterData = [...this.removerUserListAll]
    filterData = filterData.filter(item => {
      return item.Name.indexOf(keyword) !== -1
    })
    this.removerUserList = filterData.slice(0,20)
  }
  removerUserChange() {
    // let receiverObj = this.removerUserList.find(item => {
    //   return item.ID === this.removerUserId
    // }) || {}
    // this.receiver = {
    //   id: receiverObj.ID,
    //   gonghao: receiverObj['工号'],
    //   name: receiverObj.Name,
    //   dept: receiverObj['部门']
    // }
  }
  /**
   * 移交主机
   */
  transferHost(): void {
    if (this.selectedIDs.length === 0) {
      return toastr["warning"](`请选择移交的主机`);
    }
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.removeHostOrServer = true
    this.title = '移交'
    this.hostserverTitle = '要移交的主机列表'
    this.showLayerRemove(this.modalList);
  }
  /**
   * 下架服务器
   */
  removeServer(): void {
    if (this.selectedIDs.length === 0) {
      return toastr["warning"](`请选择下架的服务器`);
    }
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.removeHostOrServer = true
    this.title = '下架'
    this.hostserverTitle = '要下架的服务器列表'
    this.showLayerRemove(this.modalList);

  }
  toRemove(closeIndex: number) {
    if (this.title == '移交') {
      this.toTransferHost(closeIndex)
    } else {
      this.toOffServerFromCabinet(closeIndex)
    }
  }
  // 移交主机
  toTransferHost(closeIndex: number) {
    let url = `maintainGroup/transferHost.do`
    let receiverObj = this.removerUserList.find(item => {
      return item.ID === this.removerUserId
    }) || {}
    let receiver = {
      id: receiverObj.ID,
      gonghao: receiverObj['工号'],
      name: receiverObj.Name,
      dept: receiverObj['部门']
    }
    let hosts: Array<any> = []
    this.selectedDatas.forEach(item => {
      hosts.push(...item)
    })
    hosts = hosts.map((item: any) => {
      return {
        instanceID: item.InstanceID,
        hostId: item.ModuleInstanceID,
        hostName: item['名称'],
        IP: item.ip,
        yunweifuzeren: item['运维负责人']
      }
    })
    let params = {receiver, hosts}
    this.CmdbService.postDataByFullUrl(url, params, "application/json").subscribe((data) => {
      if (data['code'] == "000000") {
        toastr["success"]("移交已发起，等待接收人在OA-事务中心处理", "提示：");
        layer.close(closeIndex);
        this.getInstanceListByGroupID(83)
      } else {
        toastr["warning"](data['message']);
      }
    });
  }
  // 下架服务器
  toOffServerFromCabinet(closeIndex: number) {
    let url = `maintainGroup/offServerFromCabinet.do`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        layer.close(closeIndex);
      }
    });
  }
  toCancelRemove() {

  }
  /**
   * 导出服务器或主机
   */
  exportHost(): void {
    this.exportLoading = true
    let url = `${config.webServer}instance/exportInstanceForMaintain.do`
    let that = this
    var xhr = new XMLHttpRequest();
    xhr.open('post', url, true);
    xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhr.responseType = "blob"; // 返回类型blob
    xhr.withCredentials = true;
    xhr.send(`moduleID=${this.activehost ? 83 : 82}&groupID=${this.maintainGroupID}`)
    xhr.onreadystatechange = function () {
      if (xhr.readyState == 4 && xhr.status == 200) {
        var blob = xhr.response;
        var fileName = that.activehost ? '主机实例.xlsx' : '服务器实例.xlsx';
        if (window.navigator.msSaveOrOpenBlob) {			// IE浏览器下
          navigator.msSaveBlob(blob, fileName);
        } else {
          var link = document.createElement("a");
          link.href = window.URL.createObjectURL(blob);
          link.download = fileName;
          link.click();
          window.URL.revokeObjectURL(link.href);
        }
        that.exportLoading = false;
      }
    };

  }

  /**
   * 变更记录
   */
  getRecord() {
    this.modifiedpageIndex = 1;
    let username = this.validateFormServer.value.username || ''
    let typeValue = this.validateFormServer.value.typeValue || ''
    this.modifiedloading = true
    let url = `warehouse/getRecord.do?moduleID=${this.activehost ? 83 : 82}&instanceID=${this.ModuleInstanceID}&startTime=${this.startTime}&endTime=${this.endTime}&username=${username}&type=${typeValue}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        this.modifiedListAll.splice(0)
        data.data.forEach((item: any) => {
          item['info'] = item['description'] && item['description'].match(/(?<=\[).*?(?=\])/g) || []
          // 判断变更类型
          const arr = ['新增', '修改', '删除']
          arr.forEach(ele => {
            if (item['content'].indexOf(ele) !== -1) {
              item['attr'] = ele
            }
          })
          if (item.description == null) {
            const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': '', 'oldData': '', 'newData': item.content.substring(item.content.indexOf(" "), item.content.length), 'time': item.time,'changeFormNumber': item.changeFormNumber, 'attr': item.attr }
            this.modifiedListAll.push(T)
          } else {
            var fit = item.content.substring(item.content.indexOf(" "), item.content.indexOf("关")).trim()
            if (fit == '删除' || fit == '新增' || fit == '新增-待审批') {
              const L = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': ' ', 'oldData': item.content.substring(item.content.indexOf(" "), item.content.indexOf("系") + 1).trim(), 'newData': item.description.substring(item.description.indexOf("与"), item.description.indexOf("系") + 1), 'time': item.time,'changeFormNumber': item.changeFormNumber, 'attr': item.attr }
              this.modifiedListAll.push(L)
            } else {
              if (item.description.indexOf('[') != -1) {
                for (let temp of item.description.split('，')) {
                  if (temp.length > 0) {
                    temp = temp + '，'
                    const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': temp.substring(temp.indexOf("[") + 1, temp.indexOf("]由")), 'oldData': temp.substring(temp.indexOf("由[") + 2, temp.indexOf("]改")), 'newData': temp.substring(temp.indexOf("为[") + 2, temp.indexOf("]，")), 'time': item.time,'changeFormNumber': item.changeFormNumber, 'attr': item.attr }
                    this.modifiedListAll.push(T)
                  }
                }
              } else {
                const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': '', 'oldData': '', 'newData': item.description, 'time': item.time,'changeFormNumber': item.changeFormNumber, 'attr': item.attr }
                this.modifiedListAll.push(T)
              }
            }
          }
        });
        this.modifiedtotal = this.modifiedListAll.length
        this.initModifiedData()
      }
      this.modifiedloading = false
    });
  }
  initModifiedData() {
    this.modifiedList = this.modifiedListAll.slice((this.modifiedpageIndex - 1) * this.modifiedpageSize, this.modifiedpageIndex * this.modifiedpageSize)
  }
  resetSearch() {
    this.validateFormServer.reset()
  }
  queryModification() {
    this.getRecord()
  }
}