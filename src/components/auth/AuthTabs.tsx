import { useState } from 'react';
import { LoginForm } from './LoginForm';
import { SignUpForm } from './SignUpForm';

export function AuthTabs() {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');

  return (
    <div>
      <div className="sm:hidden">
        <select
          className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value as 'login' | 'signup')}
        >
          <option value="login">Sign In</option>
          <option value="signup">Sign Up</option>
        </select>
      </div>
      <div className="hidden sm:block">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('login')}
              className={`${
                activeTab === 'login'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`${
                activeTab === 'signup'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Sign Up
            </button>
          </nav>
        </div>
      </div>
      <div className="mt-8">
        {activeTab === 'login' ? <LoginForm /> : <SignUpForm />}
      </div>
    </div>
  );
}