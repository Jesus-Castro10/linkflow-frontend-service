import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { APP_CONFIG } from "../../core/config/app.config";

@Component({
  selector: "app-redirect",
  templateUrl: "./redirect.component.html",
  styleUrl: "./redirect.component.scss",
})
export class RedirectComponent implements OnInit {
  countdown = 5;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get("code")!;
    const interval = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        clearInterval(interval);
        window.location.href = `${APP_CONFIG.REDIRECT_SERVICE_URL}/${code}`;
      }
    }, 1000);
  }
}
