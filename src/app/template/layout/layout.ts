import { Component, OnInit } from '@angular/core';
import { LayoutProps } from './layoutprops';
import { ActivatedRoute, Router, ROUTER_CONFIGURATION } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-layout',
  standalone: false,
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
})
export class Layout implements OnInit {

  props: LayoutProps = { titulo: '', subtitulo: '' };

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    
  }

  ngOnInit(): void {
    this.router.events.pipe(
      filter(() => this.activatedRoute.firstChild != null),
      map(() => this.obterPropsLayout())
    ).subscribe(r => this.props = r);
  }

  obterPropsLayout() : LayoutProps {
    let rotaChild = this.activatedRoute.firstChild;
    while (rotaChild?.firstChild) rotaChild = rotaChild.firstChild;

    return rotaChild?.snapshot.data as LayoutProps;
  }
}
