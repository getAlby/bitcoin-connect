import {ConnectorType} from './ConnectorType.js';

export type ConnectorConfig = {
  connectorName: string;
  connectorType: ConnectorType;
  nwcUrl?: string;
  lnbitsInstanceUrl?: string;
  lnbitsAdminKey?: string;
};
