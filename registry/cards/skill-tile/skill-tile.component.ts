import { Component, ViewEncapsulation, input } from '@angular/core';

/** Use on an <li> inside <ul class="cy-skill-grid">; project the icon, e.g. an inline SVG with aria-hidden="true". */
@Component({
  selector: 'li[cySkillTile]',
  template: '<ng-content /><span>{{ label() }}</span>',
  styleUrl: './skill-tile.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-skill-tile', '[style.--cy-hud]': 'accent()' },
})
export class SkillTile {
  readonly label = input.required<string>();
  /** Any CSS colour; defaults to cyan. */
  readonly accent = input<string>();
}
