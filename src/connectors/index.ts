import {ExtensionConnector} from './ExtensionConnector.js';
import {LnbitsConnector} from './LnbitsConnector.js';
import {LNCConnector} from './LNCConnector.js';
import {NWCConnector} from './NWCConnector.js';

export const connectors = {
  'extension.generic': ExtensionConnector,
  'nwc.alby': NWCConnector,
  'nwc.albyhub': NWCConnector,
  'nwc.generic': NWCConnector,
  'nwc.lnfi': NWCConnector,
  'nwc.coinos': NWCConnector,
  'nwc.flash': NWCConnector,
  'nwc.cashume': NWCConnector,
  'nwc.lnbits': NWCConnector,
  'nwc.rizful': NWCConnector,
  lnbits: LnbitsConnector,
  lnc: LNCConnector,
};
