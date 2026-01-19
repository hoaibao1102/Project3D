import { useState } from "react";
import { CAR_SPECS } from "../../config/carSpecs";
import "./InfoPanel.css";

export function InfoPanel({ selectedMarker, onClose }) {
  const [activeTab, setActiveTab] = useState("overview");

  if (!selectedMarker) return null;

  return (
    <div className="info-panel">
      <div className="info-panel-header">
        <h2>{selectedMarker.name}</h2>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
      </div>

      <div className="info-panel-tabs">
        <button
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => setActiveTab("overview")}
        >
          Tổng Quan
        </button>
        <button
          className={activeTab === "details" ? "active" : ""}
          onClick={() => setActiveTab("details")}
        >
          Chi Tiết
        </button>
        <button
          className={activeTab === "specs" ? "active" : ""}
          onClick={() => setActiveTab("specs")}
        >
          Thông Số
        </button>
      </div>

      <div className="info-panel-content">
        {activeTab === "overview" && (
          <div className="tab-content">
            <div
              className="marker-badge"
              style={{ backgroundColor: selectedMarker.color }}
            >
              {selectedMarker.name}
            </div>
            <p className="description">{selectedMarker.description}</p>
            <div className="features-list">
              <h3>Đặc điểm nổi bật:</h3>
              <ul>
                {selectedMarker.details.map((detail, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span> {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "details" && (
          <div className="tab-content">
            <h3>Thông tin chi tiết về {selectedMarker.name}</h3>
            <div className="detail-grid">
              <div className="detail-card">
                <div className="detail-icon">🔧</div>
                <h4>Công nghệ</h4>
                <p>Được trang bị công nghệ tiên tiến nhất trong phân khúc</p>
              </div>
              <div className="detail-card">
                <div className="detail-icon">🛡️</div>
                <h4>An toàn</h4>
                <p>Đảm bảo tiêu chuẩn an toàn cao nhất</p>
              </div>
              <div className="detail-card">
                <div className="detail-icon">⚡</div>
                <h4>Hiệu năng</h4>
                <p>Tối ưu hóa hiệu suất và độ bền</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "specs" && (
          <div className="tab-content specs-content">
            <h3>Thông số kỹ thuật xe</h3>

            <div className="specs-section">
              <h4>🚗 Động cơ</h4>
              <div className="specs-grid">
                <div>
                  <strong>Loại:</strong> {CAR_SPECS.engine.type}
                </div>
                <div>
                  <strong>Dung tích:</strong> {CAR_SPECS.engine.displacement}
                </div>
                <div>
                  <strong>Công suất:</strong> {CAR_SPECS.engine.horsepower}
                </div>
                <div>
                  <strong>Mô-men xoắn:</strong> {CAR_SPECS.engine.torque}
                </div>
              </div>
            </div>

            <div className="specs-section">
              <h4>⚡ Hiệu năng</h4>
              <div className="specs-grid">
                <div>
                  <strong>Tốc độ tối đa:</strong>{" "}
                  {CAR_SPECS.performance.topSpeed}
                </div>
                <div>
                  <strong>Tăng tốc:</strong>{" "}
                  {CAR_SPECS.performance.acceleration}
                </div>
                <div>
                  <strong>Tiêu hao:</strong>{" "}
                  {CAR_SPECS.performance.fuelConsumption}
                </div>
              </div>
            </div>

            <div className="specs-section">
              <h4>📏 Kích thước</h4>
              <div className="specs-grid">
                <div>
                  <strong>Dài:</strong> {CAR_SPECS.dimensions.length}
                </div>
                <div>
                  <strong>Rộng:</strong> {CAR_SPECS.dimensions.width}
                </div>
                <div>
                  <strong>Cao:</strong> {CAR_SPECS.dimensions.height}
                </div>
                <div>
                  <strong>Trọng lượng:</strong> {CAR_SPECS.dimensions.weight}
                </div>
              </div>
            </div>

            <div className="specs-section">
              <h4>✨ Tính năng nổi bật</h4>
              <div className="features-chips">
                {CAR_SPECS.features.map((feature, index) => (
                  <span key={index} className="feature-chip">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
