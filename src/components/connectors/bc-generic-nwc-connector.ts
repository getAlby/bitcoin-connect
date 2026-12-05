import {customElement} from 'lit/decorators.js';
import {nwcIcon} from '../icons/connectors/nwcIcon';
import {ConnectorElement} from './ConnectorElement.js';
import store from '../../state/store';

export const genericConnectorTitle = 'NWC';

@customElement('bc-nwc-connector')
export class GenericNWCConnector extends ConnectorElement {
  constructor() {
    super('nwc.generic', genericConnectorTitle, '#ffffff', nwcIcon);
  }

  protected async _onClick() {
    store.getState().pushRoute('/nwc');
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bc-nwc-connector': GenericNWCConnector;
  }
}
