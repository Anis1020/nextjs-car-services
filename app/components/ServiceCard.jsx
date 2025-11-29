import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaArrowRight } from "react-icons/fa";

export default function ServiceCard({ item }) {
  return (
    <>
      <div className=" flex flex-col justify-between bg-base-100  shadow-xl">
        <figure className="h-70">
          <Image
            src={item.img}
            className="w-full h-full object-cover"
            width={214}
            height={80}
            alt="Shoes"
          />
        </figure>
        <div className=" flex  items-center justify-between p-2">
          <div>
            <h2 className="card-title">{item.title}</h2>
            <h2 className="card-title">price: {item.price}</h2>
          </div>
          <div className="card-actions justify-end ">
            <Link
              href={`/services/${item._id}`}
              className="p-2 rounded-full bg-amber-300"
            >
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
