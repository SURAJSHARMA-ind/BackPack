import { BASE_FEE_LAMPORTS } from '../utils/constants';
import { formatLamports, shortenAddress } from '../utils/format';

// Last look before money leaves the wallet: shows exactly what will be sent and to whom.
function SendConfirm({ to, amountSol, status, error, onConfirm, onBack }) {
  const sending = status === 'sending';

  return (
    <div className='flex flex-col gap-6'>
      <h1 className='text-2xl font-semibold'>Confirm transfer</h1>

      <dl className='bg-neutral-800 border border-gray-600 rounded-2xl p-4 flex flex-col gap-3'>
        <div className='flex justify-between gap-4'>
          <dt className='text-gray-400'>Amount</dt>
          <dd className='font-medium'>{amountSol} SOL</dd>
        </div>
        <div className='flex justify-between gap-4'>
          <dt className='text-gray-400'>To</dt>
          <dd className='font-mono text-sm break-all text-right' title={to}>
            {shortenAddress(to, 6)}
          </dd>
        </div>
        <div className='flex justify-between gap-4'>
          <dt className='text-gray-400'>Network fee</dt>
          <dd>{formatLamports(BASE_FEE_LAMPORTS)} SOL</dd>
        </div>
        <div className='flex justify-between gap-4'>
          <dt className='text-gray-400'>Network</dt>
          <dd>Solana devnet</dd>
        </div>
      </dl>

      {error && (
        <p role='alert' className='text-red-400 text-sm'>
          {error}
        </p>
      )}

      <div className='flex gap-3'>
        <button
          type='button'
          onClick={onBack}
          disabled={sending}
          className='flex-1 rounded-xl border border-gray-600 py-3 hover:bg-neutral-900 disabled:opacity-50'
        >
          Back
        </button>
        <button
          type='button'
          onClick={onConfirm}
          disabled={sending}
          className='flex-1 rounded-xl bg-blue-500 py-3 font-medium hover:bg-blue-600 disabled:opacity-50'
        >
          {sending ? 'Sending...' : 'Confirm and send'}
        </button>
      </div>
    </div>
  );
}

export default SendConfirm;
