import { Component } from '@angular/core'

@Component({
    template: `
        <ng-container *ngFor='let rela of relaData;let i=index'>
                                {{rela.ralationshipTypeName}}
                                <input class="form-control input-inline" placeholder="请输入或选择模型" [attr.list]="randomId" name="newModuleInsRela" />
                                <datalist [id]="randomId">
                                    <option *ngFor="let insName of relaIns[rela.ralationshipModule]" [value]='insName.name'>
                                </datalist>
                                <a class='btn btn-danger mt-repeater-remove' (click)='delIns(randomID)'><i class='fa fa-plus'></i></a>
                            </ng-container>
    `
})
// @Component({
//     template: `
//         111111111111111111111111111111111111
//     `
// })
export class dynSelComponent { }