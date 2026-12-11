export type SheetTab = 'combate' | 'preces' | 'em-jogo' | 'equipamento' | 'personagem';

export interface CharacterAttribute {
  id: string;
  name: string;
  shortName: string;
  value: number;
  modifier: number;
  isPrimary?: boolean;
}

export interface WeaponAttack {
  id: string;
  name: string;
  category: string;
  bonus: string;
  damage: string;
  range: string;
  notes: string;
  ammoKey?: 'bolts';
}

export interface PrayerUpgrade {
  id: string;
  name: string;
  description: string;
  costIncrease: number;
}

export interface Prayer {
  id: string;
  name: string;
  baseCost: number;
  castingInfo: string;
  effect: string;
  scaling?: string;
  upgrades: PrayerUpgrade[];
}

export interface PassiveTrait {
  name: string;
  description: string;
}

export interface DeityFuturePower {
  level: number;
  name: string;
  kind: string;
  description: string;
}

export interface DeityInfo {
  name: string;
  subtitle: string;
  bond: string;
  minorBlessing: string;
  sacredSymbols: string;
  responsibilities: string[];
  oathPenalty: string;
  futurePowers: DeityFuturePower[];
}

export interface EquippedItem {
  name: string;
  details: string;
}

export interface ExhaustionLevel {
  level: number;
  label: string;
}

export interface CharacterStaticData {
  id: string;
  firstName: string;
  lastName: string;
  subtitle: string;
  portraitUrl: string;
  level: number;
  xpTarget: number;
  background: string;
  backgroundBenefit: string;
  alignment: string;
  primaryAttribute: string;
  deityName: string;
  oaths: string[];
  attributes: CharacterAttribute[];
  maxHp: number;
  armorClass: number;
  armorClassSource: string;
  maxMana: number;
  maxExtraMana: number;
  baseMaxSanity: number;
  spellDc: number;
  movement: number;
  movementUnit: string;
  divineMagicRule: string;
  divineAttackBonus: string;
  weapons: WeaponAttack[];
  prayers: Prayer[];
  alwaysWithYou: PassiveTrait[];
  deity: DeityInfo;
  equippedItems: EquippedItem[];
  maxCarrySlots: number;
  carryFormula: string;
  defaultInventorySlots: string[];
  kitContents: string;
  startingGold: number;
  startingBolts: number;
  startingInspiration: number;
  maxInspiration: number;
  exhaustionLevels: ExhaustionLevel[];
  dyingRule: string;
  restRule: string;
  conditionsList: string[];
  levelUpSteps: string[];
  levelUpTip: string;
  humanTraits: PassiveTrait[];
  languages: string;
  sagaPrompt: string;
}

export interface CharacterSessionState {
  playerName: string;
  xp: number;
  currentHp: number;
  currentMana: number;
  extraMana: number;
  currentSanity: number;
  oathBroken: boolean;
  inspiration: number;
  exhaustion: number;
  dying: boolean;
  shortRestUsed: boolean;
  activeConditions: Record<string, boolean>;
  unlockedUpgrades: Record<string, boolean>;
  bolts: number;
  gold: number;
  inventorySlots: string[];
  lootNotes: string;
  sagaNotes: string;
}
