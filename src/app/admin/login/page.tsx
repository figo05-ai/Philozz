import React from 'react';
import type { Metadata } from 'next';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';

export const instant = false;

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'PHILOZZ Owner Administration Sign In',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLoginPage() {
  // Keep the login shell static and request-free so it can never be served
  // as an empty prerendered document. Authenticated users can go to /admin.
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
      }}
    >
      <AdminLoginForm />
    </div>
  );
}
