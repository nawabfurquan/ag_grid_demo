// export const ROWS = 5; 
// export const COLUMNS = 5;


// // const MEMORY_SIZE = 100000;

// const randomNum = () => {
//     return (
//         Math.floor((Math.random() * 100) + 1)
//     );
// };

// // const randomString = (length = 3) => {
// //     let result = "";
// //     let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
// //     for (let i=0; i<length; i++) {
// //         result += chars.charAt(Math.floor(Math.random() * chars.length));
// //     }
// //     return result;
// // }

// // Create column data once at module load time
// const createColumnData = () => {
//     console.log(`Creating column data: ${COLUMNS} columns × ${ROWS} rows...`);
//     const columns: Float32Array[] = [];
    
//     for (let col = 0; col < COLUMNS; col++) {
//         const columnData = new Float32Array(ROWS);
//         for (let i = 0; i < ROWS; i++) {
//             columnData[i] = randomNum();
//         }
//         columns.push(columnData);
//     }
    
//     console.log('Column data created!');
//     return columns;
// };

// // Create the column data ONCE when module loads
// const columnData = createColumnData();

// // // Create all row objects ONCE when module loads
// // const createAllRows = () => {
// //     console.log(`Converting to row format: ${ROWS} rows...`);
// //     const rows: Array<Record<string, number>> = [];
    
// //     for (let rowIdx = 0; rowIdx < ROWS; rowIdx++) {
// //         const row: Record<string, number> = {};
// //         for (let colIdx = 0; colIdx < COLUMNS; colIdx++) {
// //             row[`col${colIdx + 1}`] = columnData[colIdx][rowIdx];
// //         }
// //         rows.push(row);
// //     }
    
// //     console.log('Row conversion complete!');
// //     return rows;
// // };

// // // Generate all rows ONCE when module loads
// // const allRowsData = createAllRows();

// // Export function to get the pre-generated data
// // export const getAllRows = () => {
// //     return allRowsData;
// // };

// // // Keep this for backward compatibility (but it just accesses pre-generated data)
// // export const createRowByIndex = (index: number) => {
// //     return allRowsData[index % ROWS];
// // };

// export const getAllData = () => {
//     return columnData;
// }
// // ============ OLD CODE (with alternating numbers/strings) ============
// // const createStaticLists = () => {
// //     const columns: (Float32Array | string[])[] = [];
// //     
// //     for (let col = 0; col < COLUMNS; col++) {
// //         if (col % 2 === 0) {
// //             const columnData = new Float32Array(MEMORY_SIZE);
// //             for (let i = 0; i < MEMORY_SIZE; i++) {
// //                 columnData[i] = randomNum();
// //             }
// //             columns.push(columnData);
// //         } else {
// //             const columnData: string[] = [];
// //             for (let i = 0; i < MEMORY_SIZE; i++) {
// //                 columnData.push(randomString());
// //             }
// //             columns.push(columnData);
// //         }
// //     }
// //     
// //     return columns;
// // };