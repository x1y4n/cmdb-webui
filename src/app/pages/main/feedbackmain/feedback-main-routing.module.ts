import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FeedbackMainComponent } from './component/feedback-main.component'


const feedbackmainRoutes: Routes = [
    { path: '', component: FeedbackMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(feedbackmainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class FeedbackMainRoutingModule { }