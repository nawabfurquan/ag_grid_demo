import { useMemo, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule, themeQuartz, colorSchemeDark } from 'ag-grid-community';
import type { ColDef, ValueGetterParams ,IGetRowsParams} from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

const ROWS = 5000000;
const COLUMNS = 10;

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


const rowIndexes: Array<number> = [];
for (let i = 0; i < ROWS; i++) {
    rowIndexes.push(i);
}


const AgGridTest = () => {
  const gridRefClient = useRef<AgGridReact>(null);
  const gridRefInfinite = useRef<AgGridReact>(null);

  const colDefsClient = useMemo<ColDef[]>(() => {
    const columns: ColDef[] = [];
    
    for (let i = 0; i < COLUMNS; i++) {
      columns.push({
        headerName: `Column ${i + 1}`,
        field: `col${i + 1}`,
        valueGetter: (params: ValueGetterParams) => {
          const rowIndex = params.data;
          if (rowIndex ===100) {
            console.log('Accessing row index 9999999');
          }
          return columnLists[i][rowIndex];
        },
        sortable: true,
        filter: true,
      });
    }
    
    return columns;
  }, []);

  const colDefsInfinite =useMemo<ColDef[]>(() => {
    const columns: ColDef[] = [];
    for (let i = 0; i < COLUMNS; i++) {
      columns.push({
        headerName: `Column ${i + 1}`,
        field: `col${i + 1}`,
   
      });
    }
    return columns;
  }, []);


  const dataSource = useMemo(()=>{
    return {

      getRows:(params:IGetRowsParams)=>{
        const rowsThisPage = [];
        for (let i =params.startRow; i < params.endRow; i++) {
          const row: Record<string, number> = {};
          for (let col = 0; col < COLUMNS; col++) {
            row[`col${col + 1}`] = columnLists[col][rowIndexes[i]];
          }
          rowsThisPage.push(row);
        }
        params.successCallback(rowsThisPage,ROWS);
      }
    };

  },[]);

  const rowData = useMemo(() => {
    return rowIndexes;
  }, []);

  const defaultColDef = useMemo<ColDef>(() => ({
    width: 120,
    resizable: true,
  }), []);

  const myTheme = themeQuartz.withPart(colorSchemeDark);
return (
  <div style={{ display: 'flex', gap: '24px', height: '600px' }}>
    {<div style={{ flex: 1, minWidth: 0 }}>
      <AgGridReact
        ref={gridRefClient}
        theme={myTheme}
        columnDefs={colDefsClient}
        rowData={rowData}
        defaultColDef={defaultColDef}
      />
    </div>}
    <div style={{ flex: 1, minWidth: 0 }}>
      <AgGridReact
        ref={gridRefInfinite}
        theme={myTheme}
        columnDefs={colDefsInfinite}
        defaultColDef={defaultColDef}
        rowModelType="infinite"
        datasource={dataSource}
        cacheBlockSize={100}
        maxBlocksInCache={10}
      />
    </div>
  </div>
);
};

export default AgGridTest;

