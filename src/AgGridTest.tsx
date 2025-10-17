import { useMemo, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule, themeQuartz, colorSchemeDark } from 'ag-grid-community';
import type { ColDef, ValueGetterParams } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

const ROWS = 10000000;
const COLUMNS = 50;

const randomNum = () => Math.floor((Math.random() * 100) + 1);

console.log(`Creating ${COLUMNS} x ${ROWS} values`);

const columnLists: Float32Array[] = [];
for (let col = 0; col < COLUMNS; col++) {
    const list = new Float32Array(ROWS);
    for (let i = 0; i < ROWS; i++) {
        list[i] = randomNum();
    }
    columnLists.push(list);
}

console.log('Lists created!');


const rowIndexes: Array<{ index: number }> = [];
for (let i = 0; i < ROWS; i++) {
    rowIndexes.push({ index: i });
}


const AgGridTest = () => {
  const gridRef = useRef<AgGridReact>(null);

  const colDefs = useMemo<ColDef[]>(() => {
    const columns: ColDef[] = [];
    
    for (let i = 0; i < COLUMNS; i++) {
      columns.push({
        headerName: `Column ${i + 1}`,
        field: `col${i + 1}`,
        valueGetter: (params: ValueGetterParams) => {
          const rowIndex = params.data.index;
          return columnLists[i][rowIndex];
        },
        sortable: true,
        filter: true,
      });
    }
    
    return columns;
  }, []);

  const rowData = useMemo(() => {
    return rowIndexes;
  }, []);

  const defaultColDef = useMemo<ColDef>(() => ({
    width: 120,
    resizable: true,
  }), []);

  const myTheme = themeQuartz.withPart(colorSchemeDark);

  return (
    <div style={{ height: 600, width: '100%' }}>
      <AgGridReact
        ref={gridRef}
        theme={myTheme}
        columnDefs={colDefs}
        rowData={rowData}
        defaultColDef={defaultColDef}
      />
    </div>
  );
};

export default AgGridTest;

