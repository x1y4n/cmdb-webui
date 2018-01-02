import { Pipe, PipeTransform, Injectable } from "@angular/core";

@Pipe({
  name: 'searchPipe',
  pure: false
})
@Injectable()
export class SearchPipe implements PipeTransform {

  /**
   * @items = object from array
   * @term = term's search
   */
  transform(items: any, term: any): any {
    if (term === undefined && term == '') return items;
    let filterArr: Array<any> = []
    if (items != undefined) {
      items.filter((item: any) => {
        if (item['labelName'].toString().toLowerCase().includes(term.toLowerCase())) {
          filterArr.push(item)
        }
      });
      return filterArr
    }
  }
}
