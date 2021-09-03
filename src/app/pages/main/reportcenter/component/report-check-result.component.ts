import { Component, OnInit, Input } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import {
  echartsHostStatusRateData,
  echartsHostTypeData,
  echartsHostEnvData,
  echartsLinuxVersionData,
} from "./data";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { ReportService } from "../report-service";

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "report-check-result",
  templateUrl: "./../view/report-check-result.component.html",
  styleUrls: ["./report-check-result.css"],
})
export class ReportCheckResultComponent implements OnInit {
  pageLoading: boolean = false;
  startTime: string = "";
  endTime: string = "";
  selectedState = "全部";
  selectedSpace = "全部";
  selectedRoom = "全部";
  spaceList: any = [];
  roomList: any = [];
  rate = "-";

  total: number = 0;
  listOfDisplayData: Array<any> = [];
  _pageIndex: number = 1;
  _pagesize: number = 10;
  loadingData = false;
  displayData: Array<any> = [];
  selectedPerson: any = "";
  selectedGroup: any = "";
  constructor(
    private sanitizer: DomSanitizer,
    private CmdbService: CmdbService
  ) {}
  ngOnInit() {
    this.queryInstance();
  }
  formatDate(date: any) {
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? "0" + m : m;
    var d = date.getDate();
    d = d < 10 ? "0" + d : d;

    return y + "-" + m + "-" + d;
  }
  onTimeChange(result: Array<any>): void {
    if (!result || result.length === 0) {
      this.startTime = "";
      this.endTime = "";
    } else {
      this.startTime = this.formatDate(result[0]);
      this.endTime = this.formatDate(result[1]);
    }
  }
  currentPageDataChange($event: Array<any>): void {
    // this.displayData = $event;
    this.displayData = this.listOfDisplayData.slice(
      this._pagesize * (this._pageIndex - 1),
      this._pagesize * this._pageIndex
    );
  }
  queryInstance(): void {
    let url = `patrolStatistics/getAllPlace`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data: any) => {
      if (data.code == "000000") {
        this.spaceList = data.data;
      }
    });
  }
}
