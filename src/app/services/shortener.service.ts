import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ShortenRequest } from "../models/shorten-request.model";
import { ShortenResponse } from "../models/shorten-response.model";
import { APP_CONFIG } from "../core/config/app.config";

@Injectable({
  providedIn: "root",
})
export class ShortenerService {
  constructor(private http: HttpClient) {}

  shortenUrl(payload: ShortenRequest): Observable<ShortenResponse> {
    return this.http.post<ShortenResponse>(
      `${APP_CONFIG.SHORTENER_API_URL}/shorten`,
      payload,
    );
  }
}
