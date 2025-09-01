import { AppointmentForm } from "@/components/dashboard/appointment-form";
import { AppointmentHistory } from "@/components/dashboard/appointment-history";
import { ServiceHours } from "@/components/dashboard/service-hours";
import { AmbulanceInfo } from "@/components/dashboard/ambulance-info";

export default function DashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      <div className="lg:col-span-2 xl:col-span-2 space-y-6">
        <AppointmentForm />
        <AppointmentHistory />
      </div>
      <div className="xl:col-span-1 space-y-6">
        <ServiceHours />
        <AmbulanceInfo />
      </div>
    </div>
  );
}
