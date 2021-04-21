import { Component, OnInit, Input } from "@angular/core";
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
export class NodeDetailComponent implements OnInit {
  constructor(private CmdbService: CmdbService) {}
  @Input() nodeInfo: Object = {};
  ngOnInit() {}

  /**
   * 编辑节点
   */
  editNode() {}
  /**
   * 删除节点
   */
  deleteNode() {}
}
