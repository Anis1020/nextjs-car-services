import React from "react";
import ServiceCard from "./ServiceCard";
import dbConnect, { collectionNameObj } from "../lib/dbConnect";

export default async function ServicesSection() {
  //   const res = await fetch("./services.json");
  //   const data = await res.json();
  const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
  const data = await serviceCollection.find({}).toArray();

  return (
    <div className="grid grid-cols-1  md:grid-cols-3 gap-4">
      {data.map((item) => (
        <ServiceCard key={item._id} item={item} />
      ))}
    </div>
  );
}
