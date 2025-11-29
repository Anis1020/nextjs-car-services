import { authOptions } from "@/app/lib/authOptions";
import dbConnect, { collectionNameObj } from "@/app/lib/dbConnect";

import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export const GET = async (req) => {
  const session = await getServerSession(authOptions);
  if (session) {
    const email = session?.user?.email;
    const serviceBookingsCollection = dbConnect(
      collectionNameObj.serviceBookingsCollection
    );
    const bookings = await serviceBookingsCollection.find({ email }).toArray();
    return NextResponse.json({ data: bookings });
  }

  return NextResponse.json({});
};

export const POST = async (req) => {
  const body = await req.json();

  const serviceBookingsCollection = dbConnect(
    collectionNameObj.serviceBookingsCollection
  );
  const result = await serviceBookingsCollection.insertOne(body);

  return NextResponse.json(result);
};

//delete api to delete booking by id
// export const DELETE = async (req) => {
//   const { searchParams } = new URL(req.url);
//   const id = searchParams.get("id");
//   console.log(id);
//   const serviceBookingsCollection = dbConnect(
//     collectionNameObj.serviceBookingsCollection
//   );

//   const result = await serviceBookingsCollection.deleteOne({
//     _id: new ObjectId(id),
//   });

//   return NextResponse.json(result);
// };
