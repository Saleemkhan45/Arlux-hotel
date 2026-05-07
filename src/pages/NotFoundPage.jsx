import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="glass-panel mx-auto max-w-2xl p-8 text-center sm:p-10">
      <p className="eyebrow">Not Found</p>
      <h1 className="mt-4 text-4xl">This starter route does not exist yet.</h1>
      <p className="mt-4 text-base leading-7 text-stone-300">
        Step 1 only prepares the project structure, so feature routes have not been created.
      </p>
      <Link className="btn-primary mt-8" to="/">
        Back to setup overview
      </Link>
    </section>
  );
}
