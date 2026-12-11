import { computed, effect, Injectable, signal } from '@angular/core';

import { createInitialOttoState, OTTO_STATIC_DATA } from '../data/otto-dedo-duro.data';
import type { CharacterSessionState, Prayer } from '../models/character-sheet.model';

const STORAGE_KEY = 'aethelgard_otto_dedo_duro_v1';

@Injectable({
  providedIn: 'root',
})
export class CharacterSheetService {
  readonly sheet = OTTO_STATIC_DATA;
  readonly state = signal<CharacterSessionState>(this.loadState());

  readonly maxSanity = computed(() =>
    this.state().oathBroken ? this.sheet.baseMaxSanity - 2 : this.sheet.baseMaxSanity
  );

  readonly totalAvailableMana = computed(() => this.state().currentMana + this.state().extraMana);

  readonly activeConditionsCount = computed(
    () => Object.values(this.state().activeConditions).filter(Boolean).length
  );

  readonly usedCarrySlots = computed(
    () => this.state().inventorySlots.filter((slot) => slot.trim().length > 0).length
  );

  constructor() {
    effect(() => {
      this.saveState(this.state());
    });
  }

  adjustHp(delta: number): void {
    this.state.update((s) => {
      const nextHp = this.clamp(s.currentHp + delta, 0, this.sheet.maxHp);
      return {
        ...s,
        currentHp: nextHp,
        dying: nextHp === 0 ? true : s.dying && nextHp === 0,
      };
    });
  }

  adjustMana(delta: number): void {
    this.state.update((s) => ({
      ...s,
      currentMana: this.clamp(s.currentMana + delta, 0, this.sheet.maxMana),
    }));
  }

  adjustExtraMana(delta: number): void {
    this.state.update((s) => ({
      ...s,
      extraMana: this.clamp(s.extraMana + delta, 0, this.sheet.maxExtraMana),
    }));
  }

  adjustSanity(delta: number): void {
    const maxSan = this.maxSanity();
    this.state.update((s) => ({
      ...s,
      currentSanity: this.clamp(s.currentSanity + delta, 0, maxSan),
    }));
  }

  adjustXp(delta: number): void {
    this.state.update((s) => ({
      ...s,
      xp: this.clamp(s.xp + delta, 0, this.sheet.xpTarget),
    }));
  }

  adjustGold(delta: number): void {
    this.state.update((s) => ({
      ...s,
      gold: Math.max(0, s.gold + delta),
    }));
  }

  setGold(value: number): void {
    if (Number.isNaN(value)) {
      return;
    }
    this.state.update((s) => ({
      ...s,
      gold: Math.max(0, Math.floor(value)),
    }));
  }

  adjustBolts(delta: number): void {
    this.state.update((s) => ({
      ...s,
      bolts: Math.max(0, s.bolts + delta),
    }));
  }

  setInspiration(count: number): void {
    this.state.update((s) => ({
      ...s,
      inspiration: this.clamp(count, 0, this.sheet.maxInspiration),
    }));
  }

  toggleOathBroken(): void {
    this.state.update((s) => {
      const oathBroken = !s.oathBroken;
      const newMaxSanity = oathBroken ? this.sheet.baseMaxSanity - 2 : this.sheet.baseMaxSanity;
      return {
        ...s,
        oathBroken,
        currentSanity: Math.min(s.currentSanity, newMaxSanity),
      };
    });
  }

  setExhaustion(level: number): void {
    this.state.update((s) => ({
      ...s,
      exhaustion: s.exhaustion === level ? level - 1 : level,
    }));
  }

  toggleDying(): void {
    this.state.update((s) => ({
      ...s,
      dying: !s.dying,
    }));
  }

  toggleCondition(condition: string): void {
    this.state.update((s) => ({
      ...s,
      activeConditions: {
        ...s.activeConditions,
        [condition]: !s.activeConditions[condition],
      },
    }));
  }

  togglePrayerUpgrade(upgradeId: string): void {
    this.state.update((s) => ({
      ...s,
      unlockedUpgrades: {
        ...s.unlockedUpgrades,
        [upgradeId]: !s.unlockedUpgrades[upgradeId],
      },
    }));
  }

  getPrayerCost(prayer: Prayer): number {
    const unlocked = this.state().unlockedUpgrades;
    const extraCost = prayer.upgrades.reduce(
      (sum, up) => sum + (unlocked[up.id] ? up.costIncrease : 0),
      0
    );
    return prayer.baseCost + extraCost;
  }

  castPrayer(prayer: Prayer): boolean {
    const s = this.state();
    if (s.oathBroken) {
      return false;
    }
    const cost = this.getPrayerCost(prayer);
    const totalMana = s.currentMana + s.extraMana;
    if (totalMana < cost) {
      return false;
    }

    let remainingCost = cost;
    let nextMana = s.currentMana;
    let nextExtra = s.extraMana;

    if (nextMana >= remainingCost) {
      nextMana -= remainingCost;
    } else {
      remainingCost -= nextMana;
      nextMana = 0;
      nextExtra = Math.max(0, nextExtra - remainingCost);
    }

    this.state.update((curr) => ({
      ...curr,
      currentMana: nextMana,
      extraMana: nextExtra,
    }));
    return true;
  }

  takeShortRest(): boolean {
    const s = this.state();
    if (s.shortRestUsed) {
      return false;
    }
    const maxSan = this.maxSanity();
    this.state.update((curr) => ({
      ...curr,
      currentHp: Math.min(this.sheet.maxHp, curr.currentHp + Math.floor(this.sheet.maxHp / 2)),
      currentMana: Math.min(this.sheet.maxMana, curr.currentMana + Math.floor(this.sheet.maxMana / 2)),
      currentSanity: Math.min(maxSan, curr.currentSanity + Math.floor(maxSan / 2)),
      dying: false,
      shortRestUsed: true,
    }));
    return true;
  }

  takeLongRest(): void {
    const maxSan = this.maxSanity();
    this.state.update((curr) => ({
      ...curr,
      currentHp: this.sheet.maxHp,
      currentMana: this.sheet.maxMana,
      currentSanity: maxSan,
      exhaustion: Math.max(0, curr.exhaustion - 1),
      dying: false,
      shortRestUsed: false,
    }));
  }

  updateInventorySlot(index: number, value: string): void {
    this.state.update((s) => {
      const slots = [...s.inventorySlots];
      slots[index] = value;
      return { ...s, inventorySlots: slots };
    });
  }

  updateLootNotes(notes: string): void {
    this.state.update((s) => ({ ...s, lootNotes: notes }));
  }

  updateSagaNotes(notes: string): void {
    this.state.update((s) => ({ ...s, sagaNotes: notes }));
  }

  updatePlayerName(name: string): void {
    this.state.update((s) => ({ ...s, playerName: name }));
  }

  resetToDefault(): void {
    this.state.set(createInitialOttoState());
  }

  private clamp(val: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, val));
  }

  private loadState(): CharacterSessionState {
    const fallback = createInitialOttoState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return fallback;
      }
      const parsed = JSON.parse(raw) as Partial<CharacterSessionState>;
      return {
        ...fallback,
        ...parsed,
        inventorySlots:
          Array.isArray(parsed.inventorySlots) && parsed.inventorySlots.length === this.sheet.maxCarrySlots
            ? parsed.inventorySlots
            : fallback.inventorySlots,
        activeConditions: parsed.activeConditions ?? {},
        unlockedUpgrades: parsed.unlockedUpgrades ?? {},
      };
    } catch {
      return fallback;
    }
  }

  private saveState(state: CharacterSessionState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }
}
