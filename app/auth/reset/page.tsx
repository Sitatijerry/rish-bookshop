import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { resetPassword } from "@/actions/auth"; 

export default function ResetPasswordPage() {
  async function handleReset(formData: FormData) {
    "use server";

    const email = formData.get("email") as string;

    const result = await resetPassword(email);

    if (result?.error) {
      console.error(result.error);
      return;
    }

    console.log("Password reset email sent");
    // later: toast.success("Check your email")
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>
            We’ll send you a password reset link
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form action={handleReset}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required />
              </div>

              <Button type="submit" className="w-full">
                Send Reset Link
              </Button>
            </div>
          </form>

          <div className="mt-4 text-center text-sm">
            <Link href="/auth/sign-in" className="underline">
              Back to Sign In
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}