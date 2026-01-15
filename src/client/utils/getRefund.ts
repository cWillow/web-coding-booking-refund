import { NoRefundableError } from '../../shared/errors';
import { Carrier, Flexibility, Booking } from '../../shared/interfaces';
import { getTime } from './getTime';

const THREE_MINUTES_IN_MS = 3 * 60 * 1000;
const SEVEN_DAYS_IN_MS = 7 * 24 * 60 * 60 * 1000;
const SIX_HOURS_IN_MS = 6 * 60 * 60 * 1000;

function getDepartureTimeRemaining(booking: Booking): number {
    const now = Date.now();
    return getTime(booking.departureTime) - now;
}

const carrierRefundStrategies = { // return function of booking object func(booking)

    [Carrier.ITALO]: (booking: Booking) => {

        if (getDepartureTimeRemaining(booking) <= THREE_MINUTES_IN_MS) {
            throw new NoRefundableError()
        }

        switch (booking.flexibility) {
            case Flexibility.SEMI_FLEXIBLE:
                return booking.price.amount * 0.6;
            case Flexibility.FLEXIBLE:
                return booking.price.amount * 0.8;
            default:
                throw new NoRefundableError();
        }
    },

    [Carrier.SNCF]: (booking: Booking) => {

        if (getDepartureTimeRemaining(booking) <= THREE_MINUTES_IN_MS) {
            throw new NoRefundableError()
        }

        switch (booking.flexibility) {
            case Flexibility.SEMI_FLEXIBLE:
                return (booking.price.amount * 0.7) - 2;
            case Flexibility.FLEXIBLE:
                return (booking.price.amount * 0.9) - 2;
            default:
                throw new NoRefundableError();
        }
    },

    [Carrier.RENFE]: (booking: Booking) => {
        switch (booking.flexibility) {
            case Flexibility.NON_FLEXIBLE:
                if (getDepartureTimeRemaining(booking) > SEVEN_DAYS_IN_MS) {
                    return booking.price.amount * 0.5;
                }
                else {
                    throw new NoRefundableError();
                }
            default:
                if (getDepartureTimeRemaining(booking) > SIX_HOURS_IN_MS) {
                    return booking.price.amount
                } else {
                    return booking.price.amount * 0.7;
                }
        }
    }
};

export function getRefund(booking: Booking) {
    const strategyToUse = carrierRefundStrategies[booking.carrier]
    return strategyToUse(booking);
}
