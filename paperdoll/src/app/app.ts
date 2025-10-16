import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


declare let gtag: Function; // Declara o gtag global

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('paperdoll');

  ngOnInit(): void {
    this.sendScreenView('DATA');
        this.sendScreenView('DATA 1');

  }

 private sendScreenView(screenName: string): void {
    gtag('event', 'screen_view', {
      screen_name: screenName,
      app_name: 'MeuAppAngular',
      app_version: '1.0.0',
      platform: 'web'
    });
  }
}
