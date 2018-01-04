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
    if (term === undefined || term == '') return items;
    if (items != undefined) {
      let filterArr: Array<any> = []
      items.filter((item: any) => {
        if (item['labelName'].toString().toLowerCase().includes(term.toLowerCase())) {
          filterArr.push(item)
        }
      });
      return filterArr
    }
  }
}
