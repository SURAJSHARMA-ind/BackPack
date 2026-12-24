import ethereum from "./ethereum";
import polygon from "./polygon";
import arbitrum from "./arbitrum";
import optimism from "./optimism";
import base from "./base";
import avalanche from "./avalanche";
import bnb from "./bnb";
import fantom from "./fantom";
import gnosis from "./gnosis";
import celo from "./celo";
import solana from "./solana";
import near from "./near";
import aptos from "./aptos";
import sui from "./sui";
import cosmos from "./cosmos";
import polkadot from "./polkadot";
import cardano from "./cardano";
import tezos from "./tezos";
import algorand from "./algorand";
import stellar from "./stellar";
import ripple from "./ripple";
import tron from "./tron";
import bitcoin from "./bitcoin";
import litecoin from "./litecoin";

// Every supported network, keyed by id.
export const NETWORKS = {
  ethereum,
  polygon,
  arbitrum,
  optimism,
  base,
  avalanche,
  bnb,
  fantom,
  gnosis,
  celo,
  solana,
  near,
  aptos,
  sui,
  cosmos,
  polkadot,
  cardano,
  tezos,
  algorand,
  stellar,
  ripple,
  tron,
  bitcoin,
  litecoin,
};

export function getNetwork(id) {
  return NETWORKS[id];
}

export function listNetworks(family) {
  const all = Object.values(NETWORKS);
  return family ? all.filter((network) => network.family === family) : all;
}

// Networks that share a chain id usually mean a copy-paste mistake in a config file.
export function findDuplicateChainIds() {
  const seen = new Map();
  const duplicates = [];
  for (const network of Object.values(NETWORKS)) {
    const key = String(network.chainId);
    if (seen.has(key)) duplicates.push([seen.get(key), network.id]);
    else seen.set(key, network.id);
  }
  return duplicates;
}

export function findTokenBySymbol(networkId, symbol) {
  const network = getNetwork(networkId);
  return network?.tokens.find((token) => token.symbol === symbol);
}
