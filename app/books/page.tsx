// app/books/page.tsx
import { createClient } from "@/lib/server";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, CheckCircle } from "lucide-react";

export default async function BooksPage() {
  const supabase = await createClient();

  // Get public books
  const { data: books } = await supabase
    .from("books")
    .select("id, title, description, price_cents, cover_url")
    .order("created_at", { ascending: false });

  // Get current user purchases (if logged in)
  const { data: { session } } = await supabase.auth.getSession();
  let ownedBookIds: string[] = [];

  if (session) {
    const { data: purchases } = await supabase
      .from("purchases")
      .select("book_id")
      .eq("user_id", session.user.id);
    ownedBookIds = purchases?.map(p => p.book_id) || [];
  }

  return (
    <div className="container mx-auto py-12">
      <h1 className="text-4xl font-bold mb-4 text-primary">Book Catalog</h1>
      <p className="text-lg text-muted-foreground mb-10">Discover premium reads — one-time purchase, own forever.</p>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {books?.map((book: any) => {
          const price = (book.price_cents / 100).toFixed(2);
          const isOwned = ownedBookIds.includes(book.id);

          return (
            <Card key={book.id} className="flex flex-col overflow-hidden border border-primary/20 hover:shadow-xl transition-all hover:border-primary">
              <div className="h-56 bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
                {book.cover_url ? (
                  <img src={book.cover_url} alt={book.title} className="max-h-full object-contain rounded shadow-md" />
                ) : (
                  <div className="text-6xl opacity-30">📖</div>
                )}
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="line-clamp-2">{book.title}</CardTitle>
                <CardDescription className="line-clamp-3 min-h-[4.5rem]">{book.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-accent">${price}</span>
                  {isOwned && (
                    <span className="flex items-center gap-1 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      <CheckCircle className="h-4 w-4" /> Owned
                    </span>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                {isOwned ? (
                  <Button asChild variant="outline" className="w-full border-primary text-primary">
                    <a href={`/reader/${book.id}`}>Continue Reading</a>
                  </Button>
                ) : (
                  <form action="/api/checkout" method="POST" className="w-full">
                    <input type="hidden" name="book_id" value={book.id} />
                    <Button type="submit" className="w-full bg-accent hover:bg-accent-dark text-white">
                      <ShoppingCart className="mr-2 h-4 w-4" /> Buy Now
                    </Button>
                  </form>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {(!books || books.length === 0) && (
        <div className="text-center py-20 text-muted-foreground">No books available yet. Check back soon!</div>
      )}
    </div>
  );
}