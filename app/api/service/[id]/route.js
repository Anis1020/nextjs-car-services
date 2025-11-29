import { authOptions } from "@/app/lib/authOptions";
import dbConnect, { collectionNameObj } from "@/app/lib/dbConnect";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export const GET = async (req, { params }) => {
  const { id } = await params;
  const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
  const data = await serviceCollection.findOne({ _id: new ObjectId(id) });
  return NextResponse.json(data);
};

export const DELETE = async (req, { params }) => {
  const { id } = await params;
  const query = { _id: new ObjectId(id) };
  const serviceBookingsCollection = dbConnect(
    collectionNameObj.serviceBookingsCollection
  );
  //validation
  const sessions = await getServerSession(authOptions);
  const currentBooking = await serviceBookingsCollection.findOne(query);
  const isOwnerOk = sessions?.user?.email === currentBooking?.email;
  if (!isOwnerOk) {
    return NextResponse.json(
      { message: "You are not authorized to delete this booking" },
      { status: 403 }
    );
  }

  const result = await serviceBookingsCollection.deleteOne(query);
  return NextResponse.json(result);
};
