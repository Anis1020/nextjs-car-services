import Image from "next/image";
import Link from "next/link";
import React from "react";

export default async function ServiceDetailPage({ params }) {
  const { id } = await params;
  // const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
  // const data = await serviceCollection.findOne({ _id: new ObjectId(id) });
  const res = await fetch(`http://localhost:3000/api/service/${id}`);
  const data = await res.json();

  return (
    <div>
      <section>
        <figure className="relative">
          <Image
            className="w-full p-2"
            src={"/assets/images/checkout/checkout.png"}
            alt="checkout-img"
            width={1137}
            height={300}
          />
          <div className="absolute overlay-bg w-full h-full top-0 transparent-layer ">
            <div className="flex  items-center w-full h-full p-4">
              <h2 className="text-3xl text-white font-bold ">
                Services Details
              </h2>
            </div>
          </div>
        </figure>
      </section>
      <p>Service Details page ID: {JSON.stringify(id)}</p>

      <section className="flex justify-between gap-3 p-3">
        <div className="flex-5   ">
          <Image
            src={data.img}
            alt={data.title}
            className="w-full h-[350px] object-cover"
            width={250}
            height={130}
          />
          <h2>{data.title}</h2>
          <p>{data.description}</p>
        </div>
        <div className="space-y-3 flex-1 text-center">
          <Link
            href={`/checkout/${data._id}`}
            className="block  bg-orange-500 p-2"
          >
            Checkout
          </Link>
          <p>Price: {data.price}</p>
        </div>
      </section>
    </div>
  );
}
