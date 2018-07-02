import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: "jsonParse" })
export class jsonParse implements PipeTransform {
    // 参数说明:
    // value是在使用管道的时候,获取的所在对象的值
    // 后面可以跟若干个参数
    // arg: 自定义参数, 数字类型, 使用的时候, 使用冒号添加在管道名称后面
    transform(value: any) {
        if (!value) return []
        if (typeof value !== "string") return []
        return JSON.parse(value)
    }
}