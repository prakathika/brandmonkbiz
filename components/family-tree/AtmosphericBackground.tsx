export default function AtmosphericBackground() {
  return (
    <div className="tree-atmosphere pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="tree-atmosphere-orb tree-atmosphere-orb-one" />
      <div className="tree-atmosphere-orb tree-atmosphere-orb-two" />
      <div className="tree-fog-layer tree-fog-layer-one" />
      <div className="tree-fog-layer tree-fog-layer-two" />
      <div className="tree-atmosphere-grain absolute inset-0" />
      <div className="tree-atmosphere-vignette absolute inset-0" />
    </div>
  );
}
