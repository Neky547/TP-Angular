import { Component, signal } from '@angular/core';
import {IpService} from './service/ip.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  constructor(private ipService: IpService) {
    this.getIP();
  }

  title: string = 'projet1';
  ipAdress: string = '172.17.216.9';
  dateActuelle: string = new Date().toLocaleString([], {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
  
  getIP() {
    this.ipService.getIPAdress().subscribe((res:any)=>{
      this.ipAdress = res.ip;
    })
}
}