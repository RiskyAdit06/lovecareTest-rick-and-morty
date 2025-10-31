import Link from "next/link";

async function getCharacter(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  if (!res.ok) return null;
  return res.json();
}

export default async function CharacterDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // 🌟 Unwrap params karena Next.js 14 App Router
  const { id } = await params;
  const character = await getCharacter(id);

  if (!character) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <h1 className="text-4xl font-bold mb-4 text-gray-700">Character Not Found</h1>
        <Link
          href="/"
          className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
        >
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-8 items-center">
        <img
          src={character.image}
          alt={character.name}
          className="w-48 h-48 rounded-2xl object-cover shadow-md"
        />
        <div className="flex-1 space-y-3">
          <h1 className="text-3xl font-bold text-green-600">{character.name}</h1>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`${
                character.status === "Alive"
                  ? "text-green-500"
                  : character.status === "Dead"
                  ? "text-red-500"
                  : "text-yellow-400"
              } font-semibold`}
            >
              {character.status}
            </span>
          </p>
          <p>
            <strong>Species:</strong> {character.species}
          </p>
          <p>
            <strong>Gender:</strong> {character.gender}
          </p>
          <p>
            <strong>Origin:</strong> {character.origin?.name || "Unknown"}
          </p>
          <p>
            <strong>Last Location:</strong> {character.location?.name || "Unknown"}
          </p>
          {character.type && <p><strong>Type:</strong> {character.type}</p>}

          <Link
            href="/"
            className="inline-block mt-4 px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}