import React from 'react';
import '@getalby/bitcoin-connect';
import {PaymentMethods} from '@getalby/bitcoin-connect';
import {ComponentProps} from '../types/ComponentProps.js';
import {useCoreEvents} from '../hooks/useCoreEvents.js';
import {SendPaymentResponse} from '@webbtc/webln-types';
import {useOnPaid} from '../hooks/useOnPaid.js';

type PayButtonProps = ComponentProps & {
  /**
   * Bolt 11 invoice to pay
   */
  invoice?: string;
  /**
   * Supported payment methods in payment flow
   */
  paymentMethods?: PaymentMethods;
  /**
   * @param response response of the WebLN send payment call
   */
  onPaid?: (response: SendPaymentResponse) => void;
  /**
   * Mark that an external payment was made
   */
  payment?: SendPaymentResponse;

  /**
   * Listen to when the pay button is clicked.
   * This is a good time to fetch an invoice to pay.
   */
  onClick?: () => void;
};

export const PayButton: React.FC<PayButtonProps> = (props) => {
  useCoreEvents(props);

  const {onPaid, payment} = props;
  useOnPaid(onPaid, payment);

  return (
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    <bc-pay-button
      invoice={props.invoice}
      {...(props.paymentMethods
        ? {'payment-methods': props.paymentMethods}
        : {})}
      preimage={payment?.preimage}
      onClick={props.onClick}
    />
  );
};
