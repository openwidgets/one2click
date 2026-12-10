export default function HomePage() {
  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="/">one2Click</a>
        <span className="nav-note">Business automation, made simple</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">AUTOMATION FOR EVERYDAY BUSINESS</p>
        <h1>Your business.<br />Automated in one click.</h1>
        <p className="intro">
          Choose a ready-made automation, connect the tools you already use, and let
          one2Click handle the repetitive work.
        </p>
        <div className="actions">
          <a className="primary" href="mailto:hello@one2click.in">Talk to our team</a>
          <span className="status">Early platform foundation</span>
        </div>
      </section>
      <footer>one2Click · India-first business automation</footer>
    </main>
  );
}
