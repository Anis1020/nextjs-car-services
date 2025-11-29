"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendar,
  FaMoneyBill,
  FaHome,
} from "react-icons/fa";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const BookingUpdateForm = ({ service }) => {
  const { data: session } = useSession();
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm();

  console.log(service);
  const onSubmit = async (data) => {
    // Simulating API submission
    const bookingInfo = {
      // customerName: data.name,
      // email: data.email,
      // //user input
      date: data.date,
      phone: data.phone,
      address: data.address,
      //service info
      // title: service.title,
      // image: service.img,
      // price: service.price,
      // serviceId: service._id,
    };

    const res = await fetch(
      `http://localhost:3000/api/my-bookings/${service._id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingInfo),
      }
    );
    const postedData = await res.json();
    console.log(postedData);

    Swal.fire({
      icon: "success",
      title: "Success!",
      text: "Checkout form submitted successfully!",
      confirmButtonColor: "#2563eb",
    });
    router.push("/my-bookings");
    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto bg-white shadow-lg p-10 rounded-2xl border border-gray-100"
    >
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-600">
        Booked Service- {service?.title}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT COLUMN */}
          <div className="space-y-5">
            {/* Name */}
            <div>
              <label className="font-semibold flex items-center gap-2 mb-1">
                <FaUser /> Name
              </label>
              <input
                defaultValue={session?.user?.name}
                // readOnly
                {...register("name", { required: true })}
                type="text"
                placeholder="Enter your full name"
                className="input input-bordered w-full"
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-semibold flex items-center gap-2 mb-1">
                <FaEnvelope /> Email
              </label>
              <input
                defaultValue={session?.user?.email}
                // readOnly
                {...register("email", { required: true })}
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="font-semibold flex items-center gap-2 mb-1">
                <FaPhone /> Phone
              </label>
              <input
                defaultValue={service?.phone}
                {...register("phone", { required: true })}
                type="text"
                placeholder="Enter phone number"
                className="input input-bordered w-full"
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-5">
            {/* Due Amount */}
            <div>
              <label className="font-semibold flex items-center gap-2 mb-1">
                <FaMoneyBill /> Due Amount
              </label>
              <input
                defaultValue={service?.price}
                readOnly
                {...register("dueAmount", { required: true })}
                type="number"
                placeholder="Enter amount"
                className="input input-bordered w-full"
              />
            </div>
            {/* Service Date */}
            <div>
              <label className="font-semibold flex items-center gap-2 mb-1">
                <FaCalendar /> Service Date
              </label>
              <input
                defaultValue={service.date}
                {...register("date", { required: true })}
                type="date"
                className="input input-bordered w-full"
              />
            </div>

            {/* Present Address */}
            <div>
              <label className="font-semibold flex items-center gap-2 mb-1">
                <FaHome /> Present Address
              </label>
              <input
                defaultValue={service.address}
                {...register("address", { required: true })}
                type="text"
                placeholder="Enter Present Address"
                className="input input-bordered w-full"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="btn btn-primary w-full mt-8 text-lg"
        >
          Update Booking
        </motion.button>
      </form>
    </motion.div>
  );
};

export default BookingUpdateForm;
