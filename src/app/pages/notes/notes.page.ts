import { Component, computed, inject, signal } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import type { ItemReorderEventDetail } from '@ionic/angular';
import {
  IonAlert,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonInput,
  IonLabel,
  IonMenuButton,
  IonModal,
  IonReorder,
  IonReorderGroup,
  IonSearchbar,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  addOutline,
  closeOutline,
  cloudDownloadOutline,
  cloudUploadOutline,
  createOutline,
  documentTextOutline,
  reorderThreeOutline,
  trashOutline,
} from 'ionicons/icons';

import type { SessionNote } from '../../models/note.model';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-notes',
  templateUrl: './notes.page.html',
  styleUrls: ['./notes.page.scss'],
  imports: [
    IonAlert,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonChip,
    IonContent,
    IonFab,
    IonFabButton,
    IonHeader,
    IonIcon,
    IonInput,
    IonLabel,
    IonMenuButton,
    IonModal,
    IonReorder,
    IonReorderGroup,
    IonSearchbar,
    IonTextarea,
    IonTitle,
    IonToast,
    IonToolbar,
  ],
})
export class NotesPage {
  readonly notesService = inject(NotesService);
  readonly notes = this.notesService.notes;

  readonly searchQuery = signal<string>('');
  readonly selectedCategory = signal<string>('');

  readonly availableCategories = computed(() => {
    const tags = new Set<string>();
    for (const note of this.notes()) {
      const trimmed = note.tag.trim();
      if (trimmed) {
        tags.add(trimmed);
      }
    }
    return Array.from(tags).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  });

  readonly isFiltered = computed(
    () => this.searchQuery().trim().length > 0 || this.selectedCategory().length > 0
  );

  readonly filteredNotes = computed(() => {
    const query = this.searchQuery().trim().toLocaleLowerCase('pt-BR');
    const category = this.selectedCategory();

    return this.notes().filter((note) => {
      if (category && note.tag.trim() !== category) {
        return false;
      }
      if (!query) {
        return true;
      }
      const inTitle = note.title.toLocaleLowerCase('pt-BR').includes(query);
      const inContent = note.content.toLocaleLowerCase('pt-BR').includes(query);
      return inTitle || inContent;
    });
  });

  readonly modalOpen = signal<boolean>(false);
  readonly editingNoteId = signal<string | null>(null);
  readonly formTitle = signal<string>('');
  readonly formTag = signal<string>('');
  readonly formContent = signal<string>('');

  readonly deleteTargetId = signal<string | null>(null);
  readonly pendingImportNotes = signal<SessionNote[] | null>(null);
  readonly toastMessage = signal<string>('');
  readonly toastOpen = signal<boolean>(false);

  readonly suggestedTags = ['Sessão', 'NPC', 'Missão', 'Local', 'Pista', 'Devoção'];

  readonly importAlertButtons = [
    {
      text: 'Cancelar',
      role: 'cancel',
      handler: (): void => {
        this.pendingImportNotes.set(null);
      },
    },
    {
      text: 'Mesclar',
      handler: (): void => {
        const imported = this.pendingImportNotes();
        if (imported) {
          this.notesService.applyImportedNotes(imported, 'merge');
          this.showToast(`${imported.length} nota(s) mesclada(s) com sucesso.`);
        }
        this.pendingImportNotes.set(null);
      },
    },
    {
      text: 'Substituir tudo',
      role: 'destructive',
      handler: (): void => {
        const imported = this.pendingImportNotes();
        if (imported) {
          this.notesService.applyImportedNotes(imported, 'replace');
          this.clearFilters();
          this.showToast(`${imported.length} nota(s) importada(s) (lista substituída).`);
        }
        this.pendingImportNotes.set(null);
      },
    },
  ];

  readonly deleteAlertButtons = [
    {
      text: 'Cancelar',
      role: 'cancel',
    },
    {
      text: 'Excluir',
      role: 'destructive',
      handler: (): void => {
        const id = this.deleteTargetId();
        if (id) {
          this.notesService.deleteNote(id);
          this.showToast('Nota removida.');
        }
        this.deleteTargetId.set(null);
      },
    },
  ];

