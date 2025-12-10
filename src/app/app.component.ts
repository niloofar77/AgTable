import { Component } from '@angular/core';
import { GenericGridComponent } from './shared/ag-grid/components/ag-grid.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GenericGridComponent],
  template: `
    <app-generic-grid
      
      [rowData]="rowData"
      [columnDefs]="columnDefs"
      [pagination]="true"
      [paginationPageSize]="5"
      domLayout="autoHeight">
    </app-generic-grid>
  `
})
export class AppComponent {
  columnDefs = [
    { field: 'id', headerName: 'ID' },
    { field: 'name', headerName: 'Name' },
    { field: 'age', headerName: 'Age' }
  ];

  rowData = [
    { id: 1, name: 'Ali', age: 30 },
    { id: 2, name: 'Sara', age: 25 },
    { id: 3, name: 'Reza', age: 40 },
    { id: 4, name: 'Mina', age: 22 },
    { id: 5, name: 'Omid', age: 35 },
    { id: 6, name: 'Neda', age: 29 }
  ];
}