import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonAvatar, IonLabel, IonSearchbar, IonInfiniteScroll,
  IonInfiniteScrollContent, IonText,
} from '@ionic/angular';
import { CharacterService } from '../../services/character.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.page.html',
  styleUrls: ['./characters.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList,
    IonItem, IonAvatar, IonLabel, IonSearchbar, IonInfiniteScroll,
    IonInfiniteScrollContent, IonText,
  ],
})
export class CharactersPage implements OnInit {
  characters: Character[] = [];
  page = 1;
  totalPages = 1;
  search = '';
  loading = false;
  error = '';

  constructor(
    private characterService: CharacterService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters(event?: any) {
    this.loading = true;
    this.characterService.getCharacters(this.page, this.search).subscribe({
      next: (res) => {
        this.characters = [...this.characters, ...res.results];
        this.totalPages = res.info.pages;
        this.loading = false;
        this.error = '';
        event?.target.complete();
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'No se encontraron personajes';
        this.loading = false;
        event?.target.complete();
        this.cdr.detectChanges();
      },
    });
  }

  onSearch(event: any) {
    this.search = event.target.value || '';
    this.page = 1;
    this.characters = [];
    this.loadCharacters();
  }

  loadMore(event: any) {
    if (this.page < this.totalPages) {
      this.page++;
      this.loadCharacters(event);
    } else {
      event.target.complete();
      event.target.disabled = true;
    }
  }

  goToDetail(id: number) {
    this.router.navigate(['/character-detail', id]);
  }
}