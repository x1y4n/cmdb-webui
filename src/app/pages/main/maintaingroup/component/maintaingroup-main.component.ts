import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient, HttpRequest, HttpResponse } from '@angular/common/http';
import { NzMessageService, UploadFile } from 'ng-zorro-antd';
import { Observable } from 'rxjs/Observable';
import * as FileSaver from 'file-saver';
import { CmdbService } from '../../../../core/service/cmdb-service.service';

import * as XLSX from 'xlsx';
import {
  FormBuilder,
  FormGroup,
  FormControl
} from '@angular/forms'
import { stringify } from 'querystring';

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({

  selector: 'maintaingroup-main',
  templateUrl: './../view/maintaingroup-main.component.html',
  styleUrls: ['base-style.css', './style.css']
})
export class MaintaingroupMainComponent implements OnInit {
  constructor(private fb: FormBuilder, private CmdbService: CmdbService) { }

  isNewMaintainer: Boolean = true;
  validateForm: FormGroup;
  controlArray: any = [
    { name: '维护组名称', key: 'groupName' },
    { name: '所属应用系统', key: 'label', lists: [], nzServerSearch: true },
    { name: '所属行政组', key: 'organizationID', lists: [] },
    { name: '管理员', key: 'groupManagerID', lists: [], nzServerSearch: true },
    { name: '成员', key: 'groupMemberIDs', lists: [], nzServerSearch: true, nzMode: 'multiple' },
  ];
  validateForm1: FormGroup
  controlArrayEdit: any = [
    { name: '维护组名称', key: 'maintainGroupID', lists: [] },
    { name: '所属应用系统', key: 'label' },
    { name: '管理员', key: 'groupManagerName' },
    { name: '成员', key: 'groupMemberIDs', lists: [], nzMode: 'multiple' },
  ];
  userName: String = ''
  allMaintainGroup: Array<any> = []
  groupManagerID: Number = 0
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
    for (let i of this.controlArrayEdit) {
      this.validateForm1.addControl(i.key, new FormControl());
    }
    this.userName = this.CmdbService.getUserName()
    if(this.userName !== 'cmdbadmin') this.isNewMaintainer = false
    this.getAttributesReference(3152, '')
    this.queryInstance()
    this.getAllUser('')
  }
  toggleMenu(val: Boolean) {
    this.isNewMaintainer = val
    if (!val) {
      this.resetValidateForm1()
      this.getAllMaintainGroup()
    }
  }
  // 获取所属应用系统
  getAttributesReference(val: Number, keyword: String): void {
    let url = `moduleAttributes/getAttributesReference2.do?attributesID=${val}&keyword=${keyword}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        let listArr: Array<any> = []
        if (val === 3152) {
          let arr = data.data.slice(0, 20);
          arr.forEach((ele: Object) => {
            listArr.push({
              label: `${ele['Name']}`,
              value: ele['Name']
              // value: ele['ID']
            })
          });
          this.controlArray[1].lists = listArr
        }
      }
    });
  }
  /**
   * 获取所有行政组
   * @param keyword 
   */
  queryInstance(): void {
    let url = `instance/queryInstance.do?moduleID=172&pageSize=30&pageNum=1`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        let listArr: Array<any> = []
        data.data.resultSet.forEach((ele: Object) => {
          listArr.push({
            label: `${ele['名称']}`,
            value: ele['ID']
          })
        });
        this.controlArray[2].lists = listArr
      }
    })
  }
  // 获取所有用户  管理员 成员
  getAllUser(keyword: String): void {
    let url = `user/getAllUser.do?keyword=${keyword}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        let listArr: Array<any> = []
        data.data.forEach((ele: Object) => {
          listArr.push({
            label: `${ele['username']}`,
            value: ele['id']
          })
        });
        this.controlArray[3].listsAll = listArr
        this.controlArray[3].lists = listArr.slice(0, 20)
        this.controlArray[4].listsAll = listArr
        this.controlArray[4].lists = listArr.slice(0, 20)
        this.controlArrayEdit[2].listsAll = listArr
        this.controlArrayEdit[3].listsAll = listArr
        this.controlArrayEdit[3].lists = listArr
      }
    });
  }
  getSelectValue(values: any, controlIndex: number) {
    // if (controlIndex === 3) {
    //   this.validateForm.value['运维负责人'] = values
    // } else if (controlIndex === 4) {
    //   this.validateForm.value['所属应用系统'] = values
    // }
  }
  // 获取所有维护组信息
  getAllMaintainGroup(): void {
    let url = `maintainGroup/getAllMaintainGroup.do?moduleID=172&pageSize=30&pageNum=1`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        let listArr: Array<any> = []
        data.data.forEach((ele: Object) => {
          listArr.push({
            label: `${ele['groupName']}`,
            value: ele['maintainGroupID']
          })
        });
        this.allMaintainGroup = data.data
        this.controlArrayEdit[0].listsAll = listArr
        this.controlArrayEdit[0].lists = listArr.slice(0, 20)
      }
    })
  }
  /**
   * 关键字查找
   * @param val 关键词
   * @param arrObj 源对象 
   */
  onvalueSearch(val: string, index: Number, form: Number) {
    if (form === 1) {
      if (index === 1) this.getAttributesReference(3152, val)
      if (index === 3) this.userSearch(val, this.controlArray[3])
      if (index === 4) this.userSearch(val, this.controlArray[4])
    } else {
      if (index === 0) this.userSearch(val, this.controlArrayEdit[0])
      if (index === 3) this.userSearch(val, this.controlArrayEdit[3])
    }
  }
  userSearch(keyword: string, arrObj: Object) {
    arrObj['lists'] = arrObj['listsAll'].filter((list: Object, i: number) => {
      return list['label'] && list['label'].toLocaleLowerCase().indexOf(keyword.toLocaleLowerCase()) !== -1
    })
  }

  onNgModelChange(val: Number, index: number): void {
    if (index === 0) {
      this.getMaintainMember(val)
      // let cObj =  this.allMaintainGroup.find(item => {
      //   return item.maintainGroupID === val
      // })
      // let groupManagerObj : Object
      // let arr : Array<any> =  this.controlArrayEdit[2].listsAll
      // groupManagerObj = arr.find((item: Object) => {
      //   return item['value'] == cObj.groupManagerID
      // })
      // this.validateForm1.patchValue({label: cObj.label, groupManagerName: groupManagerObj['label']})
      // this.groupManagerID = groupManagerObj['value']
    }
  }
  // 获取某个维护组详细信息
  // http://192.168.1.245:8080/webserver/maintainGroupMember/getMaintainMember.do?maintainGroupID=109
  getMaintainMember(id: Number): void {
    let url = `maintainGroupMember/getMaintainMember.do?maintainGroupID=${id}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == "000000") {
        let arr: Array<any> = data.data.maintainGroupMemberID.split(',')
        let ids: Array<any> = []
        arr.forEach(ele => {
          ids.push(+ele)
        });
        this.validateForm1.patchValue({
          label: data.data.Label,
          groupManagerName: data.data.GroupManagerName,
          groupMemberIDs: ids
        })
        this.groupManagerID = data.data.GroupManagerID
      } else {
        toastr["warning"](data.message);
      }
    })
  }
  resetValidateForm(): void {
    this.validateForm.reset()
  }
  saveValidateForm(): void {
    let url = `maintainGroup/newAddMaintainGroup.do`
    const { groupName, label, groupManagerID, organizationID, groupMemberIDs } = this.validateForm.value
    let groupMember = groupMemberIDs.join(',')
    let params = `groupName=${groupName}&label=${label}&groupManagerID=${groupManagerID}&organizationID=${organizationID}&groupMemberIDs=${groupMember}`
    this.CmdbService.getDataByFullUrl(`${url}?${params}`).subscribe(data => {
      if (data.code == "000000") {
        toastr["success"]("新建维护组成功成功", "提示：");
        this.resetValidateForm()
      } else {
        toastr["warning"](data.message);
      }
    })
  }
  resetValidateForm1(): void {
    this.validateForm1.reset()
  }
  saveValidateForm1(): void {
    // 修改维护组名称的时候 获取当前维护组详情 （所属应用系统id，名称  管理员id 名称）
    let url = `maintainGroup/newModifyMaintainGroup.do`
    const { maintainGroupID, groupMemberIDs } = this.validateForm1.value
    let groupMember = groupMemberIDs.join(',')
    let params = `maintainGroupID=${maintainGroupID}&groupManagerID=${this.groupManagerID}&groupMemberIDs=${groupMember}`
    this.CmdbService.getDataByFullUrl(`${url}?${params}`).subscribe(data => {
      if (data.code == "000000") {
        toastr["success"]("新建维护组成功成功", "提示：");
        this.resetValidateForm()
      } else {
        toastr["warning"](data.message);
      }
    })
  }
}