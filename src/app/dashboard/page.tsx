
"use client";

import { useState, useEffect } from "react";
import { ServiceHours } from "@/components/dashboard/service-hours";
import { AmbulanceInfo } from "@/components/dashboard/ambulance-info";
import { HealthTips } from "@/components/dashboard/health-tips";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Stethoscope, CalendarPlus } from "lucide-react";

export default function DashboardPage() {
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

  if (loading) {
    return (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
             <Skeleton className="h-[250px] w-full" />
             <Skeleton className="h-[300px] w-full" />
          </div>
           <div className="lg:col-span-1 space-y-6">
             <Skeleton className="h-[200px] w-full" />
             <Skeleton className="h-[200px] w-full" />
             <Skeleton className="h-[300px] w-full" />
           </div>
        </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
         <Card className="bg-primary/10 border-primary/20">
            <CardHeader>
                <div className="flex items-center gap-4">
                     <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Stethoscope className="h-6 w-6" />
                    </div>
                    <div>
                        <CardTitle className="text-2xl">Welcome, {user?.displayName?.split(' ')[0] || 'Student'}!</CardTitle>
                        <CardDescription>Your central hub for health and wellness at RUET.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-muted-foreground">
                    Need to see a doctor? Schedule a new appointment now. You can also view your upcoming and past appointments.
                </p>
                <Button asChild>
                    <Link href="/dashboard/appointments">
                        <CalendarPlus className="mr-2"/>
                        Book or View Appointments
                    </Link>
                </Button>
            </CardContent>
        </Card>
        <HealthTips />
      </div>
      <div className="lg:col-span-1 space-y-6">
        <ServiceHours />
        <AmbulanceInfo />
      </div>
    </div>
  );
}
