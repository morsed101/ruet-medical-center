import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const appointments = [
  {
    doctor: "Dr. Sharma (MBBS)",
    date: "2024-08-15",
    time: "10:00 AM",
    status: "Upcoming",
  },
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

export function AppointmentHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointment History</CardTitle>
        <CardDescription>View your past and upcoming appointments.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Doctor</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((appointment, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{appointment.doctor}</TableCell>
                <TableCell>{appointment.date}</TableCell>
                <TableCell>{appointment.time}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={
                    appointment.status === "Upcoming" ? "default" :
                    appointment.status === "Completed" ? "secondary" :
                    "destructive"
                  }>
                    {appointment.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
