import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'enumToArray',
  standalone: true
})
export class EnumToArrayPipe implements PipeTransform {
  transform(enumObj: any): string[] {
    return Object.keys(enumObj).filter(k => isNaN(Number(k)));
  }
}
