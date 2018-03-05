import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AutoMainComponent } from '../main/component/auto-main.component';
import { AutoFrontPageComponent } from './component/auto-frontpage.component'
import { AutoHistoryPageComponent } from './component/auto-historypage.component'
import { AutoMachineDetailComponent } from './component/auto-machine-detail.component'
import { AutoFrontDetailComponent } from './component/auto-front-detail.component'
import { AutoInsideDetailComponent } from './component/auto-inside-detail.component'


export const cmdbAutoCheckRoutes: Routes = [
    {
        path: '',
        component: AutoFrontPageComponent,
        pathMatch: 'full'
    },
    {
        // 首页任务列表
        path: 'auto-frontpage',
        component: AutoFrontPageComponent,
    }, {
        // 查看任务详情页面
        path: 'auto-inside-detail/:id',
        component: AutoInsideDetailComponent
    },
    {
        // 执行历史
        path: 'auto-history',
        component: AutoHistoryPageComponent,
    }, {
        // 查看任务详情页面
        path: 'auto-machine-detail/:id',
        component: AutoMachineDetailComponent

    },

    {
        // 新建编辑任务界面
        path: 'auto-front-detail/:id',
        component: AutoFrontDetailComponent
    }
];