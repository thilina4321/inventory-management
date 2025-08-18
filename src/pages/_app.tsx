// pages/_app.tsx
import React from 'react';
import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import Layout from '../components/layout/Layout';
import '../styles/globals.css'; // Your Tailwind CSS file

type NextPageWithLayout = AppProps['Component'] & {
  requireAuth?: boolean;
  getLayout?: (page: React.ReactElement) => React.ReactElement;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({
  Component,
  pageProps,
}: AppPropsWithLayout): React.ReactElement {
  const router = useRouter();

  // Pages that don't need the main layout (like login)
  const authPages = ['/login', '/register', '/forgot-password'];
  const isAuthPage = authPages.includes(router.pathname);

  // If component has custom layout, use it
  if (Component.getLayout) {
    return Component.getLayout(<Component {...pageProps} />);
  }

  // For auth pages, render without layout
  if (isAuthPage) {
    return <Component {...pageProps} />;
  }

  // For all other pages, wrap with main layout
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}
