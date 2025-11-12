"use client";

interface FileMetadataProps {
  data: any[];
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  lastModified?: Date;
}

export default function FileMetadata({ 
  data, 
  fileName = 'Unknown',
  fileSize = 0,
  fileType = 'Unknown',
  lastModified = new Date() 
}: FileMetadataProps) {
  if (!data || data.length === 0) return null;

  type DataType = 'text' | 'number' | 'date' | 'boolean' | 'object' | 'unknown';
  
  type ColumnTypes = {
    [key: string]: DataType;
  };

  type GroupedColumns = {
    [key in DataType]?: string[];
  };

  const detectDataType = (value: any): DataType => {
    if (value === null || value === undefined) return 'unknown';
    
    if (typeof value === 'number') return 'number';
    if (typeof value === 'boolean') return 'boolean';
    if (typeof value === 'object') return 'object';
    
    if (typeof value === 'string') {
      // Check for date format
      if (!isNaN(Date.parse(value)) && value.match(/^\d{4}[-/]\d{1,2}[-/]\d{1,2}/)) {
        return 'date';
      }
      // Check for numeric strings
      if (!isNaN(Number(value)) && value.trim() !== '') {
        return 'number';
      }
      // Check for boolean strings
      if (['true', 'false'].includes(value.toLowerCase())) {
        return 'boolean';
      }
    }
    
    return 'text';
  };

  const getColumnTypes = (): ColumnTypes => {
    if (data.length === 0) return {};
    const sample = data[0];
    
    return Object.keys(sample).reduce<ColumnTypes>((acc, key) => {
      const value = sample[key];
      const type = detectDataType(value);
      return { ...acc, [key]: type };
    }, {});
  };

  const metadata = {
    rowCount: data.length,
    columnCount: Object.keys(data[0] || {}).length,
    columns: Object.keys(data[0] || {}),
    columnTypes: getColumnTypes(),
    fileName,
    fileSize: (fileSize / 1024 / 1024).toFixed(2), // Convert to MB
    fileType,
    lastModified: lastModified.toLocaleString()
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4">
      <h3 className="text-lg font-semibold mb-3">File Metadata</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <p className="text-sm text-gray-500">File Name</p>
          <p className="font-medium">{metadata.fileName}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">File Size</p>
          <p className="font-medium">{metadata.fileSize} MB</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">File Type</p>
          <p className="font-medium">{metadata.fileType}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Last Modified</p>
          <p className="font-medium">{metadata.lastModified}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Rows</p>
          <p className="font-medium">{metadata.rowCount.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Columns</p>
          <p className="font-medium">{metadata.columnCount}</p>
        </div>
      </div>    
    </div>
  );
}