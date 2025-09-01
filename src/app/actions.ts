"use server";

import { format } from "date-fns";

// A basic schema-like check without Zod
function validateAppointmentData(data: any) {
  return (
    data &&
    typeof data.doctorType === "string" &&
    typeof data.doctorId === "string" &&
    data.appointmentDate instanceof Date &&
    typeof data.appointmentTime === "string"
  );
}

export async function bookAppointment(data: unknown) {
  if (!validateAppointmentData(data)) {
    return { success: false, message: "Invalid data provided." };
  }

  // With AI removed, we'll just confirm the appointment.
  // In a real app, you'd perform non-AI validation against a database here.
  return { success: true, message: "Appointment confirmed!" };
}
