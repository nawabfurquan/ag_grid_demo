import { useState, useMemo, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule, themeQuartz, colorSchemeDark } from 'ag-grid-community';
import type { ColDef } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

interface IRow {
  mission: string;
  company: string;
  location: string;
  date: string;
  time: string;
  rocket: string;
  price: number;
  successful: boolean;
}

const AgGridDemo = () => {
  // Simple sample data - just 5 people
  const [rowData, setRowData] = useState<IRow[]>([]);

  // Column definitions - simple 3 columns
  const [colDefs, setColDefs] = useState<ColDef[]>([
    { field: "mission" },
    { field: "company" },
    { field: "location" },
    { field: "date" },
    { field: "price" },
    { field: "successful" },
    { field: "rocket" }
  ]);

  useEffect(() => {
    fetch('https://www.ag-grid.com/example-assets/space-mission-data.json') // Fetch data from server
      .then(result => result.json()) // Convert to JSON
      .then(rowData => setRowData(rowData)); // Update state of `rowData`
  }, [])

  // Default settings for all columns
  const defaultColDef = useMemo<ColDef>(() => ({
    flex: 1,          // Columns will share available space equally
    sortable: true,   // Enable sorting on all columns
    filter: true,     // Enable filtering on all columns
  }), []);

  const myTheme = themeQuartz.withPart(colorSchemeDark);

  return (
    <div
      style={{ height: 600, width: '100%' }}
    >
      <AgGridReact
        theme={myTheme}
        rowData={rowData}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
      />
    </div>
  );
};

export default AgGridDemo;

