import { Component, ViewEncapsulation, input } from '@angular/core';

export interface Column<Row> {
  key: keyof Row & string;
  header: string;
  /** Right-aligned, monospace: for numbers. */
  numeric?: boolean;
  /** Cell text. */
  render?: (row: Row) => string;
}

@Component({
  selector: 'cy-data-table',
  template: `
    <div class="cy-table-wrap">
      <table class="cy-table">
        <caption>{{ caption() }}</caption>
        <thead>
          <tr>
            @for (column of columns(); track column.key) {
              <th scope="col" [class.cy-table__num]="column.numeric">{{ column.header }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track rowKey()(row)) {
            <tr>
              @for (column of columns(); track column.key) {
                <td [class.cy-table__num]="column.numeric">{{ cell(row, column) }}</td>
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styleUrl: './data-table.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class DataTable<Row> {
  readonly caption = input.required<string>();
  readonly columns = input.required<Column<Row>[]>();
  readonly rows = input.required<Row[]>();
  readonly rowKey = input.required<(row: Row) => string>();

  protected cell(row: Row, column: Column<Row>) {
    return column.render ? column.render(row) : String(row[column.key] ?? '');
  }
}
