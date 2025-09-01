import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const tests = [
  {
    name: "Complete Blood Count (CBC)",
    description: "A comprehensive blood test that measures different components of your blood.",
    image: "https://picsum.photos/600/400",
    imageHint: "blood test"
  },
  {
    name: "Urine Analysis",
    description: "A test of your urine to detect and manage a wide range of disorders.",
    image: "https://picsum.photos/600/401",
    imageHint: "urine test"
  },
  {
    name: "Digital X-Ray",
    description: "Imaging test to view the inside of the body without having to make an incision.",
    image: "https://picsum.photos/600/402",
    imageHint: "x-ray"
  },
  {
    name: "ECG (Electrocardiogram)",
    description: "Records the electrical signal from the heart to check for different heart conditions.",
    image: "https://picsum.photos/600/403",
    imageHint: "ecg machine"
  },
  {
    name: "Blood Sugar Test",
    description: "Measures the amount of glucose in your blood, primarily for diabetes screening.",
    image: "https://picsum.photos/600/404",
    imageHint: "diabetes test"
  },
  {
    name: "Ultrasonography (USG)",
    description: "Uses sound waves to produce pictures of the inside of the body.",
    image: "https://picsum.photos/600/405",
    imageHint: "ultrasound"
  }
];

export default function FacilitiesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Our Facilities</h1>
        <p className="text-muted-foreground mt-1">
          A list of modern diagnostic tests available at our medical center.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {tests.map((test) => (
          <Card key={test.name} className="overflow-hidden">
             <Image
              src={test.image}
              alt={test.name}
              width={600}
              height={400}
              className="w-full object-cover aspect-[3/2]"
              data-ai-hint={test.imageHint}
            />
            <CardHeader>
              <CardTitle>{test.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{test.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
