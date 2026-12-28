/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.externals.push(
      '@metamask/sdk',
      '@walletconnect/ethereum-provider',
      '@walletconnect/universal-provider',
      'pino-pretty'
    );
    return config;
  },
};

export default nextConfig;