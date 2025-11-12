import React from 'react'
import ChartBuilder from './ChartBuilder';
import ChartsGrid from './ChartsGrid';
import DashboardTabs from './DashboardTabs';
const ChartsContainer = () => {
  return (
  <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={cx("lg:col-span-2 rounded-2xl p-5 border shadow-lg transition-all duration-300", dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100")}>
      <ChartBuilder
        data={processedData}
        onAdd={handleAddChart}
        showTable={showTable}
        setShowTable={setShowTable}
      />
      {/* {showTable && <GridTable data={processedData} onSelectionChanged={(selectedRows) => {
    console.log('Selected rows:', selectedRows);
  }} />} */}
      <DashboardTabs
        dashboards={dashboards}
        onSelect={(idx) => setActiveDash(idx)}
      />
          <ChartsGrid
        charts={dashboards[activeDash].charts}
        data={processedData}
        onRemove={handleRemoveChart}
        onLayoutChange={handleLayoutChange}
      />
      </div>
      </section>

  )
}

export default ChartsContainer