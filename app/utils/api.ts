export const fetchCharacters = async (page: number, name?: string) => {
  let url = `https://rickandmortyapi.com/api/character?page=${page}`;
  if (name) url += `&name=${name}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch characters");
  return res.json();
};

export const fetchCharacterById = async (id: string) => {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  if (!res.ok) throw new Error("Failed to fetch character");
  return res.json();
};