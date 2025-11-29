import BookingUpdateForm from "@/app/components/forms/BookingUpdateForm";
import { headers } from "next/headers";
import React from "react";

const BookingUpdatePage = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(`http://localhost:3000/api/my-bookings/${id}`, {
    headers: new Headers(await headers()),
  });
  const bookingData = await res.json();

  return (
    <div>
      <BookingUpdateForm service={bookingData} />
    </div>
  );
};

export default BookingUpdatePage;
