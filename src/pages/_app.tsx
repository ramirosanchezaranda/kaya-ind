import type { AppProps } from 'next/app';
import 'aos/dist/aos.css';
// TODO: Migrate to App Router global styles
import '../app/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}

export default MyApp;
