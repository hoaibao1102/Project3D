import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense, useState, useRef } from "react";
import { CarModel } from "./components/3D/Car.jsx";
import { Environment as EnvironmentModel } from "./components/3D/Environment.jsx";
import { CameraMove } from "./components/3D/CameraMove.jsx";
import { LoadingScreen } from "./components/UI/LoadingScreen.jsx";
import { ViewControls } from "./components/UI/ViewControls.jsx";
import { InfoPanel } from "./components/UI/InfoPanel.jsx";
import { CAMERA_VIEWS } from "./config/cameraViews.js";

export default function App() {
  const [autoRotate, setAutoRotate] = useState(true);
  const [currentViewKey, setCurrentViewKey] = useState("exterior");
  const [selectedMarker, setSelectedMarker] = useState(null);
  const controlsRef = useRef();

  const handleViewChange = (viewKey) => {
    setAutoRotate(false);
    setCurrentViewKey(viewKey);
  };

  const handleMarkerClick = (marker) => {
    setSelectedMarker(marker);
    setAutoRotate(false);
    setCurrentViewKey("custom");
  };

  const handleToggleRotate = () => {
    setAutoRotate(!autoRotate);
  };

  const handleClosePanel = () => {
    setSelectedMarker(null);
  };

  const currentView =
    currentViewKey === "custom" && selectedMarker
      ? {
          position: selectedMarker.cameraPosition,
          target: selectedMarker.position,
        }
      : CAMERA_VIEWS[currentViewKey];

  return (
    <>
      <Canvas
        shadows
        camera={{ position: [0, 4, 8], fov: 45 }}
        style={{ width: "100vw", height: "100vh", display: "block" }}
      >
        <Suspense fallback={<LoadingScreen />}>
          {/* Lighting */}
          <Environment preset="dawn" background backgroundBlurriness={0.2} />
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} castShadow intensity={0.5} />
          {/* <axesHelper args={[5]} />
        <gridHelper args={[10, 10]} /> */}
          <ambientLight />

          {/* Background Environment */}
          <EnvironmentModel
            positions={[
              [0, -2, 0],
              [0, -2, 205],
              [0, -2, -205],
            ]}
            scale={5}
          />

          {/* Camera Animation */}
          <CameraMove
            view={currentView}
            controlsRef={controlsRef}
            animate={true}
            duration={1}
          />

          {/* Car Model with Markers */}
          <CarModel onMarkerClick={handleMarkerClick} />

          {/* Orbit Controls */}
          <OrbitControls
            ref={controlsRef}
            target={[0, 1, 0]}
            autoRotate={autoRotate}
            autoRotateSpeed={1}
            enablePan={false}
            maxPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>

      {/* UI Controls */}
      <ViewControls
        currentView={currentViewKey}
        onViewChange={handleViewChange}
        autoRotate={autoRotate}
        onToggleRotate={handleToggleRotate}
      />

      {/* Info Panel */}
      {selectedMarker && (
        <InfoPanel selectedMarker={selectedMarker} onClose={handleClosePanel} />
      )}
    </>
  );
}
