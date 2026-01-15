import './BookingList.css';
import { BookingCard } from './BookingCard/BookingCard';
import { useEffect, useState } from 'react';
import { Booking } from '../../shared/interfaces';


export function BookingList() {

  const [loading, setLoading] = useState<boolean>(true);
  const [bookingList, setBookings] = useState<Booking[] | false>(false);

  useEffect(() => {
    let ignore = false;


    // TODO: use tanstack or similar to fetch and cache bookings
    fetch('/bookings')
      .then((res) => res.json())
      .then((data) => {
        if (!ignore) {
          setBookings(data)
          setLoading(false)
        }
      })

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }


  if (!bookingList) {
    return <div>No bookings available</div>;
  }

  return (
    <section className="booking-list">
      {Boolean(bookingList.length) &&
        bookingList.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
    </section>
  );
}
