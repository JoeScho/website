import React from 'react';
import {
  Html, Head, Main, NextScript,
} from 'next/document';
import { ColorModeScript } from '@chakra-ui/react';

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        {/* Applies the saved colour mode before React loads, so dark mode doesn't flash light. */}
        <ColorModeScript />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
