// import { useMemo, useRef } from 'react';
// import { AgGridReact } from 'ag-grid-react';
// import { ModuleRegistry, AllCommunityModule, themeQuartz, colorSchemeDark } from 'ag-grid-community';
// import type { ColDef } from 'ag-grid-community';
// import { COLUMNS, getAllRows } from './utils';

// ModuleRegistry.registerModules([AllCommunityModule]);

// const AgGridDemo = () => {
//   const gridRef = useRef<AgGridReact>(null);

//   const colDefs = useMemo<ColDef[]>(() => {
//     const columns: ColDef[] = [];
//     for (let i = 1; i <= COLUMNS; i++) {
//       columns.push({
//         headerName: `Column ${i}`,
//         field: `col${i}`,
//       });
//     }
//     return columns;
//   }, []);

//   // Get the pre-generated row data (created once when utils module loaded)
//   const rowData = useMemo(() => {
//     console.log('Getting pre-generated row data...');
//     return getAllRows();
//   }, []);

//   const defaultColDef = useMemo<ColDef>(() => ({
//     width: 120,
//     resizable: true,
//     filter: true,
//     sortable: true,
//   }), []);

//   const myTheme = themeQuartz.withPart(colorSchemeDark);

//   // const onGridReady = useCallback((params: GridReadyEvent) => {
//   //   const datasource: IDatasource = {
//   //     rowCount: undefined,
//   //     getRows: (rowParams) => {
//   //         console.log("Requesting rows from index:", rowParams.startRow, "to", rowParams.endRow);
          
//   //         // Generate rows by index
//   //         const rowsThisPage = [];
//   //         for (let i = rowParams.startRow; i < rowParams.endRow; i++) {
//   //           rowsThisPage.push(createRowByIndex(i));
//   //         }

//   //         rowParams.successCallback(rowsThisPage);
//   //     }
//   //   }
//   //   params.api.setGridOption('datasource', datasource);
//   // }, []);

//   return (
//     <div
//       style={{ height: 600, width: '100%' }}
//     >
//       <AgGridReact
//         ref={gridRef}
//         theme={myTheme}
//         columnDefs={colDefs}
//         rowData={rowData}
//         defaultColDef={defaultColDef}
//       />
//     </div>
//   );
// };

// export default AgGridDemo;

