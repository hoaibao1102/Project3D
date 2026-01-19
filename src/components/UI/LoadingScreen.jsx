import { Html, useProgress } from "@react-three/drei";
import "./LoadingScreen.css";

export function LoadingScreen() {
  const { progress, active } = useProgress();

  if (!active) return null;

  return (
    <Html center>
      <div className="loading-container">
        <div className="loading-content">
          <div className="car-icon">
            <svg viewBox="0 0 100 50" width="100" height="50">
              <path
                d="M10,35 L30,35 L35,25 L45,25 L50,15 L70,15 L75,25 L85,25 L90,35 L100,35 L100,40 L90,40 L85,45 L75,45 L70,40 L30,40 L25,45 L15,45 L10,40 Z"
                fill="currentColor"
                className="car-body"
              />
              <circle
                cx="25"
                cy="45"
                r="5"
                fill="currentColor"
                className="wheel"
              />
              <circle
                cx="75"
                cy="45"
                r="5"
                fill="currentColor"
                className="wheel"
              />
            </svg>
          </div>
          <h2>Đang tải mô hình 3D...</h2>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="progress-text">{progress.toFixed(0)}%</p>
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </Html>
  );
}
