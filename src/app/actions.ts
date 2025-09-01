
"use server";

import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp, Timestamp } from "firebase/firestore";

// A basic schema-like check without Zod
function validateAppointmentData(data: any) {
  return (
    data &&
    typeof data.doctorType === "string" &&
    typeof data.doctorId === "string" &&
    typeof data.appointmentDate === "string" && // Date is a string now
    typeof data.appointmentTime === "string" &&
    typeof data.userId === "string"
  );
}

export async function bookAppointment(data: any) {
  if (!validateAppointmentData(data)) {
    return { success: false, message: "Invalid data provided." };
  }

  try {
    // Convert the date string back to a Date object, then to a Firestore Timestamp
    const appointmentTimestamp = Timestamp.fromDate(new Date(data.appointmentDate));

    await addDoc(collection(db, "users", data.userId, "appointments"), {
      doctorType: data.doctorType,
      doctorId: data.doctorId,
      appointmentDate: appointmentTimestamp,
      appointmentTime: data.appointmentTime,
      status: "Upcoming",
      createdAt: serverTimestamp(),
    });
    return { success: true, message: "Appointment confirmed!" };
  } catch (error) {
    let message = "An unknown error occurred.";
    if (error instanceof Error) {
      message = error.message;
    }
    return { success: false, message: message };
  }
}
