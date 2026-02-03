import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CryptoService } from './cores/services/crypto.service';
import { ToastrService } from 'ngx-toastr';
import {MatProgressBarModule} from '@angular/material/progress-bar';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, MatProgressBarModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'assessment';
assets: any[] = [];
  filteredAssets: any[] = [];
  paginatedAssets: any[] = [];

  isLoading = false;
  error = '';
  searchTerm = '';

  currentPage = 1;
  pageSize = 10;

  constructor(private cryptoService: CryptoService, private toaster: ToastrService) {}

  ngOnInit() {
    this.fetchAssets();
  }

  fetchAssets() {
    this.isLoading = true;
    this.error = '';

    this.cryptoService.getAssets().subscribe({
      next: (data) => {
        this.assets = data;
        this.filteredAssets = data;
        this.currentPage = 1;
        this.updatePagination();
        this.toaster.success('Data Fetch Successfully');
        this.isLoading = false;
      },
      error: () => {
        this.toaster.error('Failed to load crypto assets. Please try again.');
        this.isLoading = false;
      },
    });
  }

  searchAssets() {
    this.filteredAssets = this.assets.filter(asset =>
      asset.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.currentPage = 1;
    this.updatePagination();
  }

  eventCleared(){
    this.searchTerm = '';
    this.filteredAssets = this.assets.filter(asset =>
      asset.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.fetchAssets();
    this.updatePagination()
  }

  updatePagination() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedAssets = this.filteredAssets.slice(start, end);
  }

  goToPage(page: number) {
    this.currentPage = page;
    this.updatePagination();
  }

  get totalPages(): number {
    return Math.ceil(this.filteredAssets.length / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
  
}
