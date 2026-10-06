export interface FamilyTreeCharacter {
  id: string;
  name: string;
  family: string;
  image: string;
  generation: number;
  position: { x: number; y: number };
}

export interface FamilyTreeRelationship {
  source: string;
  target: string;
  type: "parent" | "partner" | "sibling" | "family";
}

export const treeDimensions = { width: 2300, height: 1640 };

export const characters: FamilyTreeCharacter[] = [
  { id: "person-01", name: "PERSON 01", family: "VALE FAMILY", image: "", generation: 0, position: { x: 670, y: 100 } },
  { id: "person-02", name: "PERSON 02", family: "VALE FAMILY", image: "", generation: 0, position: { x: 1050, y: 100 } },
  { id: "person-03", name: "PERSON 03", family: "ASH FAMILY", image: "", generation: 0, position: { x: 1570, y: 100 } },
  { id: "person-04", name: "PERSON 04", family: "ASH FAMILY", image: "", generation: 0, position: { x: 1950, y: 100 } },
  { id: "person-05", name: "PERSON 05", family: "VALE FAMILY", image: "", generation: 1, position: { x: 390, y: 500 } },
  { id: "person-06", name: "PERSON 06", family: "VALE FAMILY", image: "", generation: 1, position: { x: 890, y: 500 } },
  { id: "person-07", name: "PERSON 07", family: "ASH FAMILY", image: "", generation: 1, position: { x: 1450, y: 500 } },
  { id: "person-08", name: "PERSON 08", family: "ASH FAMILY", image: "", generation: 1, position: { x: 1950, y: 500 } },
  { id: "person-09", name: "PERSON 09", family: "VALE FAMILY", image: "", generation: 2, position: { x: 160, y: 930 } },
  { id: "person-10", name: "PERSON 10", family: "VALE FAMILY", image: "", generation: 2, position: { x: 640, y: 930 } },
  { id: "person-11", name: "PERSON 11", family: "ASH FAMILY", image: "", generation: 2, position: { x: 1320, y: 930 } },
  { id: "person-12", name: "PERSON 12", family: "ASH FAMILY", image: "", generation: 2, position: { x: 1800, y: 930 } },
  { id: "person-13", name: "PERSON 13", family: "VALE FAMILY", image: "", generation: 3, position: { x: 650, y: 1320 } },
  { id: "person-14", name: "PERSON 14", family: "ASH FAMILY", image: "", generation: 3, position: { x: 1300, y: 1320 } },
];

export const relationships: FamilyTreeRelationship[] = [
  { source: "person-01", target: "person-02", type: "partner" },
  { source: "person-03", target: "person-04", type: "partner" },
  { source: "person-01", target: "person-05", type: "parent" },
  { source: "person-02", target: "person-05", type: "parent" },
  { source: "person-01", target: "person-06", type: "parent" },
  { source: "person-02", target: "person-06", type: "parent" },
  { source: "person-03", target: "person-07", type: "parent" },
  { source: "person-04", target: "person-07", type: "parent" },
  { source: "person-03", target: "person-08", type: "parent" },
  { source: "person-04", target: "person-08", type: "parent" },
  { source: "person-06", target: "person-07", type: "partner" },
  { source: "person-05", target: "person-09", type: "parent" },
  { source: "person-06", target: "person-09", type: "parent" },
  { source: "person-05", target: "person-10", type: "parent" },
  { source: "person-06", target: "person-10", type: "parent" },
  { source: "person-07", target: "person-11", type: "parent" },
  { source: "person-08", target: "person-11", type: "parent" },
  { source: "person-07", target: "person-12", type: "parent" },
  { source: "person-08", target: "person-12", type: "parent" },
  { source: "person-10", target: "person-11", type: "partner" },
  { source: "person-10", target: "person-13", type: "parent" },
  { source: "person-11", target: "person-13", type: "parent" },
  { source: "person-11", target: "person-14", type: "parent" },
  { source: "person-12", target: "person-14", type: "parent" },
];
