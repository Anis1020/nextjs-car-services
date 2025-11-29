import CheckoutForm from "@/app/components/forms/CheckoutForm";
import React from "react";

const CheckoutPage = async ({ params }) => {
  const { id } = await params;
  // const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
  // const data = await serviceCollection.findOne({ _id: new ObjectId(id) });
  const res = await fetch(`http://localhost:3000/api/service/${id}`);
  const data = await res.json();

  return (
    <div>
      <CheckoutForm service={data} />
    </div>
  );
};

export default CheckoutPage;
