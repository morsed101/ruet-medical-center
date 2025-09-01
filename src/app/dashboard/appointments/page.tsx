
"use client";

import { useState, useEffect } from "react";
import { AppointmentForm, Appointment } from "@/components/dashboard/appointment-form";
import { AppointmentHistory } from "@/components/dashboard/appointment-history";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push("/");
      }
      setLoading(false); 
    });
    return () => unsubscribe();
  }, [router]);

  const handleBookAppointment = (newAppointment: Omit<Appointment, 'id' | 'status'>) => {
    const appointmentWithStatus: Appointment = {
        ...newAppointment,
        id: new Date().toISOString(), // Generate a unique ID
        status: "Upcoming"
    };
    setAppointments(prev => [appointmentWithStatus, ...prev]);
  };

  if (loading) {
    return (
        <div className="space-y-6">
            <Skeleton className="h-[450px] w-full" />
            <Skeleton className="h-[300px] w-full" />
        </div>
    );
  }

  return (
    <div className="space-y-6">
      <AppointmentForm user={user} onAppointmentBooked={handleBookAppointment} />
      <AppointmentHistory appointments={appointments} />
    </div>
  );
}
