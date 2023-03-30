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
    { name: '所属应用系统', key: 'label', lists: []},
    { name: '所属行政组', key: 'organizationID', lists: [] },
    { name: '管理员', key: 'groupManagerID', lists: [] },
    { name: '成员', key: 'groupMemberIDs', lists: [], nzMode: 'multiple' },
    { name: '业务简称', key: 'systemCode' },
  ];
  validateForm1: FormGroup
  userName: String = this.CmdbService.getUserName()
  controlArrayEdit: any = [
    { name: '维护组名称', key: 'maintainGroupID', lists: [] },
    { name: '所属应用系统', key: 'label' },
    { name: '所属行政组', key: 'OrganizationName' },
    { name: '管理员', key: 'groupManagerID' },
    { name: '成员', key: 'groupMemberIDs', lists: [], nzMode: 'multiple' },
    { name: '业务简称', key: 'systemCode' },
  ];
  allMaintainGroup: Array<any> = []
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
      // if(i.key === 'groupManagerID') {
        this.validateForm1.addControl(i.key, new FormControl());
      // } else {
      //   this.validateForm1.addControl(i.key, new FormControl());
      // }
    }
    if (this.userName !== 'cmdbadmin') {
      this.toggleMenu(false)
      this.validateForm1.get('groupManagerID').disable()
      this.validateForm1.get('systemCode').disable()
    }
    this.validateForm1.get('label').disable()
    this.validateForm1.get('OrganizationName').disable()
    this.getAttributesReference(3152, '')
    this.queryInstance()
    this.getAllUser('')
  }
  toggleMenu(val: Boolean) {
    this.isNewMaintainer = val
    if (!val) {
      this.resetValidateForm1()
      this.getAllMaintainGroup()
    } else {
      this.validateForm.reset()
    }
  }
  // 获取所属应用系统
  getAttributesReference(val: Number, keyword: String): void {
    let url = `moduleAttributes/getAttributesReference.do?attributesID=${val}&keyword=${keyword}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        let listArr: Array<any> = []
        if (val === 3152) {
          data.data.forEach((ele: Object) => {
            listArr.push({
              label: `${ele['Name']}`,
              value: ele['Name']
            })
          });
          this.controlArray[1].listsAll = listArr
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
    let url = `instance/queryInstance.do?moduleID=172&pageSize=100&pageNum=1`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        let listArr: Array<any> = []
        data.data.resultSet.forEach((ele: Object) => {
          listArr.push({
            label: `${ele['名称']}`,
            value: ele['ID']
          })
        });
        this.controlArray[2].listsAll = listArr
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
        this.controlArray[3].lists = listArr
        this.controlArray[4].listsAll = listArr
        this.controlArray[4].lists = listArr
        this.controlArrayEdit[3].listsAll = listArr
        this.controlArrayEdit[3].lists = listArr
        this.controlArrayEdit[4].listsAll = listArr
        this.controlArrayEdit[4].lists = listArr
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
  // 获取当前用户维护组信息
  getAllMaintainGroup(): void {
    let url = `maintainGroupMember/getMaintainGroupByUser.do`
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
        this.controlArrayEdit[0].lists = listArr
        if(listArr.length > 0) { 
          this.validateForm1.patchValue({maintainGroupID: listArr[0].value})
          this.onNgModelChange(listArr[0].value, 0)
        }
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
    if (index === 0 && val) {
      this.getMaintainMember(val)
    }
  }
  // 获取某个维护组详细信息
  getMaintainMember(id: Number): void {
    let url = `maintainGroupMember/getMaintainMember.do?maintainGroupID=${id}`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == "000000") {
        let arr: Array<any> = data.data.maintainGroupMemberID ? data.data.maintainGroupMemberID.split(',') : []
        let ids: Array<any> = []
        arr.forEach(ele => {
          ids.push(+ele)
        });
        this.validateForm1.patchValue({
          label: data.data.Label,
          groupManagerID: data.data.GroupManagerID,
          groupMemberIDs: ids,
          OrganizationName: data.data.OrganizationName,
          systemCode: data.data.SystemCode
        })
      } else {
        toastr["warning"](data.message);
      }
    })
  }
  resetValidateForm(): void {
    this.validateForm.reset()
  }
  checkName(val: string){ 
    var regEn = /[`~!@#$%^&*+<>?:"{},.\/;'[\]]/im,
	  regCn = /[·！#￥：；“”‘、，|《。》？、【】[\]]/im;
    if(regEn.test(val) || regCn.test(val)) {
      return false;
    } else {
      return true
    }
  }
  saveValidateForm(): void {
    let url = `maintainGroup/newAddMaintainGroup.do`
    const { groupName, label, groupManagerID, organizationID, groupMemberIDs,systemCode } = this.validateForm.value
    if(!this.checkName(groupName)) return toastr["warning"]('维护组名称不支持输入特殊字符');
    if (!groupName || !label || !groupManagerID || !organizationID || !groupManagerID || !systemCode ) return toastr["warning"]('请输入完整信息');
    let groupMember = groupMemberIDs && groupMemberIDs.join(',')
    let params = `groupName=${groupName}&label=${label}&groupManagerID=${groupManagerID}&organizationID=${organizationID}&groupMemberIDs=${groupMember}&systemCode=${systemCode}`
    this.CmdbService.getDataByFullUrl(`${url}?${params}`).subscribe(data => {
      if (data.code == "000000") {
        toastr["success"]("新建维护组成功", "提示：");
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
    const { maintainGroupID, groupManagerID, groupMemberIDs, systemCode } = this.validateForm1.value
    if(!maintainGroupID) return toastr["warning"]('请选择维护组');
    let groupMember = groupMemberIDs && groupMemberIDs.join(',')
    let params = `maintainGroupID=${maintainGroupID}&groupManagerID=${groupManagerID}&groupMemberIDs=${groupMember}&systemCode=${systemCode}`
    this.CmdbService.getDataByFullUrl(`${url}?${params}`).subscribe(data => {
      if (data.code == "000000") {
        toastr["success"]("修改维护组成功", "提示：");
        this.resetValidateForm1()
        this.getAllMaintainGroup()
      } else {
        toastr["warning"](data.message);
      }
    })
  }
}