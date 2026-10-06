import { treeDimensions, type FamilyTreeCharacter, type FamilyTreeRelationship } from "@/data/familyTree";

const NODE_WIDTH = 150;
const NODE_HEIGHT = 236;

function relationshipPath(
  relationship: FamilyTreeRelationship,
  source: FamilyTreeCharacter,
  target: FamilyTreeCharacter
) {
  const sx = source.position.x;
  const sy = source.position.y;
  const tx = target.position.x;
  const ty = target.position.y;

  if (relationship.type === "partner" || relationship.type === "sibling" || relationship.type === "family") {
    const leftToRight = sx <= tx;
    const x1 = leftToRight ? sx + NODE_WIDTH : sx;
    const x2 = leftToRight ? tx : tx + NODE_WIDTH;
    const y1 = sy + NODE_HEIGHT * 0.48;
    const y2 = ty + NODE_HEIGHT * 0.48;
    const bend = Math.max(36, Math.abs(x2 - x1) * 0.3);
    return `M ${x1} ${y1} C ${x1 + (leftToRight ? bend : -bend)} ${y1}, ${x2 - (leftToRight ? bend : -bend)} ${y2}, ${x2} ${y2}`;
  }

  const x1 = sx + NODE_WIDTH / 2;
  const y1 = sy + NODE_HEIGHT;
  const x2 = tx + NODE_WIDTH / 2;
  const y2 = ty;
  const midY = y1 + (y2 - y1) * 0.5;
  return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
}

interface RelationshipLinesProps {
  characters: FamilyTreeCharacter[];
  relationships: FamilyTreeRelationship[];
}

export default function RelationshipLines({ characters, relationships }: RelationshipLinesProps) {
  const byId = new Map(characters.map((character) => [character.id, character]));

  return (
    <svg
      className="pointer-events-none absolute inset-0 overflow-visible"
      width={treeDimensions.width}
      height={treeDimensions.height}
      viewBox={`0 0 ${treeDimensions.width} ${treeDimensions.height}`}
      aria-hidden="true"
    >
      {relationships.map((relationship, index) => {
        const source = byId.get(relationship.source);
        const target = byId.get(relationship.target);
        if (!source || !target) return null;

        return (
          <path
            key={`${relationship.source}-${relationship.target}-${relationship.type}-${index}`}
            className="tree-relationship-path"
            data-source={relationship.source}
            data-target={relationship.target}
            data-type={relationship.type}
            d={relationshipPath(relationship, source, target)}
            fill="none"
            stroke={relationship.type === "partner" ? "#b5a787" : "#ded8cc"}
            strokeWidth={relationship.type === "partner" ? 1.25 : 1}
            strokeOpacity="0.32"
            strokeDasharray={relationship.type === "partner" ? "3 8" : undefined}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}
