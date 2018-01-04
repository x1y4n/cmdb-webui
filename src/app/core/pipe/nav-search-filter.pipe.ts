import { Pipe, PipeTransform, Injectable } from "@angular/core";

@Pipe({
    name: 'navSearchPipe',
    pure: true
})
@Injectable()
export class NavSearchPipe implements PipeTransform {

    /**
     * @items = object from array
     * @term = term's search
     */
    transform(items: any, term: any, param: any): any {
        if (term === undefined || term == '') return items;
        if (items != undefined) {
            let filterArr: Array<any> = []
            items.filter((item: any) => {
                if (item[param].toString().toLowerCase().includes(term.toLowerCase())) {
                    filterArr.push(item)
                }
            });
            return filterArr
        }
    }
}
