import { AuthLayout } from './auth/AuthLayout';
import { AuthTabs } from './auth/AuthTabs';

export function Auth() {
  return (
    <AuthLayout title="Welcome to MortgageCRM">
      <AuthTabs />
    </AuthLayout>
  );
}