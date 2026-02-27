
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl">Welcome to Rishi Bookspace 📚</h1>
      <p className="mt-4 text-lg">
        Discover a world of books at your fingertips. Looking to nourish your creativity? Dive into our collection and find your next great read!
      </p>
      <Button>Explore Books</Button>
    </div>
  );
}

