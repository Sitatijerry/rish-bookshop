import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { signIn } from "@/actions/auth"; 

export default function SignInPage() {
  async function handleSignIn(formData: FormData) {
    "use server";

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const result = await signIn(email, password);

    if (result?.error) {
      console.error(result.error);
      return;
    }

    // later:
    // redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Sign In</CardTitle>
          <CardDescription>Welcome back to Rishi Bookspace 📚</CardDescription>
        </CardHeader>

        <CardContent>
          <form action={handleSignIn}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required />
              </div>

              <Button type="submit" className="w-full">
                Sign In
              </Button>
            </div>
          </form>

          <div className="mt-4 text-center text-sm space-y-2">
            <div>
              Don’t have an account?{" "}
              <Link href="/auth/sign-up" className="underline">
                Sign Up
              </Link>
            </div>
            <div>
              <Link href="/auth/reset" className="underline">
                Forgot password?
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}