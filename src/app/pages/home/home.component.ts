import { Component, OnInit } from "@angular/core";
import { ShortenResponse } from "../../models/shorten-response.model";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.scss",
})
export class HomeComponent implements OnInit {
  result: ShortenResponse | null = null;
  recentLinks: ShortenResponse[] = [];

  ngOnInit(): void {
    const stored = localStorage.getItem("recentLinks");
    if (stored) {
      this.recentLinks = JSON.parse(stored);
    }
  }

  onShortened(response: ShortenResponse): void {
    this.result = response;
    this.recentLinks = [response, ...this.recentLinks].slice(0, 10);
    localStorage.setItem("recentLinks", JSON.stringify(this.recentLinks));
  }
}
