import { Component, OnInit, Input, ElementRef, Renderer, EventEmitter, AfterViewInit, OnChanges, SimpleChanges, SimpleChange } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterState } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { CmdbService } from '../../service/cmdb-service.service';
declare var config: any;
declare var $: any;

@Component({
    selector: "zork-menu",
    templateUrl: "././../view/zork-menu.component.html"
})
export class ZorkMenuComponent implements OnInit, AfterViewInit, OnChanges {
    data: any;
    rootdata: any[] = [];
    currentRouter: string;

    @Input()
    owertype: string = '';
    @Input()
    parentID: string;
    @Input()
    level: string;
    @Input()
    id:string = ''

    constructor(private router: Router,
        private activateRoute: ActivatedRoute,
        private titleService: Title,
        private service: CmdbService,
        private sanitizer: DomSanitizer,
        private renderer: Renderer) {

    }

    ngOnInit() {
        
    }

    initStatus() {
        // this.activateRoute.children[0].params.subscribe(params => {
            // let id:any = params['id'];
            // if(id == null) {
            //     id = params['params'].split('%%')[0]
            // }
            
            // let item: Array<any> = $('.' + this.id);
            // if(item == null) {
            //     return;
            // }
            
            // let rootClass = document.getElementsByClassName("nav-item start active");
            // if (rootClass.length > 0) {
            //     rootClass[0].setAttribute("class", "nav-item");
            // }
            // let clazz = document.getElementsByClassName("nav-item active");
            // if (clazz.length > 0) {
            //     clazz[0].setAttribute("class", "nav-item");
            // }
            // let ili = item[0].parentElement;
            // ili.setAttribute("class", "nav-item active");
            // let ro = this.findParentElement(item[0].parentElement);
            // ro.setAttribute("class", "nav-item start active");
        // })
    }

    ngAfterViewInit() {
        
        this.setMenu();
        
    }

    setMenu() {
        let url = "dyn/ITreeNodeService/GetMenuItem";
        url += "?owerType=" + this.owertype + "&parentID=" + this.parentID + "&level=" + this.level;

        this.service.getData(url, true).subscribe(data => {
            if (data["code"] == "000000") {
                this.data = data["data"];
                this.rootdata = this.data["Children"];
                this.getRowData(this.rootdata);
                this.initStatus()
            }
        });
    }

    getRowData(basedata: any) {
        if(document.getElementById("ul1") == null) {
            return;
        }
        let rootHtml = `
          <li class="sidebar-toggler-wrapper hide">
                <div class="sidebar-toggler">
                    <span></span>
                </div>
            </li> 
             <li class="sidebar-search-wrapper">
              <div class="sidebar-search" ></div>
             </li>`;
        if (basedata != null) {
            let sel = " start active";  //是否选中
            basedata.forEach((rodata: any) => {
                let Feildsicon = rodata["Feilds"]["Icon"];
                let ico = (Feildsicon == undefined || Feildsicon == "") ? "icon-bulb" : Feildsicon;
                let htmlData = "<li class=\"nav-item\" name=\"root\" [class.active]=\"\">";
                htmlData += "<a class=\" nav-toggle\" >";
                htmlData += "<i class=\"" + ico + "\"></i>";
                htmlData += "<span class=\"title\"> " + rodata["TreeNodeName"] + "</span>";
                htmlData += "<span class=\"selected\"></span>";
                htmlData += "<span class=\"arrow\"></span> </a>";
                htmlData += this.setChildrenData(rodata["Children"]);
                htmlData += "</li>";
                rootHtml += htmlData;
            });
        }
        document.getElementById("ul1").innerHTML = rootHtml;
        let commonas = document.getElementsByClassName('nav-link');
        for (let i = 0; i < commonas.length; i++) {
            let element = new ElementRef(commonas[i]).nativeElement;
            let attr = commonas[i].getAttribute('link');
            this.renderer.listen(element, 'click', () => {
                if (attr != null) {
                    this.navigate(attr);
                }
                let rootClass = document.getElementsByClassName("nav-item start active");
                if (rootClass.length > 0) {
                    rootClass[0].setAttribute("class", "nav-item");
                }
                let clazz = document.getElementsByClassName("nav-item active");
                if (clazz.length > 0) {
                    clazz[0].setAttribute("class", "nav-item");
                }
                let ili = commonas[i].parentElement;
                ili.setAttribute("class", "nav-item active");
                let ro = this.findParentElement(commonas[i].parentElement);
                ro.setAttribute("class", "nav-item start active");
                //console.log("root :" + ro.getAttribute("name") + "-" + ro.classList);
            });
        }
    }

    setChildrenData(children: any) {
        let ChiHtml = "";
        if (children != null) {
            ChiHtml += "<ul class=\"sub-menu\"> ";
            children.forEach((data: any) => {

                let clazz:any = data["Feilds"]["CommandText"].split('/')[1]
                if(clazz.indexOf('%%') != -1) {
                    clazz = clazz.split('%%')[0]
                }
                ChiHtml += "<li class=\"nav-item\" [class.open]=\"\">";
                ChiHtml += "<a class='nav-link " + clazz + "' link=\"" + data["Feilds"]["CommandText"] + "\" >";
                ChiHtml += "<i class=\"icon-docs\"></i>";
                ChiHtml += "<span class=\"title\"> " + data["TreeNodeName"] + "</span>";
                ChiHtml += "</a>";
                if (data["Children"] != null) {
                    ChiHtml += this.setChildrenData(data["Children"]);
                }
                ChiHtml += "</li>";
            });
            ChiHtml += "</ul>";
        }
        return ChiHtml;
    }

    findParentElement(paren: HTMLElement): any {
        if (paren.getAttribute("name") == "root") {
            return paren;
        } else {
            return this.findParentElement(paren.parentElement);
        }
    }

    navigate(path: string) {
        if (path != '') {
            //this.titleService.setTitle(title);
            this.currentRouter = path;
            this.router.navigate([path], { relativeTo: this.activateRoute });
        }
    }

    getChildrenData(children: any) {
        if (children === null) {
            return [];
        } else {
            return children;
        }
    }

    ngOnChanges(changes:SimpleChanges) {
        let idChange:SimpleChange = changes['id']
        if(idChange != null && idChange.currentValue != idChange.previousValue) {
            this.initStatus();
        }
    }
}