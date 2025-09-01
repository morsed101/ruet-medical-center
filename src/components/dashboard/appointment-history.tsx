
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Appointment } from "./appointment-form";

interface AppointmentHistoryProps {
  appointments: Appointment[];
}

export function AppointmentHistory({ appointments }: AppointmentHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointment History</CardTitle>
        <CardDescription>View your past and upcoming appointments.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="hidden md:table-cell">Time</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center h-24">
                    No appointments found.
                  </TableCell>
                </TableRow>
              ) : (
                appointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell className="font-medium">
                      <div className="font-medium">{appointment.doctor}</div>
                      <div className="text-sm text-muted-foreground md:hidden">
                        {appointment.date} at {appointment.time}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{appointment.date}</TableCell>
                    <TableCell className="hidden md:table-cell">{appointment.time}</TableCell>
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
                ))
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
