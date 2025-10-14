# AG Grid Simple Demo

A simple, easy-to-understand implementation of AG Grid using the latest v32+ API.

## What's in This Demo

This is a **minimalist** AG Grid setup perfect for learning:

- ✅ **Simple Data** - Just 5 people with 3 fields (name, age, email)
- ✅ **Basic Sorting** - Click column headers to sort
- ✅ **Basic Filtering** - Click the menu icon in headers to filter
- ✅ **TypeScript Support** - Fully typed for better development experience
- ✅ **Modern v32+ API** - Using the latest AG Grid patterns
- ✅ **Alpine Theme** - Clean, modern theme applied via the `theme` prop

## Running the Demo

```bash
npm install
npm run dev
```

Then open your browser to the URL shown in the terminal (usually http://localhost:5173)

## Project Structure

- `src/AgGridDemo.tsx` - Main AG Grid component with all the configuration
- `src/App.tsx` - App wrapper component
- `src/App.css` - Application styles
- `src/index.css` - Global styles

## AG Grid Version

This project uses AG Grid Community Edition with the latest module-based architecture. The modules are registered once at the component level, which is the recommended approach for React applications.

## Understanding the Code

### 1. Data Structure
Your data is just an array of objects:
```typescript
interface Person {
  name: string;
  age: number;
  email: string;
}

const rowData = [
  { name: 'Alice Johnson', age: 28, email: 'alice@example.com' },
  { name: 'Bob Smith', age: 34, email: 'bob@example.com' },
  // ...
];
```

### 2. Column Definitions
Tell AG Grid which fields to display:
```typescript
const columnDefs = [
  { field: 'name', headerName: 'Name' },
  { field: 'age', headerName: 'Age' },
  { field: 'email', headerName: 'Email' },
];
```

### 3. Default Column Settings
Apply settings to all columns at once:
```typescript
const defaultColDef = {
  flex: 1,          // Columns share space equally
  sortable: true,   // Enable sorting
  filter: true,     // Enable filtering
};
```

### 4. Render the Grid
```typescript
<AgGridReact
  theme={themeAlpine}
  rowData={rowData}
  columnDefs={columnDefs}
  defaultColDef={defaultColDef}
/>
```

That's it! Just 4 simple pieces.

## Next Steps - Adding More Features

Once you're comfortable with the basics, you can add:

1. **More Data** - Add more rows to the `rowData` array
2. **More Columns** - Add more fields to your `Person` interface and column definitions
3. **Pagination** - Add `pagination={true}` to the grid
4. **Row Selection** - Add checkboxes to select rows
5. **Custom Formatting** - Use `valueFormatter` to format how data displays
6. **Cell Styling** - Add colors or styles to specific cells
7. **Your Own Data** - Replace the sample data with data from your JSON files

## Resources

- [AG Grid React Documentation](https://www.ag-grid.com/react-data-grid/)
- [AG Grid API Reference](https://www.ag-grid.com/react-data-grid/grid-api/)
- [AG Grid Examples](https://www.ag-grid.com/react-data-grid/examples/)
