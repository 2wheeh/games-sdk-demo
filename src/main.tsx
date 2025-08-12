import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { XplaSocialAuthProvider } from '@xpla-games/xpla-social-auth-sdk';

import { WalletProvider, getChainOptions } from '@xpla/wallet-provider';

getChainOptions().then(chainOptions => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <WalletProvider {...chainOptions}>
        <XplaSocialAuthProvider
          network={{
            name: 'testnet',
            chainID: 'cube_47-5',
            lcd: 'https://cube-lcd.xpla.dev',
            ecd: 'https://cube-evm-rpc.xpla.dev',
            api: 'https://cube-api.xpla.io',
            walletconnectID: 0,
          }}
        >
          <App />
        </XplaSocialAuthProvider>
      </WalletProvider>
    </StrictMode>
  );
});
