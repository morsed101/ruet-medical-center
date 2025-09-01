"use server";

import { validateAppointment } from "@/ai/flows/appointment-booking-validator";
import { z } from "zod";
import { format } from "date-fns";

const appointmentSchema = z.object({
  doctorType: z.string(),
  doctorId: z.string(),
  appointmentDate: z.date(),
  appointmentTime: z.string(),
});

const serviceHours = "Monday-Friday: 9:00 AM - 6:00 PM, Saturday: 9:00 AM - 1:00 PM, Sunday: Closed. Lunch Break: 1:00 PM - 2:00 PM daily.";
const doctorAvailability = "Dr. Sharma (MBBS) is available Mon-Fri 9 AM - 1 PM. Dr. Gupta (MBBS) is available Mon-Fri 2 PM - 6 PM. Dr. Patel (Cardiologist) is available Tue, Thu 10 AM - 12 PM. Dr. Singh (Dermatologist) is not available this week.";

export async function bookAppointment(data: unknown) {
  const validationResult = appointmentSchema.safeParse(data);
  if (!validationResult.success) {
    return { success: false, message: "Invalid data provided." };
  }

  const { doctorId, appointmentDate, appointmentTime, doctorType } = validationResult.data;

  // Convert 12-hour AM/PM time to 24-hour for formatting
  const [time, modifier] = appointmentTime.split(' ');
  let [hours, minutes] = time.split(':');
  if (modifier === 'PM' && hours !== '12') {
    hours = (parseInt(hours, 10) + 12).toString();
  }
  if (modifier === 'AM' && hours === '12') {
    hours = '00';
  }
  const formattedTime = `${hours.padStart(2, '0')}:${minutes}`;

  const aiInput = {
    doctorId: doctorId,
    specialistId: doctorType === "specialist" ? doctorId : undefined,
    appointmentTime: `${format(appointmentDate, "yyyy-MM-dd")} ${formattedTime}`,
    serviceHours,
    doctorAvailability,
  };

  try {
    const aiResponse = await validateAppointment(aiInput);

    if (aiResponse.isValid) {
      // In a real app, you would save the appointment to a database here.
      return { success: true, message: "Appointment confirmed!" };
    } else {
      return { success: false, message: aiResponse.reason };
    }
  } catch (error) {
    console.error("AI validation error:", error);
    return { success: false, message: "An unexpected error occurred while validating the appointment. Please try again later." };
  }
}
