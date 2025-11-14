import Button from "./Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        min-h-screen 
        flex flex-col items-center justify-center 
        pt-24 px-4
        bg-cover bg-center bg-no-repeat
      "
      style={{
        backgroundImage: "url('/background.png')",
      }}
    >
      <h1 className="text-5xl font-semibold text-rose-400 text-center drop-shadow-sm">
        Tina's Nail Art
      </h1>

      <h2 className="text-5xl font-semibold bg-linear-to-r from-rose-300 via-pink-300 to-rose-500 bg-clip-text text-transparent drop-shadow">
        Nail Salon In Tampa
      </h2>

      <p className="text-center text-rose-500 text-xl mt-4 max-w-2xl">
        Beauty starts at your fingertips — gentle care, elegant designs, and relaxing vibes.
      </p>

      <div className="mt-8">
        <Button />
      </div>
    </section>
  );
}
