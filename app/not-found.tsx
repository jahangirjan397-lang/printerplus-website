import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap prose" style={{ textAlign: "center", margin: "0 auto" }}>
        <p className="eyebrow">404</p>
        <h1>This box is empty.</h1>
        <p className="muted">The page you were looking for doesn&apos;t exist or has moved.</p>
        <p>
          <Link href="/" className="btn btn-primary">Back to home</Link>{" "}
          <Link href="/get-a-quote/" className="btn btn-ghost">Get a Quote</Link>
        </p>
      </div>
    </section>
  );
}
