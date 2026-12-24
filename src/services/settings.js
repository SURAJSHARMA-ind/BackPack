import { readJson, writeJson } from "../lib/storage";

const STORAGE_KEY = "backpack.settings";

export const DEFAULT_SETTINGS = {
  currency: "usd",
  theme: "dark",
  networkId: "solana",
  rpcOverride: "",
  hideSmallBalances: false,
};

export function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...readJson(STORAGE_KEY, {}) };
}

export function saveSettings(settings) {
  writeJson(STORAGE_KEY, settings);
  return settings;
}

export function updateSetting(name, value) {
  return saveSettings({ ...loadSettings(), [name]: value });
}

export function resetSettings() {
  return saveSettings({ ...DEFAULT_SETTINGS });
}
