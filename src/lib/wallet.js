import { BrowserProvider } from "ethers";

function getProvider() {
  if (window?.phantom?.ethereum?.isPhantom) {
    return window.phantom.ethereum;
  }

  if (window?.ethereum?.isPhantom) {
    return window.ethereum;
  }

  throw new Error("Phantom Wallet not found.");
}

export async function connectWallet() {
  const phantom = getProvider();

  await phantom.request({
    method: "eth_requestAccounts",
  });

  const provider = new BrowserProvider(phantom);
  const signer = await provider.getSigner();

  const address = await signer.getAddress();
  const network = await provider.getNetwork();

  return {
    address,
    chainId: Number(network.chainId),
    provider,
    signer,
  };
}