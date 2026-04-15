import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function MarketingHome() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-24">
      <section className="flex flex-col items-center gap-6 text-center">
        <Badge variant="secondary">Design System v0.1</Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Cosmo UX Design System
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          A living component library, brand knowledgebase, and Figma bridge —
          all in one place. Ask Claude to build a component from a Figma URL and
          watch it appear here.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/dashboard">Open the app</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a
              href="http://localhost:6006"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Storybook
            </a>
          </Button>
        </div>
      </section>

      <section className="mt-24 grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Tokens</CardTitle>
            <CardDescription>
              CSS variables with Tailwind v4 `@theme`. One source of truth.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Defined in <code>src/styles/tokens.css</code>.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Components</CardTitle>
            <CardDescription>
              shadcn/ui primitives in <code>src/components/ui</code>.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Each primitive ships with story, test, and Figma mapping.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Knowledgebase</CardTitle>
            <CardDescription>
              Brand rules + Figma links Claude reads on every task.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Markdown-powered. Edit files in <code>knowledge/</code>.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
