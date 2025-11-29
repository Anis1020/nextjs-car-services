import { authOptions } from "@/app/lib/authOptions";
import dbConnect, { collectionNameObj } from "@/app/lib/dbConnect";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

const carServiceBookings = dbConnect(
  collectionNameObj.serviceBookingsCollection
);
export const GET = async (req, { params }) => {
  const { id } = await params;
  const query = { _id: new ObjectId(id) };
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;
  const singleBooking = await carServiceBookings.findOne(query);
  const isOwnerOk = singleBooking?.email === email;
  if (!isOwnerOk) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // return NextResponse.json(singleBooking);
  return NextResponse.json(singleBooking);
};

export const PATCH = async (req, { params }) => {
  const { id } = await params;
  const updatedData = await req.json();

  const query = { _id: new ObjectId(id) };
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;
  const currentBooking = await carServiceBookings.findOne(query);
  const isOwnerOk = currentBooking?.email === email;
  if (!isOwnerOk) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const updateDoc = {
    $set: updatedData,
  };

  const result = await carServiceBookings.updateOne(query, updateDoc);
  revalidatePath("/my-bookings");
  return NextResponse.json(result);
};
