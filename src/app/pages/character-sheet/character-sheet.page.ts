import { Component, inject, signal } from '@angular/core';
import {
  IonAlert,
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCheckbox,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonLabel,
  IonMenuButton,
  IonSegment,
  IonSegmentButton,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToggle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  addOutline,
  bagOutline,
  bookOutline,
  flameOutline,
  flashOutline,
  heartOutline,
  moonOutline,
  personOutline,
  refreshOutline,
  removeOutline,
  shieldCheckmarkOutline,
  shieldOutline,
  skullOutline,
  sparklesOutline,
  star,
  starOutline,
  sunnyOutline,
  warningOutline,
} from 'ionicons/icons';

import type { Prayer, SheetTab } from '../../models/character-sheet.model';
import { CharacterSheetService } from '../../services/character-sheet.service';

@Component({
  selector: 'app-character-sheet',
  templateUrl: './character-sheet.page.html',
  styleUrls: ['./character-sheet.page.scss'],
  imports: [
    IonAlert,
    IonBadge,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonCheckbox,
    IonChip,
    IonContent,
    IonHeader,
    IonIcon,
    IonInput,
    IonLabel,
    IonMenuButton,
    IonSegment,
    IonSegmentButton,
    IonTextarea,
    IonTitle,
    IonToast,
    IonToggle,
    IonToolbar,
  ],
})
export class CharacterSheetPage {
  readonly sheetService = inject(CharacterSheetService);
  readonly sheet = this.sheetService.sheet;
  readonly state = this.sheetService.state;

  readonly activeTab = signal<SheetTab>('combate');
  readonly toastMessage = signal<string>('');
  readonly toastOpen = signal<boolean>(false);
  readonly resetAlertOpen = signal<boolean>(false);

  readonly inspirationSlots = Array.from(
    { length: this.sheet.maxInspiration },
    (_, index) => index + 1
  );

  readonly resetAlertButtons = [
    {
      text: 'Cancelar',
      role: 'cancel',
    },
    {
      text: 'Resetar',
      role: 'destructive',
      handler: (): void => {
        this.sheetService.resetToDefault();
        this.showToast('Ficha restaurada para os valores iniciais do PDF.');
      },
    },
  ];

  constructor() {
    addIcons({
      addOutline,
      bagOutline,
      bookOutline,
      flameOutline,
      flashOutline,
      heartOutline,
      moonOutline,
      personOutline,
      refreshOutline,
      removeOutline,
      shieldCheckmarkOutline,
      shieldOutline,
      skullOutline,
      sparklesOutline,
      star,
      starOutline,
      sunnyOutline,
      warningOutline,
    });
  }

  onTabChange(event: CustomEvent): void {
    const value = event.detail.value as SheetTab | undefined;
    if (value) {
      this.activeTab.set(value);
    }
  }

  formatModifier(mod: number): string {
    return mod >= 0 ? `+${mod}` : `${mod}`;
  }

  onCastPrayer(prayer: Prayer): void {
    if (this.state().oathBroken) {
      this.showToast('Juramento quebrado! Você perdeu as preces até cumprir a penitência.');
      return;
    }
    const cost = this.sheetService.getPrayerCost(prayer);
    const success = this.sheetService.castPrayer(prayer);
    if (success) {
      this.showToast(`${prayer.name} conjurada (-${cost} Mana).`);
    } else {
      this.showToast(`Mana insuficiente para ${prayer.name} (custo ${cost}).`);
    }
  }

  onShortRest(): void {
    const ok = this.sheetService.takeShortRest();
    if (ok) {
      this.showToast('Descanso curto realizado: recuperou metade dos PV, Mana e Sanidade.');
    } else {
      this.showToast('Você já usou seu descanso curto hoje (1× por dia).');
    }
  }

  onLongRest(): void {
    this.sheetService.takeLongRest();
    this.showToast('Descanso longo realizado: PV, Mana e Sanidade restaurados e -1 exaustão.');
  }

  onInspirationClick(slot: number): void {
    const current = this.state().inspiration;
    const next = current === slot ? slot - 1 : slot;
    this.sheetService.setInspiration(next);
  }

  onInventorySlotChange(index: number, event: CustomEvent): void {
    const value = (event.detail.value as string | null | undefined) ?? '';
    this.sheetService.updateInventorySlot(index, value);
  }

  onLootNotesChange(event: CustomEvent): void {
    const value = (event.detail.value as string | null | undefined) ?? '';
    this.sheetService.updateLootNotes(value);
  }

  onSagaNotesChange(event: CustomEvent): void {
    const value = (event.detail.value as string | null | undefined) ?? '';
    this.sheetService.updateSagaNotes(value);
  }

  onPlayerNameChange(event: CustomEvent): void {
    const value = (event.detail.value as string | null | undefined) ?? '';
    this.sheetService.updatePlayerName(value);
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    this.toastOpen.set(true);
  }
}
