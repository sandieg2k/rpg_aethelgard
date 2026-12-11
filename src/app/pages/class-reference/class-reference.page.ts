import { Component, computed, signal } from '@angular/core';
import {
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonLabel,
  IonMenuButton,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  bookOutline,
  checkmarkCircleOutline,
  diceOutline,
  sparklesOutline,
  trendingUpOutline,
} from 'ionicons/icons';

import { SACERDOTE_CLASS_DATA } from '../../data/sacerdote-class.data';

type ClassTab = 'geral' | 'progressao' | 'habilidades';
type CostFilter = 'todas' | 'conhecidas' | '1' | '2' | '3' | '4' | '5' | 'passiva';

@Component({
  selector: 'app-class-reference',
  templateUrl: './class-reference.page.html',
  styleUrls: ['./class-reference.page.scss'],
  imports: [
    IonBadge,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonChip,
    IonContent,
    IonHeader,
    IonIcon,
    IonLabel,
    IonMenuButton,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonTitle,
    IonToast,
    IonToolbar,
  ],
})
export class ClassReferencePage {
  readonly classData = SACERDOTE_CLASS_DATA;
  readonly currentOttoLevel = 1;

  readonly activeTab = signal<ClassTab>('geral');
  readonly abilitySearch = signal<string>('');
  readonly costFilter = signal<CostFilter>('todas');
  readonly rolledAbilityNumber = signal<number | null>(null);

  readonly toastMessage = signal<string>('');
  readonly toastOpen = signal<boolean>(false);

  readonly costFilterOptions: { value: CostFilter; label: string }[] = [
    { value: 'todas', label: 'Todas' },
    { value: 'conhecidas', label: 'De Otto (3)' },
    { value: '1', label: '1 Mana' },
    { value: '2', label: '2 Mana' },
    { value: '3', label: '3 Mana' },
    { value: '4', label: '4 Mana' },
    { value: '5', label: '5 Mana' },
    { value: 'passiva', label: 'Passiva' },
  ];

  readonly filteredAbilities = computed(() => {
    const query = this.abilitySearch().trim().toLocaleLowerCase('pt-BR');
    const filter = this.costFilter();

    return this.classData.abilities.filter((hab) => {
      if (filter === 'conhecidas' && !hab.knownByOtto) {
        return false;
      }
      if (filter !== 'todas' && filter !== 'conhecidas' && hab.costFilter !== filter) {
        return false;
      }
      if (!query) {
        return true;
      }
      const inName = hab.name.toLocaleLowerCase('pt-BR').includes(query);
      const inEffect = hab.effect.toLocaleLowerCase('pt-BR').includes(query);
      const inUpgrades = hab.upgrades.some(
        (u) =>
          u.name.toLocaleLowerCase('pt-BR').includes(query) ||
          u.description.toLocaleLowerCase('pt-BR').includes(query)
      );
      return inName || inEffect || inUpgrades;
    });
  });

  constructor() {
    addIcons({
      bookOutline,
      checkmarkCircleOutline,
      diceOutline,
      sparklesOutline,
      trendingUpOutline,
    });
  }

  onTabChange(event: CustomEvent): void {
    const value = event.detail.value as ClassTab | undefined;
    if (value) {
      this.activeTab.set(value);
    }
  }

  onAbilitySearch(event: CustomEvent): void {
    this.abilitySearch.set((event.detail.value as string | null | undefined) ?? '');
  }

  setCostFilter(filter: CostFilter): void {
    this.costFilter.set(filter);
  }

  rollD20Ability(): void {
    const roll = Math.floor(Math.random() * 20) + 1;
    this.abilitySearch.set('');
    this.costFilter.set('todas');
    this.rolledAbilityNumber.set(roll);

    const found = this.classData.abilities.find((h) => h.number === roll);
    if (found) {
      this.toastMessage.set(`d20 = ${roll}: ${found.name} (${found.cost})`);
      this.toastOpen.set(true);
    }

    setTimeout(() => {
      const element = document.getElementById(`class-hab-${roll}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  }
}
