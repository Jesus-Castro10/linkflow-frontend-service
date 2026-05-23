import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";

import { HomeRoutingModule } from "./home-routing.module";
import { SharedModule } from "../../shared/shared.module";

import { HomeComponent } from "./home.component";
import { HeroSectionComponent } from "./components/hero-section/hero-section.component";
import { ShortenerFormComponent } from "./components/shortener-form/shortener-form.component";
import { ShortenedResultComponent } from "./components/shortened-result/shortened-result.component";
import { RecentLinksComponent } from "./components/recent-links/recent-links.component";

@NgModule({
  declarations: [
    HomeComponent,
    HeroSectionComponent,
    ShortenerFormComponent,
    ShortenedResultComponent,
    RecentLinksComponent,
  ],
  imports: [CommonModule, ReactiveFormsModule, HomeRoutingModule, SharedModule],
})
export class HomeModule {}
