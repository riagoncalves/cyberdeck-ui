import { Component, Directive, ViewEncapsulation, contentChild, input } from '@angular/core';

export interface NavLink {
  label: string;
  href: string;
  current?: boolean;
}

/** Marks the right-hand slot, e.g. <div cyNavbarActions><a href="/pt">PT</a></div>. */
@Directive({ selector: '[cyNavbarActions]' })
export class NavbarActions {}

@Component({
  selector: 'cy-navbar',
  template: `
    <header class="cy-navbar">
      <a class="cy-navbar__brand" [href]="brandHref()">{{ brand() }}@if (brandAccent()) {<span>{{ brandAccent() }}</span>}</a>
      <nav aria-label="Main">
        <ul class="cy-navbar__links">
          @for (link of links(); track link.href) {
            <li><a [href]="link.href" [attr.aria-current]="link.current ? 'page' : null">{{ link.label }}</a></li>
          }
        </ul>
      </nav>
      @if (actions()) {
        <div class="cy-navbar__lang"><ng-content select="[cyNavbarActions]" /></div>
      }
    </header>
  `,
  styleUrl: './navbar.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Navbar {
  readonly brand = input.required<string>();
  /** Shown after the brand, highlighted in pink. */
  readonly brandAccent = input<string>();
  readonly brandHref = input('/');
  readonly links = input.required<NavLink[]>();

  protected readonly actions = contentChild(NavbarActions);
}
