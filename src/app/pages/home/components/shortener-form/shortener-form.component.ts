import { Component, EventEmitter, Output } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { ShortenerService } from "../../../../services/shortener.service";
import { ShortenResponse } from "../../../../models/shorten-response.model";

@Component({
  selector: "app-shortener-form",
  templateUrl: "./shortener-form.component.html",
  styleUrl: "./shortener-form.component.scss",
})
export class ShortenerFormComponent {
  @Output() shortened = new EventEmitter<ShortenResponse>();

  urlControl = new FormControl("", [
    Validators.required,
    Validators.pattern("https?://.+"),
  ]);
  loading = false;
  error: string | null = null;

  constructor(private shortenerService: ShortenerService) {}

  submit(): void {
    if (this.urlControl.invalid || this.loading) return;

    this.loading = true;
    this.error = null;

    this.shortenerService
      .shortenUrl({ url: this.urlControl.value! })
      .subscribe({
        next: (response) => {
          this.loading = false;
          this.urlControl.reset();
          this.shortened.emit(response);
        },
        error: () => {
          this.loading = false;
          this.error = "Something went wrong. Please try again.";
        },
      });
  }
}
