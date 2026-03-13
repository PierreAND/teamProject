import {Injectable, signal, Signal} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  isHikeListLoading = signal(false);
  isSessionListLoading = signal(false);
  isHikeDetailLoading = signal(false);
  isSessionDetailLoading = signal(false);
  isHomePageLoading = signal(false);

  isPageLoading = signal(false);
    constructor() { }

  setHikeListLoading(isLoading: boolean): void {
    this.isHikeListLoading.set(isLoading);
    this.updatePageLoading();
  }

  setSessionListLoading(isLoading: boolean): void {
    this.isSessionListLoading.set(isLoading);
    this.updatePageLoading()
  }

  setHikeDetailLoading(isLoading: boolean): void {
    this.isHikeDetailLoading.set(isLoading);
    this.updatePageLoading();
  }

  setSessionDetailLoading(isLoading: boolean): void {
    this.isSessionDetailLoading.set(isLoading);
    this.updatePageLoading();
  }

  private updatePageLoading(): void {
    // Le loader global est actif si au moins un loader spécifique est actif
    const isAnyLoading =
      this.isHikeListLoading() ||
      this.isSessionListLoading() ||
      this.isHikeDetailLoading() ||
      this.isHomePageLoading() ||
      this.isSessionDetailLoading();

    this.isPageLoading.set(isAnyLoading);
  }
}
