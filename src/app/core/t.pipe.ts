import { Pipe, PipeTransform, inject } from '@angular/core';
import { LangService } from './lang.service';

/** {{ 'home.hero.title' | t }} — impure so it reacts to language changes. */
@Pipe({ name: 't', pure: false })
export class TPipe implements PipeTransform {
  private readonly lang = inject(LangService);
  transform<T = string>(key: string): T {
    return this.lang.t<T>(key);
  }
}
