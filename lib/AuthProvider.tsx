'use client';

import { MsalProvider } from '@azure/msal-react';
import { PublicClientApplication } from '@azure/msal-browser';
import { msalConfig } from './msalConfig';
import { ReactNode, useEffect, useState } from 'react';

let msalInstance: PublicClientApplication | null = null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [instance, setInstance] = useState<PublicClientApplication | null>(null);

  useEffect(() => {
    const initializeMsal = async () => {
      if (!msalInstance) {
        msalInstance = new PublicClientApplication(msalConfig);
        await msalInstance.initialize();
      }
      setInstance(msalInstance);
    };

    initializeMsal();
  }, []);

  if (!instance) {
    return <div>Loading authentication...</div>;
  }

  return <MsalProvider instance={instance}>{children}</MsalProvider>;
}
