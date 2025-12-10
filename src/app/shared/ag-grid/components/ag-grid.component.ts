import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AgGridModule } from 'ag-grid-angular';
import { ModuleRegistry, AllCommunityModule,themeQuartz } from 'ag-grid-community';

@Component({
  selector: 'app-generic-grid',
  standalone: true,
  imports: [AgGridModule, CommonModule],
  template: `
    <ag-grid-angular
      class="ag-theme-alpine"
      style="width: 100%; height: 500px;"
      *ngIf="rowData && columnDefs"
      [rowData]="rowData"
      [columnDefs]="columnDefs"
      [defaultColDef]="defaultColDef"
      [pagination]="pagination"
      [paginationPageSize]="paginationPageSize"
      [domLayout]="domLayout"
      [theme]="myTheme"
      
      
      >
    </ag-grid-angular>
  `
})
export class GenericGridComponent {
  @Input() rowData: any[] = [];
  @Input() columnDefs: any[] = [];
  @Input() pagination: boolean = true;
  @Input() paginationPageSize: number = 10;
  @Input() domLayout: 'normal' | 'autoHeight' | 'print' = 'normal';

  defaultColDef = {
    sortable: true,
    filter: true,
    resizable: true,
  };

  constructor() {
    ModuleRegistry.registerModules([AllCommunityModule]);
  }

   myTheme = themeQuartz.withParams({
    backgroundColor: 'rgb(249, 245, 227)',
    foregroundColor: 'rgb(126, 46, 132)',
    headerTextColor: 'black',
    headerBackgroundColor: '#00FFFF',
    oddRowBackgroundColor: 'rgb(0, 0, 0, 0.03)',
    headerColumnResizeHandleColor: 'rgb(126, 46, 132)',
});
}