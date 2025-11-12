"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
// import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { 
  AllCommunityModule, 
  ModuleRegistry, 
  GridReadyEvent, 
  ColDef,
  GridApi,
  ValueFormatterParams,
  ICellRendererParams
} from 'ag-grid-community';
import styles from './GridTable.module.css';

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

type DataType = Record<string, string | number | boolean>;

interface GridTableProps {
  data: DataType[];
  onSelectionChanged?: (selectedRows: DataType[]) => void;
}

export default function GridTable({ data, onSelectionChanged }: GridTableProps) {
  const [gridApi, setGridApi] = useState<GridApi | null>(null);
  const [rowCount, setRowCount] = useState<number>(10);

  // Update grid height when data or page size changes
  useEffect(() => {
    if (!data) return;
    
    const rowHeight = 40; // Default AG Grid row height
    const headerHeight = 50; // Header height
    const paginationHeight = 40; // Pagination controls height
    const rowsToShow = Math.min(data.length, rowCount);
    const calculatedHeight = Math.max(
      (rowsToShow * rowHeight) + headerHeight + paginationHeight,
      200 // Minimum height
    );
    
    const finalHeight = Math.min(calculatedHeight, 800); // Max height 800px
    document.documentElement.style.setProperty('--grid-height', `${finalHeight}px`);
  }, [data, rowCount]);

  // Automatically generate columns from the first row of data
  const columnDefs = useMemo<ColDef[]>(() => {
    if (!data || data.length === 0) return [];
    return [
      {
        headerCheckboxSelection: true,
        checkboxSelection: true,
        width: 40,
        pinned: 'left' as const,
        lockPosition: true,
        suppressMenu: true,
        suppressMovable: true,
        maxWidth: 40
      },
      ...Object.keys(data[0]).map(key => {
        // Sample the first non-null value in the column
        const sampleValue = data.find(row => row[key] !== null && row[key] !== undefined)?.[key] ?? '';
        
        // Helper function to validate and parse dates
        const isValidDate = (dateStr: string): boolean => {
          const parsed = new Date(dateStr);
          if (isNaN(parsed.getTime())) return false;
          
          // Common date formats check
          const dateFormats = [
            /^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/, // YYYY-MM-DD or YYYY/MM/DD
            /^\d{1,2}[-/]\d{1,2}[-/]\d{4}$/, // DD-MM-YYYY or DD/MM/YYYY
            /^\d{4}[-/]\d{1,2}[-/]\d{1,2}\s\d{1,2}:\d{2}/, // YYYY-MM-DD HH:mm
            /^\d{1,2}[-/]\d{1,2}[-/]\d{2}$/ // DD-MM-YY or DD/MM/YY
          ];
          
          return dateFormats.some(format => format.test(dateStr));
        };

        // Determine column type by analyzing data
        const getColumnType = (value: any) => {
          if (typeof value === 'number') return 'number';
          if (typeof value === 'boolean') return 'boolean';
          if (typeof value === 'string') {
            // Check if it's a valid date
            if (isValidDate(value)) return 'date';
            // Check if string contains only numbers
            if (/^\d+$/.test(value)) return 'number';
          }
          return 'text';
        };

        const columnType = getColumnType(sampleValue);

        const baseColumn = {
          field: key,
          headerName: key.charAt(0).toUpperCase() + key.slice(1), // Capitalize header
          sortable: true,
          filter: true,
          resizable: true,
          filterParams: {
            buttons: ['reset', 'apply'],
            closeOnApply: true
          }
        };

        switch (columnType) {
          case 'date':
            return {
              ...baseColumn,
              filter: 'agDateColumnFilter',
              valueFormatter: (params: ValueFormatterParams) => {
                if (!params.value) return '';
                try {
                  const date = new Date(params.value);
                  if (isNaN(date.getTime())) return params.value;
                  
                  // Check if the date includes time
                  const hasTime = params.value.includes(':');
                  if (hasTime) {
                    return date.toLocaleString(undefined, {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit'
                    });
                  }
                  
                  return date.toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                  });
                } catch {
                  return params.value;
                }
              },
              comparator: (valueA: string, valueB: string) => {
                try {
                  // Handle empty values
                  if (!valueA && !valueB) return 0;
                  if (!valueA) return -1;
                  if (!valueB) return 1;

                  const dateA = new Date(valueA);
                  const dateB = new Date(valueB);
                  
                  // Handle invalid dates
                  if (isNaN(dateA.getTime()) && isNaN(dateB.getTime())) return 0;
                  if (isNaN(dateA.getTime())) return -1;
                  if (isNaN(dateB.getTime())) return 1;
                  
                  return dateA.getTime() - dateB.getTime();
                } catch {
                  return 0;
                }
              },
              filterParams: {
                comparator: (filterDate: Date, cellValue: string) => {
                  if (!cellValue) return -1;
                  try {
                    const cellDate = new Date(cellValue);
                    const filterTime = filterDate.getTime();
                    const cellTime = cellDate.getTime();
                    if (cellTime < filterTime) return -1;
                    if (cellTime > filterTime) return 1;
                    return 0;
                  } catch {
                    return -1;
                  }
                }
              }
            };
          case 'number':
            return {
              ...baseColumn,
              filter: 'agNumberColumnFilter',
              valueFormatter: (params: ValueFormatterParams) => {
                if (params.value === null || params.value === undefined) return '';
                return typeof params.value === 'number' ? 
                  params.value.toLocaleString() : params.value;
              },
              comparator: (valueA: number, valueB: number) => valueA - valueB
            };
          case 'boolean':
            return {
              ...baseColumn,
              filter: 'agSetColumnFilter',
              cellRenderer: (params: any) => 
                params.value === true ? 'Yes' : params.value === false ? 'No' : ''
            };
          default: // text
            return {
              ...baseColumn,
              filter: 'agTextColumnFilter',
              filterParams: {
                ...baseColumn.filterParams,
                filterOptions: ['contains', 'equals', 'startsWith', 'endsWith'],
                defaultOption: 'contains'
              }
            };
        }
      })
    ];
  }, [data]);

  const defaultColDef = useMemo(() => ({
    flex: 1,
    minWidth: 100,
    editable: false,
    floatingFilter: true,
  }), []);

  const onGridReady = useCallback((params: GridReadyEvent) => {
    setGridApi(params.api);
    params.api.sizeColumnsToFit();
  }, []);

  const handleSelectionChanged = useCallback(() => {
    if (gridApi && onSelectionChanged) {
      const selectedRows = gridApi.getSelectedRows();
      onSelectionChanged(selectedRows);
    }
  }, [gridApi, onSelectionChanged]);

  const onPaginationChanged = useCallback(() => {
    if (gridApi) {
      const pageSize = gridApi.paginationGetPageSize();
      setRowCount(pageSize);
    }
  }, [gridApi]);

  if (!data || data.length === 0) {
    return <div className="text-center p-4">No data available</div>;
  }
const cx = (...parts:any) => parts.filter(Boolean).join(" ");
  const dark = true;
  return (
    // <div className="w-full h-[600px] my-4 shadow-md">
      <div className={cx("w-full h-[600px] my-4 rounded-2xl border shadow-lg transition-all duration-300" , dark ? "bg-gray-800 border-gray-700" : "bg-gradient-to-b from-white to-gray-50 border-gray-100")}>
      {/* <h3 className="font-semibold mb-3">Data Table</h3> */}
      {/* <div className={cx("overflow-auto rounded-lg border", dark ? "border-gray-700" : "border-gray-100")}> */}
      <AgGridReact
        rowData={data}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        onGridReady={onGridReady}
        onSelectionChanged={handleSelectionChanged}
        onPaginationChanged={onPaginationChanged}
        rowSelection="multiple"
        animateRows={true}
        enableCellTextSelection={true}
        suppressMovableColumns={false}
        suppressRowClickSelection={true}
        pagination={true}
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 20, 50, 100]}
      />
    {/* </div> */}
    </div>
  );
}