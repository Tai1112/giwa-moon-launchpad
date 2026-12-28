'use client';

import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi';
import { useState } from 'react';
import { giwaSepoliaAutoRouteDeployment } from '@ammora-protocol/sdk';

const GIWA_SEPOLIA_CHAIN_ID = 91342;

const sampleTokens = [
  { name: 'Moon Token', symbol: 'MOON', progress: 68, volume: '12.4 ETH', status: 'Live', address: '0x1234...abcd' },
  { name: 'GIWA Star', symbol: 'GSTAR', progress: 92, volume: '45.1 ETH', status: 'Near Graduation', address: '0x5678...efgh' },
  { name: 'Test Coin', symbol: 'TEST', progress: 100, volume: '89.2 ETH', status: 'Graduated', address: '0x9abc...ijkl' },
];

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();

  const [tokenName, setTokenName] = useState('My Token');
  const [tokenSymbol, setTokenSymbol] = useState('MTK');
  const [configId, setConfigId] = useState('1');
  const [txPreview, setTxPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedToken, setSelectedToken] = useState<any>(null);
  const [tradeAmount, setTradeAmount] = useState('');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [tradePreview, setTradePreview] = useState<string | null>(null);

  const isCorrectNetwork = chainId === GIWA_SEPOLIA_CHAIN_ID;

  const handleCreateTokenPreview = () => {
    setError(null);
    setTxPreview(null);

    if (!isConnected || !isCorrectNetwork) {
      setError('Hãy kết nối ví và chuyển sang GIWA Sepolia trước.');
      return;
    }

    if (!configId.trim()) {
      setError('Bạn cần nhập Config ID trước.');
      return;
    }

    const deployment = giwaSepoliaAutoRouteDeployment;
    const preview = {
      status: 'PREVIEW ONLY - Chưa gửi giao dịch',
      action: 'Create Token on GIWA Sepolia',
      token: { name: tokenName, symbol: tokenSymbol },
      configId: configId.trim(),
      factory: deployment.contracts.launch.factory,
      wallet: address,
      note: 'Bấm Confirm trong ví để tạo token thật (cần tích hợp SDK đầy đủ)',
    };
    setTxPreview(JSON.stringify(preview, null, 2));
  };

  const handleTradePreview = () => {
    if (!selectedToken || !tradeAmount) {
      setError('Chọn token và nhập số lượng.');
      return;
    }
    setError(null);

    const preview = {
      status: 'PREVIEW ONLY - Chưa gửi giao dịch',
      action: tradeType.toUpperCase(),
      token: selectedToken.symbol,
      amount: tradeAmount,
      tokenAddress: selectedToken.address,
      wallet: address,
      note: 'Đây là preview. Tích hợp SDK để thực hiện giao dịch thật trên bonding curve.',
    };
    setTradePreview(JSON.stringify(preview, null, 2));
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      color: '#e2e8f0',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem 1rem'
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{ fontSize: 48, fontWeight: 800, background: 'linear-gradient(90deg, #22c55e, #4ade80)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            GIWA MOON
          </h1>
          <p style={{ color: '#94a3b8', marginTop: 8 }}>Launchpad on GIWA Sepolia · Ammora SDK 0.4.4</p>
          <span style={{ background: '#22c55e22', color: '#4ade80', padding: '4px 12px', borderRadius: 20, fontSize: 14 }}>
            Owner Fee: 1%
          </span>
        </div>

        {/* Wallet */}
        <div style={{ background: '#1e293b', borderRadius: 16, padding: 24, marginBottom: 24, border: '1px solid #334155' }}>
          <h2 style={{ marginTop: 0, color: '#4ade80' }}>Wallet Connection</h2>
          {!isConnected ? (
            <div>
              {connectors.map((c) => (
                <button key={c.uid} onClick={() => connect({ connector: c })}
                  style={{ background: '#22c55e', color: '#0f172a', border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', marginRight: 8 }}>
                  Connect {c.name}
                </button>
              ))}
            </div>
          ) : (
            <div>
              <p>Connected: <strong>{address}</strong></p>
              <p>Chain ID: {chainId} {isCorrectNetwork ? <span style={{ color: '#4ade80' }}>✅ GIWA Sepolia</span> : <span style={{ color: '#f87171' }}>❌ Sai mạng</span>}</p>
              {!isCorrectNetwork && (
                <button onClick={() => switchChain({ chainId: GIWA_SEPOLIA_CHAIN_ID })}
                  style={{ background: '#22c55e', color: '#0f172a', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer' }}>
                  Switch to GIWA Sepolia
                </button>
              )}
              <button onClick={() => disconnect()} style={{ marginLeft: 8, background: '#334155', color: '#e2e8f0', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer' }}>
                Disconnect
              </button>
            </div>
          )}
        </div>

        {/* Token List */}
        <div style={{ background: '#1e293b', borderRadius: 16, padding: 24, marginBottom: 24, border: '1px solid #334155' }}>
          <h2 style={{ marginTop: 0, color: '#4ade80' }}>Launched Tokens</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            {sampleTokens.map((token, i) => (
              <div key={i} onClick={() => setSelectedToken(token)}
                style={{
                  background: selectedToken?.symbol === token.symbol ? '#22c55e22' : '#0f172a',
                  border: selectedToken?.symbol === token.symbol ? '1px solid #22c55e' : '1px solid #334155',
                  borderRadius: 12, padding: 16, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                <div>
                  <strong>{token.name}</strong> <span style={{ color: '#94a3b8' }}>({token.symbol})</span>
                  <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>Volume: {token.volume}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: token.status === 'Graduated' ? '#4ade80' : '#fbbf24' }}>{token.status}</div>
                  <div style={{ fontSize: 13 }}>{token.progress}%</div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: '#64748b', marginTop: 12 }}>Dữ liệu mẫu. Tích hợp SDK để đọc token thật từ chain.</p>
        </div>

        {/* Buy / Sell */}
        {selectedToken && (
          <div style={{ background: '#1e293b', borderRadius: 16, padding: 24, marginBottom: 24, border: '1px solid #22c55e' }}>
            <h2 style={{ marginTop: 0, color: '#4ade80' }}>Trade {selectedToken.symbol}</h2>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <button onClick={() => setTradeType('buy')}
                style={{ flex: 1, padding: 12, borderRadius: 8, border: 'none', background: tradeType === 'buy' ? '#22c55e' : '#334155', color: tradeType === 'buy' ? '#0f172a' : '#e2e8f0', fontWeight: 600, cursor: 'pointer' }}>
                Buy
              </button>
              <button onClick={() => setTradeType('sell')}
                style={{ flex: 1, padding: 12, borderRadius: 8, border: 'none', background: tradeType === 'sell' ? '#ef4444' : '#334155', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                Sell
              </button>
            </div>
            <input
              placeholder="Số lượng"
              value={tradeAmount}
              onChange={(e) => setTradeAmount(e.target.value)}
              style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#e2e8f0', marginBottom: 12 }}
            />
            <button onClick={handleTradePreview}
              style={{ width: '100%', padding: 14, borderRadius: 8, border: 'none', background: '#22c55e', color: '#0f172a', fontWeight: 700, cursor: 'pointer' }}>
              Preview {tradeType.toUpperCase()}
            </button>
            {tradePreview && (
              <pre style={{ background: '#0f172a', color: '#4ade80', padding: 16, borderRadius: 8, marginTop: 16, overflow: 'auto', fontSize: 13 }}>
                {tradePreview}
              </pre>
            )}
          </div>
        )}

        {/* Create Token */}
        <div style={{ background: '#1e293b', borderRadius: 16, padding: 24, border: '1px solid #334155' }}>
          <h2 style={{ marginTop: 0, color: '#4ade80' }}>Create New Token</h2>
          <p style={{ fontSize: 14, color: '#94a3b8' }}>Tạo token trên GIWA Sepolia bằng Config ID có sẵn.</p>
          <div style={{ display: 'grid', gap: 12, maxWidth: 400 }}>
            <input placeholder="Token Name" value={tokenName} onChange={(e) => setTokenName(e.target.value)}
              style={{ padding: 12, borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#e2e8f0' }} />
            <input placeholder="Token Symbol" value={tokenSymbol} onChange={(e) => setTokenSymbol(e.target.value)}
              style={{ padding: 12, borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#e2e8f0' }} />
            <input placeholder="Config ID" value={configId} onChange={(e) => setConfigId(e.target.value)}
              style={{ padding: 12, borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#e2e8f0' }} />
            <button onClick={handleCreateTokenPreview} disabled={!isConnected || !isCorrectNetwork}
              style={{ padding: 14, borderRadius: 8, border: 'none', background: '#22c55e', color: '#0f172a', fontWeight: 700, cursor: 'pointer' }}>
              Generate Create Token Preview
            </button>
          </div>
          {error && <p style={{ color: '#f87171', marginTop: 12 }}>{error}</p>}
          {txPreview && (
            <pre style={{ background: '#0f172a', color: '#4ade80', padding: 16, borderRadius: 8, marginTop: 16, overflow: 'auto', fontSize: 13 }}>
              {txPreview}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}