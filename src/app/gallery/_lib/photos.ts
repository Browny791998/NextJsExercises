export type Photo = {
  id: string;
  label: string;
  color: string;
};

export const photos: Photo[] = [
  { id: "1", color: "bg-rose-200", label: "Sunset" },
  { id: "2", color: "bg-sky-200", label: "Ocean" },
  { id: "3", color: "bg-emerald-200", label: "Forest" },
  { id: "4", color: "bg-amber-200", label: "Desert" },
  { id: "5", color: "bg-violet-200", label: "Mountain" },
  { id: "6", color: "bg-pink-200", label: "City" },
];

export function getPhoto(id: string): Photo | undefined {
  return photos.find((p) => p.id === id);
}
