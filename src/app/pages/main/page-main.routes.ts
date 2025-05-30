import { Route } from "@angular/router";
import { PageMainComponent } from "./component/page-main.component";

export const pageMainRoutes: Route[] = [
  {
    path: "",
    component: PageMainComponent,
    children: [
      {
        path: "",
        redirectTo: "front-page",
        pathMatch: "full",
      },
      {
        path: "front-page",
        loadChildren: "../frontpage/cmdb-frontpage.module#CmdbFrontPageModule",
      },
      {
        path: "business",
        loadChildren: "./modulemain/module-main.module#ModuleMainModule",
      },
      {
        path: "store-main",
        loadChildren: "./storemain/store-main.module#StoreMainModule",
      },
      {
        path: "resource-main",
        loadChildren: "./resourcemain/resource-main.module#ResourceMainModule",
      },
      {
        path: "home",
        loadChildren: "./home/home.module#HomeModule",
      },
      {
        path: "app-arch",
        loadChildren: "./apparch/app-arch.module#AppArchModule",
      },
      {
        path: "report-center",
        loadChildren: "./reportcenter/report-center.module#ReportCenterModule",
      },
      {
        path: "rela-main",
        loadChildren: "./relamain/rela-main.module#RelaMainModule",
      },
      {
        path: "icon-main",
        loadChildren: "./iconmain/icon-main.module#IconMainModule",
      },
      {
        path: "authority-main",
        loadChildren:
          "./authoritymain/authority-main.module#AuthorityMainModule",
      },
      {
        path: "feedback-main",
        loadChildren: "./feedbackmain/feedback-main.module#FeedbackMainModule",
      },
      {
        path: "cabinet-manage",
        loadChildren:
          "./cabinetmanage/cabinet-manage.module#CabinetManageModule",
      },
      // {
      //     path: 'auto-main',
      //     component: AutoMainComponent,
      //     children: [
      //         ...cmdbAutoCheckRoutes
      //     ]
      // },
      {
        path: "consume",
        loadChildren: "./consumemain/consume-main.module#ConsumeMainModule",
      },
      {
        path: "maintain",
        loadChildren: "./maintainmain/maintain-main.module#MaintainMainModule",
      },
      {
        path: "global-search",
        loadChildren: "../public/public.module#PublicModule",
      },
      {
        path: "hostserver-main/:id",
        loadChildren:
          "./hostservermain/hostserver-main.module#HostserverMainModule",
      },
      {
        path: "sync-topo/:id",
        loadChildren:
          "./hostservermain/hostserver-main.module#HostserverMainModule",
      },
      {
        path: "atom-main",
        loadChildren: "./atommain/atom.module#AtomModule",
      },
      {
        path: "maintaingroup-main",
        loadChildren:
          "./maintaingroup/maintaingroup-main.module#MaintaingroupMainModule",
      },
      {
        path: "maintaingroup-main-add/:id/:type",
        loadChildren:
          "./maintaingroup/maintaingroup-main-add.module#MaintaingroupMainAddModule",
      },
      {
        path: "configmodify-main",
        loadChildren:
          "./configmodifymain/configmodify-main.module#ConfigmodifyMainModule",
      },
      {
        path: "noagent-main",
        loadChildren: "./noagentmain/noagent-main.module#NoagentMainModule",
      },
      {
        path: "operational-audit",
        loadChildren:
          "./operationalaudit/operational-audit.module#OperationalAuditModule",
      },
      {
        path: "database",
        loadChildren: "./database/database.module#DatabaseModule",
      },
      {
        path: "data-maintenance",
        loadChildren: "./dataMaintenance/data-maintenance.module#DataMaintenanceModule",
      },
    ],
  },
];
