import {
  init,
  launchModal,
  requestProvider,
  WebLNProviders,
} from '@getalby/bitcoin-connect';
import {
  Button,
  Connect,
  init as initReact,
  PayButton,
  Payment,
} from '@getalby/bitcoin-connect-react';

const coreInit: typeof init = initReact;
void [
  coreInit,
  launchModal,
  requestProvider,
  Button,
  Connect,
  PayButton,
  Payment,
];

// @ts-expect-error A provider constructor cannot be assigned to a symbol.
const provider: symbol = WebLNProviders.LNCWebLNProvider;
// @ts-expect-error A provider constructor cannot be assigned to a symbol.
const lnbits: symbol = WebLNProviders.LnbitsWebLNProvider;
// @ts-expect-error A React component cannot be assigned to a symbol.
const component: symbol = PayButton;
void [provider, lnbits, component];
