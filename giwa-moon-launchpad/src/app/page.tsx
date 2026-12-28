'use client';

import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi';
import { useState } from 'react';

const GIWA_SEPOLIA_CHAIN_ID = 91342;

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const [txPreview, setTxPreview] = useState<string | null>(null);

  const isCorrectNetwork = chainId === GIWA_SEPOLIA_CHAIN_ID;

  const handleCreateTokenPreview = () => {
    // Placeholder: Đây là nơi bạn sẽ gọi SDK để tạo transaction plan
    const preview = {
      action: "Create Token on GIWA MOON",
      network: "GIWA Sepolia (91342)",
      ownerFee: "1%",
      note: "Review this plan carefully before signing in your wallet.",
      status: "PREVIEW ONLY - No transaction sent"
    };
    setTxPreview(JSON.stringify(preview, null, 2));
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>GIWA MOON</h1>
      <p>Launchpad on GIWA Sepolia · Powered by Ammora SDK 0.4.4</p>
      <p><strong>Owner Fee Preference:</strong> 1%</p>

      <hr />

      <h2>Wallet Connection</h2>
      {!isConnected ? (
        <div>
          {connectors.map((connector) => (
            <button
              key={connector.uid}
              onClick={() => connect({ connector })}
              style={{ marginRight: 8, padding: '8px 16px' }}
            >
              Connect {connector.name}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <p>Connected: {address}</p>
          <p>Current Chain ID: {chainId} {isCorrectNetwork ? '✅' : '❌ Wrong network'}</p>
          {!isCorrectNetwork && (
            <button onClick={() => switchChain({ chainId: GIWA_SEPOLIA_CHAIN_ID })}>
              Switch to GIWA Sepolia
            </button>
          )}
          <br /><br />
          <button onClick={() => disconnect()}>Disconnect</button>
        </div>
      )}

      <hr />

      <h2>Create Token (Preview)</h2>
      <p>This button only shows a transaction plan preview. No real transaction is sent until you explicitly confirm in your wallet.</p>
      <button onClick={handleCreateTokenPreview} disabled={!isConnected || !isCorrectNetwork}>
        Generate Create Token Preview
      </button>

      {txPreview && (
        <pre style={{ background: '#111', color: '#0f0', padding: 16, marginTop: 16, overflow: 'auto' }}>
          {txPreview}
        </pre>
      )}

      <hr />

      <h2>Next Steps</h2>
      <ol>
        <li>Connect wallet and switch to GIWA Sepolia.</li>
        <li>Clone official examples: <code>git clone https://github.com/AmmoraLabs/ammora-examples</code></li>
        <li>Study launch config + create launch flow.</li>
        <li>Replace the preview placeholder with real SDK calls.</li>
        <li>Always show full transaction plan + fees before requesting signature.</li>
      </ol>

      <p style={{ marginTop: 32, color: '#666' }}>
        This is a starter template. Full bonding-curve, buy/sell, and graduation logic requires integrating the Ammora SDK according to the official documentation.
      </p>
    </div>
  );
}
