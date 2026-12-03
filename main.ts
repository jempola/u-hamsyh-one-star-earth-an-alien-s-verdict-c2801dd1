// Writes this entry's one-star review of Earth, as filed by a
// disappointed alien tourist, to /output/entry.txt.
//
// The review is two sentences, 238 characters: a hotel-amenity complaint
// (complimentary oxygen that tastes of burnt fuel) and a transport
// complaint (a shuttle the locals call a bus, stopping every hundred
// metres), closing on a deadpan one-star verdict. No trailing newline:
// the gate counts exactly what is written.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "The hotel promised complimentary oxygen, but the air tasted of burnt fuel, and the shuttle \u2014 a metal tube locals call a bus \u2014 stopped every hundred metres for more passengers. One star; asteroid fields had better air and friendlier staff.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
