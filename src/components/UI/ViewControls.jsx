import { CAMERA_VIEWS } from "../../config/cameraViews";
import "./ViewControls.css";

export function ViewControls({
  currentView,
  onViewChange,
  autoRotate,
  onToggleRotate,
}) {
  const viewCategories = {
    main: ["exterior", "steering", "front", "rear"],
    side: ["sideLeft", "sideRight"],
    special: ["top", "frontAngle", "rearAngle"],
  };

  return (
    <div className="view-controls">
      <div className="controls-header">
        <h3>🎥 Góc Nhìn</h3>
      </div>

      <div className="controls-section">
        <h4>Chính</h4>
        <div className="view-buttons">
          {viewCategories.main.map((viewKey) => (
            <ViewButton
              key={viewKey}
              view={CAMERA_VIEWS[viewKey]}
              viewKey={viewKey}
              isActive={currentView === viewKey}
              onClick={() => onViewChange(viewKey)}
            />
          ))}
        </div>
      </div>

      <div className="controls-section">
        <h4>Cạnh</h4>
        <div className="view-buttons">
          {viewCategories.side.map((viewKey) => (
            <ViewButton
              key={viewKey}
              view={CAMERA_VIEWS[viewKey]}
              viewKey={viewKey}
              isActive={currentView === viewKey}
              onClick={() => onViewChange(viewKey)}
            />
          ))}
        </div>
      </div>

      <div className="controls-section">
        <h4>Đặc Biệt</h4>
        <div className="view-buttons">
          {viewCategories.special.map((viewKey) => (
            <ViewButton
              key={viewKey}
              view={CAMERA_VIEWS[viewKey]}
              viewKey={viewKey}
              isActive={currentView === viewKey}
              onClick={() => onViewChange(viewKey)}
            />
          ))}
        </div>
      </div>

      <div className="controls-section">
        <button
          className={`rotate-btn ${autoRotate ? "active" : ""}`}
          onClick={onToggleRotate}
        >
          <span className="rotate-icon">{autoRotate ? "⏸️" : "▶️"}</span>
          {autoRotate ? "Tạm Dừng Xoay" : "Tự Động Xoay"}
        </button>
      </div>

      <div className="controls-footer">
        <div className="instruction">
          💡 Kéo để xoay • Cuộn để zoom • Click marker để xem chi tiết
        </div>
      </div>
    </div>
  );
}

function ViewButton({ view, viewKey, isActive, onClick }) {
  const icons = {
    exterior: "🚗",
    steering: "🎛️",
    front: "⬆️",
    rear: "⬇️",
    sideLeft: "⬅️",
    sideRight: "➡️",
    top: "🔝",
    frontAngle: "↗️",
    rearAngle: "↙️",
  };

  return (
    <button
      className={`view-btn ${isActive ? "active" : ""}`}
      onClick={onClick}
      title={view.description}
    >
      <span className="view-icon">{icons[viewKey]}</span>
      <span className="view-name">{view.name}</span>
    </button>
  );
}
