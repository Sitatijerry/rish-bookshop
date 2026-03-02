// app/dashboard/page.tsx
import { createClient } from "@/lib/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, ShoppingBag, ChevronRight } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    return (
      <div className="p-10 text-center text-xl">
        Hey! Please <a href="/auth/sign-in" className="text-blue-500 underline">log in</a> to see your books! 📚
      </div>
    );
  }

  // Get your owned books
  const { data: purchases } = await supabase
    .from("purchases")
    .select("book_id");

  const ownedIds = purchases?.map(p => p.book_id) || [];

  const { data: books } = await supabase
    .from("books")
    .select("id, title, description, cover_url")
    .in("id", ownedIds);

  return (
    <div className="container mx-auto py-10 px-4">
      {/* Big welcome + shopping button */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600">
          Your Library 📖✨
        </h1>
        <Button 
          asChild 
          size="lg" 
          className="bg-pink-500 hover:bg-pink-600 text-white text-xl px-8 py-6"
        >
          <a href="/books">
            <ShoppingBag className="mr-3 h-6 w-6" />
            Go Shopping for More Books!
          </a>
        </Button>
      </div>

      {books && books.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book: any) => (
            <Card 
              key={book.id} 
              className="overflow-hidden border-2 border-blue-200 hover:border-blue-400 transition-all shadow-md hover:shadow-xl"
            >
              {book.cover_url ? (
                <div className="h-48 bg-blue-50 flex items-center justify-center p-4">
                  <img 
                    src={book.cover_url} 
                    alt={book.title} 
                    className="max-h-full object-contain rounded"
                  />
                </div>
              ) : (
                <div className="h-48 bg-blue-100 flex items-center justify-center text-6xl">
                  📘
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-xl">{book.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {book.description || "A super cool book!"}
                </CardDescription>
              </CardHeader>

              <CardFooter>
                <Button 
                  asChild 
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white text-lg py-6"
                >
                  <a href={`/dashboard/reader/${book.id}`}>
                    Read Now <ChevronRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-blue-50 rounded-2xl border-2 border-blue-200">
          <BookOpen className="mx-auto h-20 w-20 text-pink-500 mb-6" />
          <h2 className="text-3xl font-bold mb-4">Your library is empty!</h2>
          <p className="text-xl text-gray-600 mb-8">
            Time to add some awesome books!
          </p>
          <Button 
            asChild 
            size="lg" 
            className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-7 text-xl"
          >
            <a href="/books">Find Books to Buy →</a>
          </Button>
        </div>
      )}
    </div>
  );
}