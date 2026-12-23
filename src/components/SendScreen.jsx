import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RxCross2 } from 'react-icons/rx';
import { resetSend, sendSolTransfer } from '../redux/wallet/transactionSlice';
import { explorerTxUrl, getBalanceLamports } from '../services/solana';
import { formatLamports } from '../utils/format';
import { validateSendForm } from '../utils/validation';
import SendConfirm from './SendConfirm';

function SendScreen() {
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState('form'); // form | confirm
  const [balance, setBalance] = useState(null);
  const [formError, setFormError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const wallets = useSelector((state) => state.seedGenerator.wallets);
  const walletno = useSelector((state) => state.navigator.wallet);
  const { sendStatus, sendError, lastSignature } = useSelector(
    (state) => state.transactions
  );
  const senderAddress = wallets[walletno]?.publicKey;

  // Start and finish with a clean send state, so an old result never shows on a new transfer.
  useEffect(() => {
    dispatch(resetSend());
    return () => {
      dispatch(resetSend());
    };
  }, [dispatch]);

  useEffect(() => {
    if (!senderAddress) return undefined;
    let cancelled = false;
    getBalanceLamports(senderAddress)
      .then((lamports) => {
        if (!cancelled) setBalance(lamports);
      })
      .catch(() => {
        // The balance is a convenience. The transfer re-checks it with a fresh read.
        if (!cancelled) setBalance(null);
      });
    return () => {
      cancelled = true;
    };
  }, [senderAddress]);

  const handleReview = (event) => {
    event.preventDefault();
    const checked = validateSendForm({
      to,
      amountSol: amount,
      balanceLamports: balance,
      senderAddress,
    });
    if (checked.error) {
      setFormError(checked.error);
      return;
    }
    setFormError('');
    setStep('confirm');
  };

  const handleConfirm = () => {
    dispatch(sendSolTransfer({ to, amountSol: amount }));
  };

  if (!senderAddress) {
    return (
      <div className='min-h-screen bg-black text-white p-4'>
        <p>No wallet found. Create or import a wallet first.</p>
        <button className='mt-4 underline' onClick={() => navigate('/')}>
          Go back
        </button>
      </div>
    );
  }

  if (sendStatus === 'succeeded') {
    return (
      <div className='min-h-screen bg-black text-white p-4 flex flex-col gap-6'>
        <h1 className='text-2xl font-semibold'>Transfer sent</h1>
        <p className='text-gray-300'>
          {amount} SOL is on its way and confirmed on devnet.
        </p>
        <a
          href={explorerTxUrl(lastSignature)}
          target='_blank'
          rel='noopener noreferrer'
          className='text-blue-400 underline break-all'
        >
          View on Solana Explorer
        </a>
        <button
          type='button'
          onClick={() => navigate('/mainscreen')}
          className='rounded-xl bg-blue-500 py-3 font-medium hover:bg-blue-600'
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-black text-white p-4 flex flex-col gap-6'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-semibold'>Send SOL</h1>
        <RxCross2
          aria-label='Close'
          onClick={() => navigate('/mainscreen')}
          className='text-3xl text-gray-400 hover:text-gray-500 cursor-pointer'
        />
      </div>

      {step === 'confirm' ? (
        <SendConfirm
          to={to.trim()}
          amountSol={amount.trim()}
          status={sendStatus}
          error={sendError}
          onConfirm={handleConfirm}
          onBack={() => setStep('form')}
        />
      ) : (
        <form onSubmit={handleReview} className='flex flex-col gap-4' noValidate>
          <div className='flex flex-col gap-1'>
            <label htmlFor='send-to' className='text-sm text-gray-400'>
              Recipient address
            </label>
            <input
              id='send-to'
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder='Solana address'
              autoComplete='off'
              spellCheck={false}
              className='bg-neutral-800 border border-gray-600 rounded-xl p-3 font-mono text-sm'
            />
          </div>

          <div className='flex flex-col gap-1'>
            <label htmlFor='send-amount' className='text-sm text-gray-400'>
              Amount (SOL)
            </label>
            <input
              id='send-amount'
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder='0.0'
              inputMode='decimal'
              autoComplete='off'
              className='bg-neutral-800 border border-gray-600 rounded-xl p-3'
            />
            <p className='text-sm text-gray-500'>
              {balance === null
                ? 'Balance unavailable'
                : `Available: ${formatLamports(balance)} SOL`}
            </p>
          </div>

          {formError && (
            <p role='alert' className='text-red-400 text-sm'>
              {formError}
            </p>
          )}

          <button
            type='submit'
            className='rounded-xl bg-blue-500 py-3 font-medium hover:bg-blue-600'
          >
            Review
          </button>
        </form>
      )}
    </div>
  );
}

export default SendScreen;
