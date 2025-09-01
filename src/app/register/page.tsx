import { RegisterForm } from '@/components/auth/register-form';
import { Stethoscope } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 text-primary">
            <Stethoscope className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold text-center">Create your RUET MEDICAL CENTER Account</h1>
          <p className="text-muted-foreground text-center mt-2">Join to manage your health on campus.</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}
