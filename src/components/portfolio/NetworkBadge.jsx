import { getNetwork } from '../../networks';

const FAMILY_COLORS = {
  evm: 'bg-blue-900 text-blue-200',
  solana: 'bg-purple-900 text-purple-200',
  bitcoin: 'bg-orange-900 text-orange-200',
};

function NetworkBadge({ networkId }) {
  const network = getNetwork(networkId);
  const color = FAMILY_COLORS[network.family] ?? 'bg-neutral-700 text-gray-200';

  return (
    <span className={`rounded-full px-2 py-0.5 text-xs ${color}`} title={network.name}>
      {network.nativeSymbol}
    </span>
  );
}

export default NetworkBadge;
