import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { Observable } from "rxjs/Observable";
import { Observer } from "rxjs/Observer";
import { ConfigService } from "../config.service";

@Component({
  selector: "configmodify-report-edit",
  templateUrl: "./../view/configmodify-report-edit.component.html",
  styleUrls: ["./configmodify-report-edit.css"],
})
export class ConfigmodifyReportEditComponent implements OnInit {
  pageHeight: number;
  validateForm: FormGroup;
  listOfOption: Array<any> = [
    {
      label: "a10",
      value: "a10",
    },
    { label: "c12", value: "c12" },
  ];
  multipleValue = ["a10", "c12"];

  constructor(private fb: FormBuilder, private configService: ConfigService) {
    this.validateForm = this.fb.group({
      userName: ["", [Validators.required], [this.userNameAsyncValidator]],
      reports: [null, [Validators.required]],
      email: [null, [Validators.required]],
      frequency: [null, [Validators.required]],
    });
  }
  ngOnInit() {
    this.pageHeight = document.documentElement.clientHeight - 110;

    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
  }
  submitForm = ($event: any, value: any) => {
    $event.preventDefault();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsDirty();
      this.validateForm.controls[key].updateValueAndValidity();
    }
    console.log(value);
  };

  userNameAsyncValidator = (control: FormControl) =>
    Observable.create((observer: Observer<ValidationErrors>) => {
      if (!control.value) {
        observer.next({ expty: true });
      } else if (control.value.length > 20) {
        observer.next({ maxLength: true });
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  resetForm(): void {
    this.configService.setListInfo(true);
  }
  toSave(event: any, isStart?: boolean) {
    this.configService.setListInfo(true);
  }
}
