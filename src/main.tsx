import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import {
  getDefaultConfig,
  RainbowKitProvider,
} from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { mainnet, sepolia, polygon, optimism, arbitrum, base, } from "wagmi/chains";
import "@rainbow-me/rainbowkit/styles.css";

const config = getDefaultConfig({
  appName: "Mi App RainbowKit",
  projectId: "4764cb0b8852760547f5a36b9d826354", // te explico abajo
  chains: [mainnet, sepolia, polygon, optimism, arbitrum, base],
  ssr: true,
});

const queryClient = new QueryClient();

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider >
            <App />
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </React.StrictMode>
  );
} else {
  throw new Error('Root element with id "root" not found');
}
