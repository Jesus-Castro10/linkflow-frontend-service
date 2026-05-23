import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { LoadingSpinnerComponent } from "./components/loading-spinner/loading-spinner.component";
import { EmptyBannerComponent } from "./components/empty-banner/empty-banner.component";

@NgModule({
  declarations: [LoadingSpinnerComponent, EmptyBannerComponent],
  imports: [CommonModule],
  exports: [LoadingSpinnerComponent, EmptyBannerComponent],
})
export class SharedModule {}
