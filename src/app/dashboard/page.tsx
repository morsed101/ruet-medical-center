
"use client";

import { useState } from "react";
import { AppointmentForm, Appointment } from "@/components/dashboard/appointment-form";
import { AppointmentHistory } from "@/components/dashboard/appointment-history";
import { ServiceHours } from "@/components/dashboard/service-hours";
import { AmbulanceInfo } from "@/components/dashboard/ambulance-info";

const initialAppointments: Appointment[] = [
  {
    doctor: "Dr. Patel (Cardiologist)",
    date: "2024-07-22",
    time: "11:00 AM",
    status: "Completed",
  },
  {
    doctor: "Dr. Gupta (MBBS)",
    date: "2024-06-30",
    time: "03:00 PM",
    status: "Completed",
  },
  {
    doctor: "Dr. Sharma (MBBS)",
    date: "2024-05-10",
    time: "09:00 AM",
    status: "Cancelled",
  },
];


export default function DashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      doctor: "Dr. Sharma (MBBS)",
      date: "2024-08-15",
      time: "10:00 AM",
      status: "Upcoming",
    },
    ...initialAppointments
  ]);

  const handleAppointmentBooked = (newAppointment: Omit<Appointment, 'status'>) => {
    const appointmentWithStatus: Appointment = { ...newAppointment, status: 'Upcoming' };
    setAppointments(prev => [appointmentWithStatus, ...prev]);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      <div className="lg:col-span-2 xl:col-span-2 space-y-6">
        <AppointmentForm onAppointmentBooked={handleAppointmentBooked} />
        <AppointmentHistory appointments={appointments} />
      </div>
      <div className="xl:col-span-1 space-y-6">
        <ServiceHours />
        <AmbulanceInfo />
      </div>
    </div>
  );
}
