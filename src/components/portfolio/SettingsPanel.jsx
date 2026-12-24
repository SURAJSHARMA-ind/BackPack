import { useDispatch, useSelector } from 'react-redux';
import { resetAllSettings, setSetting } from '../../redux/wallet/settingsSlice';

function SettingsPanel() {
  const dispatch = useDispatch();
  const settings = useSelector((state) => state.settings);

  const change = (name) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    dispatch(setSetting({ name, value }));
  };

  return (
    <section aria-labelledby='settings-title' className='flex flex-col gap-4'>
      <h2 id='settings-title' className='text-lg font-semibold'>
        Settings
      </h2>

      <label className='flex items-center gap-3'>
        <input type='checkbox' checked={settings.hideSmallBalances} onChange={change('hideSmallBalances')} />
        Hide balances under $1
      </label>

      <div className='flex flex-col gap-1'>
        <label htmlFor='rpc-override' className='text-sm text-gray-400'>
          Custom RPC endpoint
        </label>
        <input
          id='rpc-override'
          value={settings.rpcOverride}
          onChange={change('rpcOverride')}
          placeholder='https://'
          className='bg-neutral-800 border border-gray-600 rounded-xl p-3'
        />
        {settings.rpcOverride && (
          <a href={settings.rpcOverride} target='_blank' rel='noopener noreferrer' className='text-sm text-blue-400'>
            Open endpoint
          </a>
        )}
      </div>

      <button type='button' onClick={() => dispatch(resetAllSettings())} className='underline text-left'>
        Reset to defaults
      </button>
    </section>
  );
}

export default SettingsPanel;
