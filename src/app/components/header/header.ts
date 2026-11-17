import { Component } from '@angular/core';
import { RouterLink} from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  standalone: true,
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {}
