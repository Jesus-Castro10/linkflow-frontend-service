import { Component, Input } from "@angular/core";

@Component({
  selector: "app-redirect-loader",
  templateUrl: "./redirect-loader.component.html",
  styleUrl: "./redirect-loader.component.scss",
})
export class RedirectLoaderComponent {
  @Input() countdown = 5;
}
