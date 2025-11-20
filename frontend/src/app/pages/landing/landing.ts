import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'pawdar-landing',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
class Landing {}

export default Landing;
