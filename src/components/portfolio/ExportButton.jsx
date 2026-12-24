import { useSelector } from 'react-redux';
import { getNetwork } from '../../networks';
import { activityCsv, downloadFile, portfolioCsv } from '../../services/exporter';
import { summarize } from '../../services/portfolio';

function ExportButton({ kind }) {
  const { holdings, prices, activity } = useSelector((state) => state.portfolio);
  const networkId = useSelector((state) => state.settings.networkId);

  const handleExport = () => {
    const network = getNetwork(networkId);
    if (kind === 'portfolio') {
      const { rows } = summarize(holdings, prices);
      downloadFile(`${network.name}-portfolio.csv`, portfolioCsv(rows));
    } else {
      downloadFile(`${network.name}-activity.csv`, activityCsv(activity));
    }
  };

  return (
    <button type='button' onClick={handleExport} className='rounded-xl border border-gray-600 px-4 py-2 hover:bg-neutral-900'>
      Export {kind} CSV
    </button>
  );
}

export default ExportButton;
