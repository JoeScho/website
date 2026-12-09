import React from 'react';
import { ChakraProvider } from '@chakra-ui/react';
import Head from 'next/head';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import Footer from '../components/Footer';

// Font Awesome CSS is imported above, so stop it injecting styles at runtime
// (avoids huge icons flashing before the styles load).
config.autoAddCss = false;

export default function App({ Component, pageProps }) {
  return (
    <ChakraProvider>
      <Head>
        <title>Joe Schofield</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Joe Schofield, software engineer. Work history, education and links." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
      <Footer />
    </ChakraProvider>
  );
}
