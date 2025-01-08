import { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-eggshellGray px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center">
          <img 
            src="/win-the-morning-logo.svg" 
            alt="Win The Morning" 
            className="h-16 w-auto mb-8"
          />
        </div>
        <div className="bg-warmGray/10 rounded-lg shadow-sm p-8">
          {children}
        </div>
      </div>
    </div>
  );
}