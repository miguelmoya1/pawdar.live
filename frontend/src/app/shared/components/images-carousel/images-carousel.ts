import { Component, input, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'pawdar-images-carousel',
  imports: [MatIcon],
  templateUrl: './images-carousel.html',
  host: {
    class: 'block',
  },
})
export class ImagesCarousel {
  public readonly images = input.required<string[]>();
  public readonly status = input<string>(); // Optional status for overlay
  public readonly statusClass = input<string>(); // Optional status class

  protected readonly currentImageIndex = signal(0);

  protected nextImage(total: number) {
    this.currentImageIndex.update((val) => (val + 1) % total);
  }

  protected prevImage(total: number) {
    this.currentImageIndex.update((val) => (val - 1 + total) % total);
  }
}
