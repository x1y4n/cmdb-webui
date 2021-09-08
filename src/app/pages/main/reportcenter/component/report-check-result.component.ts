import { Component, OnInit, Input } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
registerLocaleData(zh);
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
  selectedState = "0";
  selectedSpace = -1;
  selectedRoom = -1;
  spaceList: any = [];
  roomList: any = [];
  rate = "";
  dateRange: any = [];

  total: number = 0;
  listOfDisplayData: Array<any> = [];
  _pageIndex: number = 1;
  _pagesize: number = 10;
  loadingData = false;

  constructor(
    private sanitizer: DomSanitizer,
    private CmdbService: CmdbService
  ) {}
  ngOnInit() {
    this.querySpace();
    this.getRatio();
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
  searchData(reset: boolean = false) {
    if (reset) {
      this._pageIndex = 1;
    }
    this.loadingData = true;

    let url = `patrolStatistics/patrolStatistics`;
    let tempspace = this.selectedSpace == -1 ? "" : this.selectedSpace;
    let temproom = this.selectedRoom == -1 ? "" : this.selectedRoom;
    let param =
      "pageSize=" +
      this._pagesize +
      "&pageNum=" +
      this._pageIndex +
      "&csId=" +
      tempspace +
      "&jfId=" +
      temproom +
      "&patrolStatus=" +
      this.selectedState +
      "&startTime=" +
      this.startTime +
      "&endTime=" +
      this.endTime;
    this.CmdbService.postDataByFullUrl(url, param).subscribe((data) => {
      if (data["code"] == "000000") {
        this.loadingData = false;
        this.total = data.data.resultCount;
        this.listOfDisplayData = data.data.resultSet;
      }
    });
  }
  getRatio(): void {
    let url = `patrolStatistics/getPatrolRatio`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data: any) => {
      if (data.code == "000000") {
        this.rate = data.data;
      }
    });
  }
  querySpace(): void {
    this.selectedSpace = -1;
    let url = `patrolStatistics/getAllPlace`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data: any) => {
      if (data.code == "000000") {
        this.spaceList = data.data;
      }
    });
  }
  queryRoom(): void {
    this.selectedRoom = -1;
    let url = `patrolStatistics/getEngineRoomByPlaceId?placeId=${this.selectedSpace}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data: any) => {
      if (data.code == "000000") {
        this.roomList = data.data;
      }
    });
  }
}
