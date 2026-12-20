<script lang="ts" module>
  import type { Snippet } from 'svelte';

  export interface Column<Row> {
    key: keyof Row & string;
    header: string;
    /** Right-aligned, monospace: for numbers. */
    numeric?: boolean;
    /** Cell text. */
    render?: (row: Row) => string;
    /** Rich cell content; takes precedence over render. */
    cell?: Snippet<[Row]>;
  }
</script>

<script lang="ts" generics="Row">
  import './data-table.css';

  interface Props {
    caption: string;
    columns: Column<Row>[];
    rows: Row[];
    rowKey: (row: Row) => string;
  }

  let { caption, columns, rows, rowKey }: Props = $props();
</script>

<div class="cy-table-wrap">
  <table class="cy-table">
    <caption>{caption}</caption>
    <thead>
      <tr>
        {#each columns as column (column.key)}
          <th scope="col" class={{ 'cy-table__num': column.numeric }}>{column.header}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row (rowKey(row))}
        <tr>
          {#each columns as column (column.key)}
            <td class={{ 'cy-table__num': column.numeric }}>
              {#if column.cell}{@render column.cell(row)}{:else}{column.render ? column.render(row) : String(row[column.key] ?? '')}{/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
