import { Component, OnInit } from '@angular/core';
import { QuoteService } from '../Services/quote-service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [NgIf],
  templateUrl: './home.html',
  styleUrl: './home.css',
  providers: [QuoteService]
})
export class Home implements OnInit {
quote: string = '';
loading:boolean = false;

constructor(private quoteService: QuoteService) {}

ngOnInit(){
this.loading = true;
this.quoteService.getRandomQuote().subscribe({
  next:(data: any) => {
    this.quote = data.quote;
    this.loading = false;
  }
})
}
}
