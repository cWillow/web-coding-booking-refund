import { NoRefundableError } from '../../shared/errors';
import { Carrier, Flexibility, Booking } from '../../shared/interfaces';
import { getTime } from './getTime';

export function getRefund(booking: Booking) {
    const now = Date.now();

    // TODO move this into a reducer?
    if ((getTime(booking.departureTime) - now) > 0 && (getTime(booking.departureTime) - now) <= 180000) {
        throw new NoRefundableError();
    } else if (booking.flexibility === Flexibility.NON_FLEXIBLE) {

        if (booking.carrier === Carrier.RENFE && (getTime(booking.departureTime) - now) > 604800000) {
            return booking.price.amount * 0.5;
        }
        else {
            throw new NoRefundableError();
        }
    } else {
        if (booking.carrier === Carrier.RENFE) {
            if ((getTime(booking.departureTime) - now) > 25200000) {
                return booking.price.amount;
            }
            else {
                return booking.price.amount * 0.7;
            }
        }

        if (booking.flexibility === Flexibility.SEMI_FLEXIBLE) {
            if (booking.carrier === Carrier.ITALO) {
                return booking.price.amount * 0.6;
            } else {
                return (booking.price.amount * 0.7) - 2;
            }
        } else if (booking.flexibility === Flexibility.FLEXIBLE) {
            if (booking.carrier === Carrier.ITALO) {
                return booking.price.amount * 0.8;
            } else {
                return (booking.price.amount * 0.9) - 2;
            }
        }
    }
}
