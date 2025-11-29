"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const myBooking = async () => {
      const res = await fetch(`http://localhost:3000/api/service`);
      const bookings = await res.json();
      console.log(bookings.data);
      setBookings(bookings.data);
    };
    myBooking();
  }, []);

  const handleDelete = async (id) => {
    // Implement delete functionality here
    const res = await fetch(`http://localhost:3000/api/service/${id}`, {
      method: "DELETE",
    });
    const deletedData = await res.json();
    if (deletedData) {
      setBookings((prevBookings) =>
        prevBookings.filter((booking) => booking._id !== id)
      );
    }
  };

  return (
    <div className="p-6">
      {bookings?.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-sm text-gray-500">No bookings found.</p>
        </div>
      ) : (
        <div className="bg-base-100 shadow rounded-lg">
          <div>
            <h2>Total Product {bookings?.length}</h2>
            <Link href={"/payment"}>Pay Now</Link>
          </div>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-neutral text-neutral-content">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-right">Price</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {bookings?.map((item, idx) => {
                const { _id, customerName, image, date, price } = item;
                return (
                  <motion.tr
                    key={_id ?? idx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    whileHover={{ scale: 1.01 }}
                    className="hover:bg-base-200"
                  >
                    <td className="px-4 py-3 align-middle">
                      {customerName ?? "—"}
                    </td>

                    <td className="px-4 py-3 align-middle">
                      {image ? (
                        <Image
                          src={image}
                          width={36}
                          height={24}
                          alt={customerName ?? "service image"}
                          className="w-24 h-16 object-cover rounded"
                        />
                      ) : (
                        <span className="text-sm text-gray-400">No image</span>
                      )}
                    </td>

                    <td className="px-4 py-3 align-middle">{date ?? "—"}</td>
                    <td className="px-4 py-3 align-middle">
                      {item?.phone ?? "—"}
                    </td>

                    <td className="px-4 py-3 align-middle text-right">
                      {price != null ? (
                        <span className="font-medium">${price}</span>
                      ) : (
                        "—"
                      )}
                    </td>

                    <td className="px-4 py-3 align-middle">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost btn-circle tooltip tooltip-top"
                          data-tip="Edit"
                          aria-label="Edit"
                          onClick={() => {
                            /* handle edit */
                          }}
                        >
                          <Link href={`/my-bookings/${item._id}`}>
                            <FiEdit size={24} className="text-primary" />
                          </Link>
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-ghost btn-circle tooltip tooltip-top"
                          data-tip="Delete"
                          aria-label="Delete"
                          onClick={() => handleDelete(_id)}
                        >
                          <FiTrash2 size={24} className="text-error" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
