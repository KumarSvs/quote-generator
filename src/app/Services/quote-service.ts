import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class QuoteService {
  private apiUrl= 'https://quotes-api-self.vercel.app/quote';

  constructor(private httpClient: HttpClient) {}

  getRandomQuote() {
    return this.httpClient.get(this.apiUrl);
  }

}
