const IMAGE_POSITION_MAP: Record<string, string> = {
  "/images/real-parliament-delegation.jpg": "object-[50%_22%]",
  "/images/real-parliament-council.jpg": "object-[50%_30%]",
  "/images/real-parliament-handshake.jpg": "object-[50%_15%]",
  "/images/real-policy-roundtable.jpg": "object-[50%_22%]",
  "/images/real-kyiv-university-exchange.jpg": "object-[50%_22%]",
  "/images/real-academic-mou-charter.jpg": "object-[50%_20%]",
  "/images/real-cairo-conference.jpg": "object-[50%_20%]",
  "/images/real-diplomatic-reception.jpg": "object-[50%_35%]",
  "/images/real-bilateral-delegation.jpg": "object-[50%_22%]",
  "/images/real-media-press-interview.jpg": "object-[50%_20%]",
  "/images/real-university-digital-studio.jpg": "object-[50%_25%]",
  "/images/real-brussels-exterior.jpg": "object-[50%_28%]",
  "/images/real-eu-interpreting-room.jpg": "object-[50%_22%]",
  "/images/real-university-campus-visit.jpg": "object-[50%_20%]",
  "/images/real-diplomatic-dialogue.jpg": "object-[50%_20%]",
  "/images/real-honorary-award.jpg": "object-[50%_18%]",
  "/images/real-parlamentarium-multilingual.jpg": "object-[50%_20%]",
  "/images/real-parliament-emblem-portrait.jpg": "object-[50%_18%]",
  "/images/real-brussels-university-hall.jpg": "object-[50%_22%]",
  "/images/real-university-rector-plaque.jpg": "object-[50%_20%]",
  "/images/real-community-forum.jpg": "object-[50%_22%]",
};

export function getImagePositionClass(src?: string): string {
  if (!src) return "object-center";
  return IMAGE_POSITION_MAP[src] ?? "object-center";
}