  constructor() {
    addIcons({
      addOutline,
      closeOutline,
      cloudDownloadOutline,
      cloudUploadOutline,
      createOutline,
      documentTextOutline,
      reorderThreeOutline,
      trashOutline,
    });
  }

  onSearchInput(event: CustomEvent): void {
    this.searchQuery.set((event.detail.value as string | null | undefined) ?? '');
  }

  selectCategoryFilter(category: string): void {
    this.selectedCategory.set(this.selectedCategory() === category ? '' : category);
  }

  clearFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('');
  }

  openNewNoteModal(): void {
    this.editingNoteId.set(null);
    this.formTitle.set('');
    this.formTag.set('');
    this.formContent.set('');
    this.modalOpen.set(true);
  }

  openEditNoteModal(note: SessionNote): void {
    this.editingNoteId.set(note.id);
    this.formTitle.set(note.title);
    this.formTag.set(note.tag);
    this.formContent.set(note.content);
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  selectSuggestedTag(tag: string): void {
    this.formTag.set(this.formTag() === tag ? '' : tag);
  }

  onTitleInput(event: CustomEvent): void {
    this.formTitle.set((event.detail.value as string | null | undefined) ?? '');
  }

  onTagInput(event: CustomEvent): void {
    this.formTag.set((event.detail.value as string | null | undefined) ?? '');
  }

  onContentInput(event: CustomEvent): void {
    this.formContent.set((event.detail.value as string | null | undefined) ?? '');
  }

  saveNote(): void {
    const title = this.formTitle().trim();
    const content = this.formContent().trim();
    const tag = this.formTag().trim();

    if (!title && !content) {
      this.showToast('Escreva um título ou conteúdo para salvar a nota.');
      return;
    }

    const editId = this.editingNoteId();
    if (editId) {
      this.notesService.updateNote(editId, title, content, tag);
      this.showToast('Nota atualizada.');
    } else {
      this.notesService.addNote(title, content, tag);
      this.showToast('Nota adicionada.');
    }

    this.modalOpen.set(false);
  }

  confirmDelete(noteId: string): void {
    this.deleteTargetId.set(noteId);
  }

  handleReorder(event: CustomEvent<ItemReorderEventDetail>): void {
    this.notesService.reorderNotes(event.detail.from, event.detail.to);
    event.detail.complete(false);
  }

  async exportNotes(): Promise<void> {
    const json = this.notesService.exportNotesJson();
    const dateStamp = new Date().toISOString().slice(0, 10);
    const fileName = `aethelgard-notas-${dateStamp}.json`;

    if (Capacitor.isNativePlatform()) {
      try {
        const result = await Filesystem.writeFile({
          path: fileName,
          data: json,
          directory: Directory.Cache,
          encoding: Encoding.UTF8,
        });
        await Share.share({
          title: 'Notas de Aethelgard',
          url: result.uri,
          dialogTitle: 'Exportar notas em JSON',
        });
      } catch {
        this.showToast('Não foi possível exportar as notas no dispositivo.');
      }
      return;
    }

    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
    this.showToast(`Exportadas ${this.notes().length} nota(s) em JSON.`);
  }

  triggerImport(fileInput: HTMLInputElement): void {
    fileInput.value = '';
    fileInput.click();
  }

  onImportFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const file = input?.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (): void => {
      try {
        const text = typeof reader.result === 'string' ? reader.result : '';
        const parsedJson: unknown = JSON.parse(text);
        const imported = this.notesService.parseImportedNotes(parsedJson);

        if (!imported) {
          this.showToast('Arquivo JSON inválido. Esperado uma lista de notas.');
          return;
        }

        if (imported.length === 0) {
          this.showToast('Nenhuma nota válida encontrada no arquivo JSON.');
          return;
        }

        if (this.notes().length === 0) {
          this.notesService.applyImportedNotes(imported, 'replace');
          this.showToast(`${imported.length} nota(s) importada(s) com sucesso.`);
        } else {
          this.pendingImportNotes.set(imported);
        }
      } catch {
        this.showToast('Não foi possível ler o arquivo JSON.');
      }
    };
    reader.onerror = (): void => {
      this.showToast('Erro ao carregar o arquivo selecionado.');
    };
    reader.readAsText(file);
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    this.toastOpen.set(true);
  }
}
