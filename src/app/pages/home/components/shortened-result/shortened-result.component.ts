import { Component, Input } from "@angular/core";
import { ShortenResponse } from "../../../../models/shorten-response.model";

@Component({
  selector: "app-shortened-result",
  templateUrl: "./shortened-result.component.html",
  styleUrl: "./shortened-result.component.scss",
})
export class ShortenedResultComponent {
  @Input() result!: ShortenResponse;
  copied = false;

  copy(): void {
    navigator.clipboard.writeText(this.result.shortUrl).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    });
  }
}
