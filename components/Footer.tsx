export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-zinc-200 to-white px-6 py-10 sm:px-10">
      <p className="mx-auto max-w-7xl text-sm text-zinc-800">
        © {new Date().getFullYear()} Srinesh Ganesh
      </p>
    </footer>
  );
}
