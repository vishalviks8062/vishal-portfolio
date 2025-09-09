import { Component, OnInit, OnDestroy, NgZone } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(private zone: NgZone) {}

  ngOnInit(): void {
    // Highlight the nav link that matches the section in view
    this.zone.runOutsideAngular(() => {
      const links = Array.from(
        document.querySelectorAll<HTMLAnchorElement>('.menu__link')
      );
      const targets = links
        .map((a) => {
          const sec = a.dataset['section']; // ✅ use bracket notation
          return sec ? document.getElementById(sec) : null;
        })
        .filter((el): el is HTMLElement => !!el);

      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const id = entry.target.id;
            const link = document.querySelector<HTMLAnchorElement>(
              `.menu__link[data-section=\"${id}\"]`
            );
            if (!link) return;
            if (entry.isIntersecting) {
              links.forEach((l) => l.classList.remove('active'));
              link.classList.add('active');
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px -70% 0px',
          threshold: 0.1,
        }
      );

      targets.forEach((t) => this.observer!.observe(t));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
