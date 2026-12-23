import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaArrowDown, FaArrowUp } from 'react-icons/fa6';
import { loadHistory } from '../redux/wallet/transactionSlice';
import { explorerTxUrl } from '../services/solana';
import { formatBlockTime, formatLamports, shortenAddress } from '../utils/format';

const LABELS = { received: 'Received', sent: 'Sent', unknown: 'Transaction' };

function TransactionHistory({ address }) {
  const dispatch = useDispatch();
  const { history, historyStatus, historyError } = useSelector(
    (state) => state.transactions
  );

  useEffect(() => {
    if (address) dispatch(loadHistory(address));
  }, [address, dispatch]);

  return (
    <section aria-labelledby='history-title' className='flex flex-col gap-3'>
      <h2 id='history-title' className='text-lg font-semibold'>
        Recent activity
      </h2>

      {historyStatus === 'loading' && history.length === 0 && (
        <p className='text-gray-400'>Loading...</p>
      )}

      {historyStatus === 'failed' && (
        <div role='alert' className='text-red-400 text-sm flex items-center gap-3'>
          <span>{historyError}</span>
          <button
            type='button'
            onClick={() => dispatch(loadHistory(address))}
            className='underline'
          >
            Retry
          </button>
        </div>
      )}

      {historyStatus === 'succeeded' && history.length === 0 && (
        <p className='text-gray-400'>No transactions yet.</p>
      )}

      <ul className='flex flex-col gap-2'>
        {history.map((tx) => {
          const Icon = tx.direction === 'received' ? FaArrowDown : FaArrowUp;
          const sign = tx.direction === 'received' ? '+' : '-';
          return (
            <li key={tx.signature}>
              <a
                href={explorerTxUrl(tx.signature)}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center justify-between gap-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 p-3'
              >
                <span className='flex items-center gap-3 min-w-0'>
                  <Icon className='bg-neutral-800 rounded-full p-2 w-8 h-8 text-blue-400 shrink-0' />
                  <span className='min-w-0'>
                    <span className='block font-medium'>
                      {LABELS[tx.direction]}
                      {tx.failed && <span className='ml-2 text-red-400 text-sm'>Failed</span>}
                    </span>
                    <span className='block text-xs text-gray-500 truncate'>
                      {shortenAddress(tx.signature, 6)} - {formatBlockTime(tx.blockTime)}
                    </span>
                  </span>
                </span>
                <span className='shrink-0'>
                  {sign}
                  {formatLamports(tx.lamports)} SOL
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default TransactionHistory;
