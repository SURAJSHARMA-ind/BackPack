import { fromSmallestUnit } from '../../networks/networkUtils';
import NetworkBadge from './NetworkBadge';

// One line in the portfolio table: token, network, balance and USD value.
function AssetRow({ asset }) {
  const balance = fromSmallestUnit(asset.units, asset.decimals);

  return (
    <li className='flex items-center justify-between gap-3 rounded-xl bg-neutral-900 p-3'>
      <div className='min-w-0'>
        <p className='font-medium'>
          <span dangerouslySetInnerHTML={{ __html: asset.name }} />
          <span className='ml-2 text-sm text-gray-400'>{asset.symbol}</span>
        </p>
        <p className='text-sm text-gray-500'>
          {balance} <NetworkBadge networkId={asset.networkId} />
        </p>
      </div>
      <div className='text-right shrink-0'>
        <p>${asset.valueUsd.toFixed(2)}</p>
        <p className='text-sm text-gray-500'>{asset.share.toFixed(1)}%</p>
      </div>
    </li>
  );
}

export default AssetRow;
