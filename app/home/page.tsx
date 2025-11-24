'use client';

import { useMsal } from '@azure/msal-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const { instance, accounts } = useMsal();
  const router = useRouter();
  const [userName, setUserName] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');

  useEffect(() => {
    if (accounts.length === 0) {
      router.push('/login');
    } else {
      const account = accounts[0];
      setUserName(account.name || 'User');
      setUserEmail(account.username || '');
    }
  }, [accounts, router]);

  const handleLogout = async () => {
    try {
      await instance.logoutRedirect({
        postLogoutRedirectUri: '/login',
      });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const getAccessToken = async () => {
    try {
      const response = await instance.acquireTokenSilent({
        scopes: ['User.Read'],
        account: accounts[0],
      });
      console.log('Access Token:', response.accessToken);
      alert('Token retrieved! Check console for details.');
    } catch (error) {
      console.error('Token acquisition failed:', error);
      try {
        await instance.acquireTokenRedirect({
          scopes: ['User.Read'],
          account: accounts[0],
        });
      } catch (redirectError) {
        console.error('Token redirect failed:', redirectError);
      }
    }
  };

  if (accounts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome, {userName}!
              </h1>
              <p className="text-gray-600">{userEmail}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
            >
              Logout
            </button>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Account Information
            </h2>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-500">Name</p>
                <p className="text-base text-gray-900">{userName}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="text-base text-gray-900">{userEmail}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Account ID</p>
                <p className="text-base text-gray-900 font-mono text-xs break-all">
                  {accounts[0]?.homeAccountId}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Token Operations
            </h2>
            <button
              onClick={getAccessToken}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
            >
              Get Access Token
            </button>
            <p className="text-sm text-gray-500 mt-2">
              Click to retrieve and display access token in console
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
