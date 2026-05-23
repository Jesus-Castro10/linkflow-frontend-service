import { Component, Input } from "@angular/core";
import { ShortenResponse } from "../../../../models/shorten-response.model";

@Component({
  selector: "app-recent-links",
  templateUrl: "./recent-links.component.html",
  styleUrl: "./recent-links.component.scss",
})
export class RecentLinksComponent {
  @Input() links: ShortenResponse[] = [];

  copied: string | null = null;

  copy(url: string): void {
    navigator.clipboard.writeText(url).then(() => {
      this.copied = url;
      setTimeout(() => (this.copied = null), 2000);
    });
  }
}
