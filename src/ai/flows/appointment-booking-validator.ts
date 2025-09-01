'use server';

/**
 * @fileOverview An AI agent for validating appointment booking requests.
 *
 * - validateAppointment - A function that validates appointment requests.
 * - ValidateAppointmentInput - The input type for the validateAppointment function.
 * - ValidateAppointmentOutput - The return type for the validateAppointment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateAppointmentInputSchema = z.object({
  doctorId: z.string().describe('The ID of the doctor.'),
  specialistId: z.string().optional().describe('The ID of the specialist, if applicable.'),
  appointmentTime: z.string().describe('The requested appointment time (e.g., YYYY-MM-DD HH:mm).'),
  serviceHours: z.string().describe('The medical center service hours, including lunch breaks and closed days.'),
  doctorAvailability: z.string().describe('The doctor and/or specialist availability schedule.'),
});
export type ValidateAppointmentInput = z.infer<typeof ValidateAppointmentInputSchema>;

const ValidateAppointmentOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the appointment time is valid based on the constraints.'),
  reason: z.string().describe('The reason why the appointment time is invalid, if applicable.'),
});
export type ValidateAppointmentOutput = z.infer<typeof ValidateAppointmentOutputSchema>;

export async function validateAppointment(input: ValidateAppointmentInput): Promise<ValidateAppointmentOutput> {
  return validateAppointmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'validateAppointmentPrompt',
  input: {schema: ValidateAppointmentInputSchema},
  output: {schema: ValidateAppointmentOutputSchema},
  prompt: `You are an AI assistant that validates appointment booking requests for a medical center.

You will receive the following information:
- Doctor ID: {{{doctorId}}}
- Specialist ID (if applicable): {{{specialistId}}}
- Requested Appointment Time: {{{appointmentTime}}}
- Medical Center Service Hours: {{{serviceHours}}}
- Doctor/Specialist Availability: {{{doctorAvailability}}}

Determine if the requested appointment time is valid based on the provided constraints. Consider doctor availability, service hours, lunch breaks, and closed days.

Respond with a JSON object indicating whether the appointment is valid (isValid: boolean) and the reason for invalidity (reason: string) if applicable.
`,
});

const validateAppointmentFlow = ai.defineFlow(
  {
    name: 'validateAppointmentFlow',
    inputSchema: ValidateAppointmentInputSchema,
    outputSchema: ValidateAppointmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
