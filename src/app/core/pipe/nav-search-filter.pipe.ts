import { Pipe, PipeTransform, Injectable } from "@angular/core";

@Pipe({
    name: 'navSearchPipe',
    pure: false
})
@Injectable()
export class NavSearchPipe implements PipeTransform {

    /**
     * @items = object from array
     * @term = term's search
     */
    transform(items: any, term: any): any {
        if (term === undefined && term == '') return items;
        let filterArr: Array<any> = []
        if (items != undefined) {
            items.filter((item: any) => {
                if (item['roleName'].toString().toLowerCase().includes(term.toLowerCase())) {
                    filterArr.push(item)
                }
            });
            return filterArr
        }
    }
}
