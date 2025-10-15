import { useMemo, useRef, useCallback } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule, themeQuartz, colorSchemeDark } from 'ag-grid-community';
import type { ColDef, GridReadyEvent, IDatasource } from 'ag-grid-community';
import { createRowByIndex } from './utils';

ModuleRegistry.registerModules([AllCommunityModule]);

const AgGridDemo = () => {
  const gridRef = useRef<AgGridReact>(null);

  const colDefs = useMemo<ColDef[]>(() => [
    { headerName: "List 1", field: "list1" },
    { headerName: "List 2", field: "list2" },
  ], []);


  const defaultColDef = useMemo<ColDef>(() => ({
    flex: 1,
  }), []);

  const myTheme = themeQuartz.withPart(colorSchemeDark);

  const onGridReady = useCallback((params: GridReadyEvent) => {
    const datasource: IDatasource = {
      rowCount: undefined,
      getRows: (rowParams) => {
        setTimeout(() => {
          console.log("Requesting rows from index:", rowParams.startRow, "to", rowParams.endRow);
          
          // Generate rows by index
          const rowsThisPage = [];
          for (let i = rowParams.startRow; i < rowParams.endRow; i++) {
            rowsThisPage.push(createRowByIndex(i));
          }

          rowParams.successCallback(rowsThisPage);
        }, 500);
      }
    }
    params.api.setGridOption('datasource', datasource);
  }, []);

  return (
    <div
      style={{ height: 600, width: '100%' }}
    >
      <AgGridReact
        ref={gridRef}
        theme={myTheme}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
        rowModelType='infinite'
        cacheBlockSize={2000}    
        maxBlocksInCache={50}
        onGridReady={onGridReady}
      />
    </div>
  );
};

export default AgGridDemo;

