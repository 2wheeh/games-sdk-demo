import { MsgSend } from '@xpla/xpla.js';
import { useConnectedWallet, UserDenied, type TxResult } from '@xpla/wallet-provider';
import { useCallback, useState } from 'react';

const TEST_TO_ADDRESS = 'xpla19ag8xp6tlc7ahdvnt4q7f404qtw8vdymf0hyjc';

export function Tx() {
  const [txResult, setTxResult] = useState<TxResult | null>(null);
  const [txError, setTxError] = useState<string | null>(null);

  const connectedWallet = useConnectedWallet();

  const testTx = useCallback(async () => {
    if (!connectedWallet) {
      return;
    }
    if (connectedWallet.network.chainID.startsWith('dimension')) {
      alert(`Please only execute this example on Testnet`);
      return;
    }

    try {
      const transactionMsg = {
        msgs: [
          new MsgSend(connectedWallet.walletAddress, TEST_TO_ADDRESS, {
            axpla: 1000000,
          }),
        ],
      };

      const tx = await connectedWallet.post(transactionMsg);
      setTxResult(tx);
    } catch (error) {
      if (error instanceof UserDenied) {
        setTxError('User Denied');
      } else {
        setTxError('Unknown Error: ' + (error instanceof Error ? error.message : String(error)));
      }
    }
  }, [connectedWallet]);

  return (
    <>
      {connectedWallet?.availablePost && !txResult && !txError && (
        <button onClick={testTx}>Send 1USD to {TEST_TO_ADDRESS}</button>
      )}

      {txResult && <>{JSON.stringify(txResult, null, 2)}</>}
      {txError && <pre>{txError}</pre>}

      {connectedWallet && !connectedWallet.availablePost && <p>This connection does not support post()</p>}
    </>
  );
}
