<script setup lang="ts" generic="Row">
import './data-table.css';

export interface Column<Row> {
  key: keyof Row & string;
  header: string;
  /** Right-aligned, monospace: for numbers. */
  numeric?: boolean;
  /** Cell text. For rich cells, use a slot named after the column's key: <template #ping="{ row }">. */
  render?: (row: Row) => string;
}

const { caption, columns, rows, rowKey } = defineProps<{
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
}>();
</script>

<template>
  <div class="cy-table-wrap">
    <table class="cy-table">
      <caption>{{ caption }}</caption>
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key" scope="col" :class="{ 'cy-table__num': column.numeric }">
            {{ column.header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="rowKey(row)">
          <td v-for="column in columns" :key="column.key" :class="{ 'cy-table__num': column.numeric }">
            <slot :name="column.key" :row="row">{{ column.render ? column.render(row) : String(row[column.key] ?? '') }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
