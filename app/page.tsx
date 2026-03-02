// app/page.tsx
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-8 text-center">
      <h1 className="text-5xl md:text-6xl font-bold text-blue-700 mb-6">
        Welcome to Rishi Bookspace 📚✨
      </h1>
      
      <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mb-10">
        Discover a world of books at your fingertips. Looking to nourish your creativity?  
        Dive into our collection and find your next great read!
      </p>

      <Button 
        asChild 
        size="lg" 
        className="bg-pink-500 hover:bg-pink-600 text-white text-xl px-10 py-7 rounded-full shadow-lg"
      >
        <a href="/books">
          Explore Books →
        </a>
      </Button>

      <p className="mt-8 text-gray-500">
        Already have an account? <a href="/auth/sign-in" className="text-blue-600 underline">Sign in</a>
      </p>
    </div>
  );
}