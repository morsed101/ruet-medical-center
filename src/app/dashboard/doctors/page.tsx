import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";


const doctors = [
    {
        name: "Dr. Sharma",
        specialization: "General Medicine (MBBS)",
        image: "https://picsum.photos/100/100",
        imageHint: "doctor portrait",
        email: "sharma@ruetmedical.com",
        phone: "123-456-7890"
    },
    {
        name: "Dr. Gupta",
        specialization: "General Medicine (MBBS)",
        image: "https://picsum.photos/100/101",
        imageHint: "doctor portrait",
        email: "gupta@ruetmedical.com",
        phone: "123-456-7891"
    },
    {
        name: "Dr. Acharya",
        specialization: "Ophthalmologist (Eye Specialist)",
        image: "https://picsum.photos/100/102",
        imageHint: "doctor portrait",
        email: "acharya@ruetmedical.com",
        phone: "123-456-7892"
    },
    {
        name: "Dr. Verma",
        specialization: "Dentist",
        image: "https://picsum.photos/100/103",
        imageHint: "doctor portrait",
        email: "verma@ruetmedical.com",
        phone: "123-456-7893"
    },
    {
        name: "Dr. Singh",
        specialization: "Psychiatrist (Mental Health)",
        image: "https://picsum.photos/100/104",
        imageHint: "doctor portrait",
        email: "singh@ruetmedical.com",
        phone: "123-456-7894"
    },
    {
        name: "Dr. Joshi",
        specialization: "Internal Medicine",
        image: "https://picsum.photos/100/105",
        imageHint: "doctor portrait",
        email: "joshi@ruetmedical.com",
        phone: "123-456-7895"
    }
]

export default function DoctorsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Our Doctors</h1>
                <p className="text-muted-foreground mt-1">
                    Meet our team of dedicated healthcare professionals.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {doctors.map((doctor) => (
                    <Card key={doctor.name}>
                        <CardHeader className="flex flex-col items-center text-center p-6">
                            <Avatar className="h-24 w-24 mb-4">
                                <AvatarImage src={doctor.image} alt={doctor.name} data-ai-hint={doctor.imageHint} />
                                <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <CardTitle>{doctor.name}</CardTitle>
                            <CardDescription>{doctor.specialization}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-3 px-6 pb-6">
                             <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Mail className="h-4 w-4" />
                                <span>{doctor.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Phone className="h-4 w-4" />
                                <span>{doctor.phone}</span>
                            </div>
                            <Button asChild className="mt-4 w-full">
                                <Link href="/dashboard">Book Appointment</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
