import { Component, OnInit, EventEmitter, Input, OnChanges, SimpleChange, SimpleChanges, Output } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { CmdbService } from "../../../../core/service/cmdb-service.service";

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({
  selector: "node-detail",
  templateUrl: "./../view/node-detail.component.html",
  styleUrls: ["node-detail.css"],
})
export class NodeDetailComponent implements OnChanges,OnInit {
  constructor(private CmdbService: CmdbService) {}
  @Input() nodeInfo: Object = {};
  @Output() getTopo = new EventEmitter() 
  @Output() editNode = new EventEmitter()
  ngOnInit() {}
  ngOnChanges(changes: SimpleChanges) {
    const nodeInfoChange: SimpleChange = changes["nodeInfo"];
  }

  /**
   * 编辑节点
   */
  toEditNode() {
    this.editNode.emit(this.nodeInfo)
  }
  /**
   * 删除节点
   */
  deleteNode() {
    let url = this.nodeInfo['objType'] === 'cluster' ? 
     `businessTopo/deleteCluster.do?id=${this.nodeInfo['id']}&bizId=${this.nodeInfo['parent'].id}`:
     `businessTopo/deleteComponent.do?id=${this.nodeInfo['id']}&clusterId=${this.nodeInfo['parent'].id}`
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.getTopo.emit(true)
      } else {
        toastr['error'](data.message)
      }
    });
  }
}
