import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-cream px-4 text-center">
      <p className="text-xs uppercase tracking-wordmark text-mocha-brown/70">404</p>
      <h1 className="mt-4 font-serif text-5xl text-mocha-brown sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-6 max-w-md text-lg text-deep-brown/70">
        This page seems to have chipped away. Let&apos;s get you back to something beautiful.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/" size="lg">
          Back to Home
        </Button>
        <Button href="/booking" variant="outline" size="lg">
          Book Now
        </Button>
      </div>
    </div>
  );
}
