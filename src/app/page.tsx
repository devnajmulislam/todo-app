import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Todo App Setup Complete</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-600">
            Next.js + Tailwind + Shadcn + Prisma packages are ready.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}