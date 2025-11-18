'use client'

import { projectId, wagmiAdapter } from '@/config'
import { arbitrum, bsc, bscTestnet, mainnet } from '@reown/appkit/networks'
import { createAppKit } from '@reown/appkit/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode } from 'react'
import { cookieToInitialState, WagmiProvider, type Config } from 'wagmi'

const queryClient = new QueryClient()

if (!projectId) {
  throw new Error('Project ID is not defined')
}
createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks: [mainnet, arbitrum,bsc,bscTestnet],
  defaultNetwork: mainnet,
  features: {
    analytics: false,
    socials: ['google'],
    email: false,
    connectMethodsOrder: ["social", "wallet"],
    send: false,
    swaps: false,
    history: false,
    walletFeaturesOrder: []
  },
  themeMode: "light",
  
})

function ContextProvider({ children, cookies }: { children: ReactNode; cookies: string | null }) {
  const initialState = cookieToInitialState(wagmiAdapter.wagmiConfig as Config, cookies)
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig as Config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  )
}

export default ContextProvider