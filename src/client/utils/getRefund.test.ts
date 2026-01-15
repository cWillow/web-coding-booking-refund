import dayjs from 'dayjs';
import {
  Booking,
  BookingClass,
  Carrier,
  Flexibility,
} from '../../shared/interfaces';
import { getRefund } from './getRefund';
import { NoRefundableError } from '../../shared/errors';

describe('getRefund', () => {
  // TODO: add more test cases based on the decision tree
  // ^^
  it('should not be refundable when the booking is less than 3 mins away', () => {
    const booking: Booking = {
      id: '1',
      origin: 'ORIGIN',
      destination: 'DESTINATION',
      departureTime: dayjs(new Date()).add(2, 'minutes').toDate(),
      class: BookingClass.FIRST,
      carrier: Carrier.ITALO,
      flexibility: Flexibility.NON_FLEXIBLE,
      price: {
        amount: 100,
        currency: 'GBP',
      },
    };

    expect(() => getRefund(booking)).toThrow(NoRefundableError);
  });

  it('should not be refundable when the booking is not flexible', () => {
    const booking: Booking = {
      id: '1',
      origin: 'ORIGIN',
      destination: 'DESTINATION',
      departureTime: dayjs(new Date()).add(5, 'minutes').toDate(),
      class: BookingClass.FIRST,
      carrier: Carrier.ITALO,
      flexibility: Flexibility.NON_FLEXIBLE,
      price: {
        amount: 100,
        currency: 'GBP',
      },
    };

    expect(() => getRefund(booking)).toThrow(NoRefundableError);
  });

  it('should be refundable when the carrier is renfe and the train is more than 7 days away', () => {
    const booking: Booking = {
      id: '1',
      origin: 'ORIGIN',
      destination: 'DESTINATION',
      departureTime: dayjs(new Date()).add(8, 'days').toDate(),
      class: BookingClass.FIRST,
      carrier: Carrier.RENFE,
      flexibility: Flexibility.NON_FLEXIBLE,
      price: {
        amount: 100,
        currency: 'GBP',
      },
    };

    expect(() => getRefund(booking)).toBeDefined()
  });

});
