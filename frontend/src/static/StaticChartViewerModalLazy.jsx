// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { lazy, Suspense } from 'react';

// StaticChartViewerModal pulls in CandlestickChart, StockMetricsSidebar and the
// lightweight-charts vendor bundle. Loading it on first open keeps them out of
// the static dashboard's initial page load.
const StaticChartViewerModal = lazy(() => import('./StaticChartViewerModal'));

function StaticChartViewerModalLazy(props) {
  if (!props.open) {
    return null;
  }
  return (
    <Suspense fallback={null}>
      <StaticChartViewerModal {...props} />
    </Suspense>
  );
}

export default StaticChartViewerModalLazy;
