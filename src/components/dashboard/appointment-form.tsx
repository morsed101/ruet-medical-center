
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import type { User } from "firebase/auth";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { CalendarIcon, Stethoscope, Loader2 } from "lucide-react";

export type Appointment = {
  id: string;
  doctor: string;
  date: string;
  time: string;
  status: "Upcoming" | "Completed" | "Cancelled";
};

const appointmentSchema = z.object({
  doctorType: z.string().min(1, "Please select a doctor type."),
  doctorId: z.string().min(1, "Please select a doctor."),
  appointmentDate: z.date({
    required_error: "A date for the appointment is required.",
  }),
  appointmentTime: z.string().min(1, "Please select a time."),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const doctors = {
  mbbs: [
    { id: "dr_sharma", name: "Dr. Sharma (General Medicine)" },
    { id: "dr_gupta", name: "Dr. Gupta (General Medicine)" },
  ],
  specialist: [
    { id: "dr_acharya_eye", name: "Dr. Acharya (Ophthalmologist)" },
    { id: "dr_verma_dental", name: "Dr. Verma (Dentist)" },
    { id: "dr_singh_mental", name: "Dr. Singh (Psychiatrist)" },
    { id: "dr_joshi_medicine", name: "Dr. Joshi (Internal Medicine)" },
  ],
};

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

interface AppointmentFormProps {
    user: User | null;
    onAppointmentBooked: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
}

export function AppointmentForm({ user, onAppointmentBooked }: AppointmentFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      doctorType: "",
      doctorId: "",
      appointmentTime: "",
    },
  });

  const doctorType = form.watch("doctorType");

  async function onSubmit(data: AppointmentFormValues) {
    if (!user) {
        toast({
            variant: "destructive",
            title: "Not Authenticated",
            description: "You must be logged in to book an appointment.",
        });
        return;
    }

    setIsLoading(true);
    
    // Simulate a network request
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const doctor = doctors[data.doctorType as keyof typeof doctors].find(d => d.name === data.doctorId);
    const doctorName = doctor ? doctor.name : data.doctorId;
    
    const newAppointment = {
        doctor: doctorName,
        date: format(data.appointmentDate, "yyyy-MM-dd"),
        time: data.appointmentTime,
    };
    
    onAppointmentBooked(newAppointment);

    setIsLoading(false);
    toast({
        title: "Appointment Booked!",
        description: `Your appointment with ${doctorName} on ${format(data.appointmentDate, "PPP")} at ${data.appointmentTime} is confirmed.`,
    });
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Book a Consultation</CardTitle>
        <CardDescription>Schedule an appointment with our available doctors.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="doctorType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Doctor Type</FormLabel>
                  <Select onValueChange={(value) => {
                      field.onChange(value);
                      form.setValue('doctorId', '');
                  }} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="mbbs">General Doctor</SelectItem>
                      <SelectItem value="specialist">Specialist</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="doctorId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Doctor</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value} disabled={!doctorType}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a doctor" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {doctorType &&
                        (doctors[doctorType as keyof typeof doctors] || []).map((doc) => (
                          <SelectItem key={doc.id} value={doc.name}>
                            {doc.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="appointmentDate"
              render={({ field }) => (
                <FormItem className="flex flex-col pt-2">
                  <FormLabel>Appointment Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="appointmentTime"
              render={({ field }) => (
                <FormItem className="pt-2">
                  <FormLabel>Appointment Time</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a time slot" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Stethoscope className="mr-2 h-4 w-4" />}
              Book Appointment
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
