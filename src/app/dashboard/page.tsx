
"use client";

import { useState, useEffect } from "react";
import { AppointmentForm, Appointment } from "@/components/dashboard/appointment-form";
import { AppointmentHistory } from "@/components/dashboard/appointment-history";
import { ServiceHours } from "@/components/dashboard/service-hours";
import { AmbulanceInfo } from "@/components/dashboard/ambulance-info";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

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
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (user) {
      const q = query(collection(db, "users", user.uid, "appointments"), orderBy("createdAt", "desc"));
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const newAppointments: Appointment[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          // Ensure appointmentDate exists and is a Firestore Timestamp
          if (data.appointmentDate && typeof data.appointmentDate.toDate === 'function') {
            newAppointments.push({
              id: doc.id,
              doctor: data.doctorId,
              date: format(data.appointmentDate.toDate(), "yyyy-MM-dd"),
              time: data.appointmentTime,
              status: data.status,
            });
          }
        });
        setAppointments(newAppointments);
        setLoading(false);
      }, (error) => {
        console.error("Error fetching appointments: ", error);
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
        setLoading(false);
    }
  }, [user]);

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
           </div>
        </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      <div className="lg:col-span-2 xl:col-span-2 space-y-6">
        <AppointmentForm user={user} />
        <AppointmentHistory appointments={appointments} />
      </div>
      <div className="xl:col-span-1 space-y-6">
        <ServiceHours />
        <AmbulanceInfo />
      </div>
    </div>
  );
}
