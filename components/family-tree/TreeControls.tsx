interface TreeControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

export default function TreeControls({ onZoomIn, onZoomOut, onReset }: TreeControlsProps) {
  return (
    <div className="absolute bottom-7 right-6 z-20 flex items-center gap-2 sm:right-10" aria-label="Tree camera controls">
      <button type="button" onClick={onZoomOut} aria-label="Zoom out" className="tree-control-button">−</button>
      <button type="button" onClick={onZoomIn} aria-label="Zoom in" className="tree-control-button">+</button>
      <button type="button" onClick={onReset} className="tree-control-reset">RESET VIEW</button>
    </div>
  );
}
