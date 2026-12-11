import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { bookOutline, documentTextOutline, shieldOutline } from 'ionicons/icons';

interface MenuPageItem {
  title: string;
  url: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonContent,
    IonHeader,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonMenu,
    IonMenuToggle,
    IonRouterOutlet,
    IonTitle,
    IonToolbar,
  ],
})
export class AppComponent {
  readonly menuPages: MenuPageItem[] = [
    { title: 'Ficha', url: '/ficha/otto', icon: 'shield-outline' },
    { title: 'Classe', url: '/classe', icon: 'book-outline' },
    { title: 'Notas', url: '/notas', icon: 'document-text-outline' },
  ];

  constructor() {
    addIcons({
      bookOutline,
      documentTextOutline,
      shieldOutline,
    });
  }
}
