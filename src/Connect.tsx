import { useConnectedWallet, useWallet } from '@xpla/wallet-provider';

export function Connect() {
  const { connect, disconnect } = useWallet();
  const wallet = useConnectedWallet();

  if (!wallet) return <button onClick={() => connect()}>Connect</button>;

  return (
    <div>
      <h3>Connected to: {wallet.walletAddress}</h3>
      <p>Network: {wallet.network.name}</p>
      <button onClick={disconnect}>Disconnect</button>
    </div>
  );
}
