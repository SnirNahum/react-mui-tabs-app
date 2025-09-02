export function getUserNames(users) {
  if (!Array.isArray(users)) return [];

  const userNames = users.map((user) => user.name);
  return sortByName(userNames);
}

export function sortByName(arr) {
  if (!Array.isArray(arr)) return [];

  return [...arr].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase())
  );
}

export function albumImageUrl(id) {
  return `https://placehold.co/150x150/92c952/fff?text=${id}`;
}

export function userImageUrl(id) {
  return `https://i.pravatar.cc/150?u=${id}`;
}
