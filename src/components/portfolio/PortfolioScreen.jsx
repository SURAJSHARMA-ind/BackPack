import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RxCross2 } from 'react-icons/rx';
import { refreshPrices } from '../../redux/wallet/portfolioSlice';
import ActivityFeed from './ActivityFeed';
import ExportButton from './ExportButton';
import NetworkSelector from './NetworkSelector';
import PortfolioSummary from './PortfolioSummary';
import SettingsPanel from './SettingsPanel';

function PortfolioScreen() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(refreshPrices());
    const timer = setInterval(() => dispatch(refreshPrices()), 30000);
    return () => clearInterval(timer);
  }, [dispatch]);

  return (
    <div className='min-h-screen bg-black text-white p-4 flex flex-col gap-8'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-semibold'>Portfolio</h1>
        <RxCross2
          aria-label='Close'
          onClick={() => navigate('/mainscreen')}
          className='text-3xl text-gray-400 hover:text-gray-500 cursor-pointer'
        />
      </div>
      <NetworkSelector />
      <PortfolioSummary />
      <div className='flex flex-wrap gap-3'>
        <ExportButton kind='portfolio' />
        <ExportButton kind='activity' />
      </div>
      <ActivityFeed />
      <SettingsPanel />
    </div>
  );
}

export default PortfolioScreen;
