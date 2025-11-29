export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="container mx-auto flex flex-col gap-4 px-4 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© 2025 SpeedWind. All rights reserved.</p>
        <div className="flex gap-4">
          <a
            href="https://github.com/LateeshaNarnolia104"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open project GitHub repository in a new tab"
            className="hover:text-slate-200 underline-offset-4 hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://www.youtube.com/@TailwindLabs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Learn Tailwind"
            className="hover:text-slate-200 underline-offset-4 hover:underline">
            Youtube
          </a>
          <a
            href="https://docs.google.com/document/d/1j5X8E66Iyq9xKrqpl9nHZb1VItD9u63SDOFx3ljNx3E/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Clone documentation"
            className="hover:text-slate-200 underline-offset-4 hover:underline"
          >
            Docs
          </a>
        </div>
      </div>
    </footer>
  );
}
