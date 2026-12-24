import { useSelector } from 'react-redux';
import { hideSmallBalances, largestHolding, summarize } from '../../services/portfolio';
import AssetRow from './AssetRow';
import EmptyState from './EmptyState';

function PortfolioSummary() {
  const { holdings, prices, status } = useSelector((state) => state.portfolio);
  const hideDust = useSelector((state) => state.settings.hideSmallBalances);

  const { total, rows } = summarize(holdings, prices);
  const visible = hideDust ? hideSmallBalances(rows) : rows;
  const top = largestHolding(visible);

  if (status === 'loading' && holdings.length === 0) {
    return <p className='text-gray-400'>Loading...</p>;
  }

  if (visible.length === 0) {
    return <EmptyState message='No assets to show yet.' />;
  }

  return (
    <section aria-labelledby='portfolio-title' className='flex flex-col gap-4'>
      <div>
        <h2 id='portfolio-title' className='text-sm text-gray-400'>
          Total value
        </h2>
        <p className='text-3xl font-bold'>${total.toFixed(2)}</p>
        <p className='text-sm text-gray-500'>
          Largest holding: {top.symbol} ({top.share.toFixed(1)}%)
        </p>
      </div>
      <ul className='flex flex-col gap-2'>
        {visible.map((asset, index) => (
          <AssetRow key={index} asset={asset} />
        ))}
      </ul>
    </section>
  );
}

export default PortfolioSummary;
