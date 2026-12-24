import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { listNetworks } from '../../networks';
import { setSetting } from '../../redux/wallet/settingsSlice';

// Lets the user pick which network the portfolio view shows. The choice can also come from
// a shared link such as /portfolio?network=ethereum.
function NetworkSelector() {
  const dispatch = useDispatch();
  const networkId = useSelector((state) => state.settings.networkId);
  const networks = listNetworks();

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('network');
    if (fromUrl) dispatch(setSetting({ name: 'networkId', value: fromUrl }));
  }, [dispatch]);

  return (
    <div className='flex flex-col gap-1'>
      <label htmlFor='network-select' className='text-sm text-gray-400'>
        Network
      </label>
      <select
        id='network-select'
        value={networkId}
        onChange={(e) => dispatch(setSetting({ name: 'networkId', value: e.target.value }))}
        className='bg-neutral-800 border border-gray-600 rounded-xl p-3'
      >
        {networks.map((network) => (
          <option key={network.id} value={network.id}>
            {network.name} ({network.nativeSymbol})
          </option>
        ))}
      </select>
    </div>
  );
}

export default NetworkSelector;
