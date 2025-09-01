import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";

export function ServiceHours() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Service Hours</CardTitle>
        <Clock className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li><strong>Mon - Fri:</strong> 9:00 AM - 6:00 PM</li>
          <li><strong>Saturday:</strong> 9:00 AM - 1:00 PM</li>
          <li><strong>Sunday:</strong> Closed</li>
          <li className="pt-2"><strong>Lunch Break:</strong> 1:00 PM - 2:00 PM (Daily)</li>
        </ul>
      </CardContent>
    </Card>
  );
}
