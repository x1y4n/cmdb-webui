import { Route } from '@angular/router'
import { PageloginComponent  } from './component/page-login.component'
export const routes:Route[] = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: PageloginComponent
        
    }
]