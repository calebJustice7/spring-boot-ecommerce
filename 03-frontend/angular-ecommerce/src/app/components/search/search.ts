import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: false,
  templateUrl: './search.html',
})
export class Search {

  constructor(private router: Router) { }

  doSearch(searchValue: string) {
    this.router.navigateByUrl(`/search/${searchValue}`);
  }
}
