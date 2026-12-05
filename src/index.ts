import {NostrWebLNProvider} from '@getalby/sdk';
import {LNCWebLNProvider} from './connectors/LNCConnector.js';
import {LnbitsWebLNProvider} from './connectors/LnbitsConnector.js';
import './state/boot.js';

export * from './components/bc-button.js';
export * from './components/bc-pay-button.js';
export * from './components/bc-modal.js';
export * from './components/bc-connector-list.js';
export * from './components/bc-balance.js';
export * from './components/bc-currency-switcher.js';
export * from './components/pages/bc-send-payment.js';
export * from './components/connectors/index.js';
export * from './components/flows/bc-connect.js';
export * from './components/flows/bc-payment.js';
export * from './state/store.js';
export * from './api.js';

export const WebLNProviders = {
  NostrWebLNProvider: NostrWebLNProvider,
  LNCWebLNProvider,
  LnbitsWebLNProvider,
};

export * from './types/PaymentMethods.js';
