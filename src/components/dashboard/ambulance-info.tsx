import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ambulance, Phone } from "lucide-react";

export function AmbulanceInfo() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Emergency</CardTitle>
        <Ambulance className="h-6 w-6 text-destructive" />
      </CardHeader>
      <CardContent>
        <p className="text-sm font-semibold">24/7 Ambulance Service</p>
        <p className="text-sm text-muted-foreground mb-4">Direct contact for MBBS doctors.</p>
        <Button className="w-full">
          <Phone className="mr-2 h-4 w-4" />
          Call Now
        </Button>
      </CardContent>
    </Card>
  );
}
