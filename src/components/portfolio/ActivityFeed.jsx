import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { filterByNetwork, groupByDay } from '../../services/activityFeed';
import { explorerTxUrl } from '../../services/solana';
import NetworkBadge from './NetworkBadge';

function ActivityFeed() {
  const activity = useSelector((state) => state.portfolio.activity);
  const [networkFilter, setNetworkFilter] = useState('');

  const groups = useMemo(
    () => groupByDay(filterByNetwork(activity, networkFilter)),
    [activity, networkFilter]
  );

  return (
    <section aria-labelledby='feed-title' className='flex flex-col gap-3'>
      <div className='flex items-center justify-between'>
        <h2 id='feed-title' className='text-lg font-semibold'>
          Activity
        </h2>
        <input
          aria-label='Filter by network id'
          value={networkFilter}
          onChange={(e) => setNetworkFilter(e.target.value)}
          placeholder='e.g. solana'
          className='bg-neutral-800 border border-gray-600 rounded-lg px-2 py-1 text-sm'
        />
      </div>

      {groups.map((group) => (
        <div key={group.label} className='flex flex-col gap-2'>
          <h3 className='text-sm text-gray-400'>{group.label}</h3>
          <ul className='flex flex-col gap-2'>
            {group.entries.map((item) => (
              <li key={item.hash} className='flex items-center justify-between rounded-xl bg-neutral-900 p-3'>
                <span className='flex items-center gap-2'>
                  <NetworkBadge networkId={item.networkId} />
                  <a href={explorerTxUrl(item.hash)} target='_blank' rel='noopener noreferrer' className='text-blue-400'>
                    {item.direction}
                  </a>
                </span>
                <span className='text-sm text-gray-500'>{item.memo}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default ActivityFeed;
