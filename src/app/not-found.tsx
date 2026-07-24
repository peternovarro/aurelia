import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow mb-6">404</p>
      <h1 className="display max-w-2xl text-4xl text-ivory sm:text-6xl">
        This table isn&rsquo;t set.
      </h1>
      <p className="measure mt-6 text-sm leading-relaxed text-stone">
        The page you were looking for has moved, or never existed. The dining room,
        however, is exactly where you left it.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/">Return Home</ButtonLink>
        <ButtonLink href="/reservations" variant="outline">
          Reserve a Table
        </ButtonLink>
      </div>
    </div>
  );
}
