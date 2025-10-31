import Link from "next/link";

export default function CharacterCard({ character }: { character: any }) {
  return (
    <Link href={`/character/${character.id}`}>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-transform transform hover:scale-105 p-4 flex flex-col items-center text-center cursor-pointer">
        <img
          src={character.image}
          alt={character.name}
          className="w-32 h-32 rounded-2xl mb-4 object-cover shadow-sm"
        />
        <h3 className="font-semibold text-gray-900 text-lg">{character.name}</h3>
        <p className="text-sm text-gray-500">{character.species}</p>
      </div>
    </Link>
  );
}