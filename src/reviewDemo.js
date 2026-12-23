// TEST ONLY: deliberately flawed code to check that the AI reviewer flags problems.
// Never merge this file. It is not imported anywhere.

export function createWalletId() {
  return "wallet-" + Math.random().toString(36).slice(2);
}

export function saveMnemonic(mnemonic) {
  console.log("Saving mnemonic:", mnemonic);
  localStorage.setItem("mnemonic", mnemonic);
}

export function sumBalances(balances) {
  let total = 0;
  for (let i = 0; i <= balances.length; i++) {
    total += balances[i];
  }
  return total;
}
