import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { MARKERS_CONFIG } from "../../config/markers";
import "./Markers.css";

export function Markers({ onMarkerClick }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <>
      {MARKERS_CONFIG.map((marker) => (
        <MarkerGroup
          key={marker.id}
          marker={marker}
          isHovered={hoveredId === marker.id}
          onHover={() => setHoveredId(marker.id)}
          onUnhover={() => setHoveredId(null)}
          onClick={() => onMarkerClick(marker)}
        />
      ))}
    </>
  );
}

function MarkerGroup({ marker, isHovered, onHover, onUnhover, onClick }) {
  const outerRef = useRef();
  const innerRef = useRef();

  // Pulsing animation
  useFrame(({ clock }) => {
    if (outerRef.current) {
      const scale = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.1;
      outerRef.current.scale.set(scale, scale, scale);
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = clock.getElapsedTime() * 2;
    }
  });

  return (
    <group position={marker.position}>
      {/* Outer sphere with pulse */}
      <mesh
        ref={outerRef}
        onClick={onClick}
        onPointerOver={onHover}
        onPointerOut={onUnhover}
      >
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshBasicMaterial
          color={marker.color}
          transparent
          opacity={isHovered ? 0.4 : 0.25}
        />
      </mesh>

      {/* Inner sphere */}
      <mesh
        ref={innerRef}
        onClick={onClick}
        onPointerOver={onHover}
        onPointerOut={onUnhover}
      >
        <sphereGeometry args={[0.05, 32, 32]} />
        <meshBasicMaterial color={marker.color} />
      </mesh>

      {/* Ring effect when hovered */}
      {isHovered && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.12, 0.15, 32]} />
          <meshBasicMaterial color={marker.color} transparent opacity={0.5} />
        </mesh>
      )}

      {/* Tooltip label */}
      <Html
        position={[0, 0.2, 0]}
        center
        distanceFactor={10}
        style={{
          pointerEvents: "none",
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      >
        <div className="marker-tooltip" style={{ borderColor: marker.color }}>
          <div className="tooltip-title" style={{ color: marker.color }}>
            {marker.name}
          </div>
          <div className="tooltip-hint">Click để xem chi tiết</div>
        </div>
      </Html>
    </group>
  );
}
