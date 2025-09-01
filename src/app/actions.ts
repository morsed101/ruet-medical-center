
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
    return { success: false, message: "Invalid data provided. Please fill out all fields." };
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
        // Check for permission errors specifically
        if (error.message.includes('permission-denied') || error.message.includes('insufficient permissions')) {
            message = "Booking failed due to a permission error. Please ensure your Firestore security rules are set up correctly.";
        } else {
            message = error.message;
        }
    }
    return { success: false, message: message };
  }
}
