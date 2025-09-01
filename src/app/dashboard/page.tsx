
"use client";

import { useState, useEffect } from "react";
import { AppointmentForm, Appointment } from "@/components/dashboard/appointment-form";
import { AppointmentHistory } from "@/components/dashboard/appointment-history";
import { ServiceHours } from "@/components/dashboard/service-hours";
import { AmbulanceInfo } from "@/components/dashboard/ambulance-info";
import { HealthTips } from "@/components/dashboard/health-tips";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function DashboardPage() {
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
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          <div className="lg:col-span-2 xl:col-span-2 space-y-6">
             <Skeleton className="h-[450px] w-full" />
             <Skeleton className="h-[300px] w-full" />
          </div>
           <div className="xl:col-span-1 space-y-6">
             <Skeleton className="h-[200px] w-full" />
             <Skeleton className="h-[200px] w-full" />
             <Skeleton className="h-[300px] w-full" />
           </div>
        </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      <div className="lg:col-span-2 xl:col-span-2 space-y-6">
        <AppointmentForm user={user} onAppointmentBooked={handleBookAppointment} />
        <AppointmentHistory appointments={appointments} />
      </div>
      <div className="xl:col-span-1 space-y-6">
        <ServiceHours />
        <AmbulanceInfo />
        <HealthTips />
      </div>
    </div>
  );
}
