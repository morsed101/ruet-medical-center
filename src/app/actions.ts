"use server";

import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

// A basic schema-like check without Zod
function validateAppointmentData(data: any) {
  return (
    data &&
    typeof data.doctorType === "string" &&
    typeof data.doctorId === "string" &&
    data.appointmentDate instanceof Date &&
    typeof data.appointmentTime === "string" &&
    typeof data.userId === "string"
  );
}

export async function bookAppointment(data: any) {
  if (!validateAppointmentData(data)) {
    return { success: false, message: "Invalid data provided." };
  }

  try {
    await addDoc(collection(db, "users", data.userId, "appointments"), {
      doctorType: data.doctorType,
      doctorId: data.doctorId,
      appointmentDate: data.appointmentDate,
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
