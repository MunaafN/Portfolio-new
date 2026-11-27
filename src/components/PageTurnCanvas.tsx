import React from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CurvedPageMesh } from './CurvedPageMesh';

export interface ActiveTurnItem {
  id: string;
  sheetIndex: number; // 0: Spread1->2, 1: Spread2->3, 2: Spread3->4
  frontTexture: THREE.Texture;
  backTexture: THREE.Texture;
  progressRef: React.MutableRefObject<number>;
  zOffset: number;
}

interface PageTurnCanvasProps {
  turns: ActiveTurnItem[];
  visible: boolean;
}

const PAGE_HEIGHT = 4.0;
const PAGE_WIDTH = PAGE_HEIGHT * (8 / 10.5);
const FOV = 35;
const CAMERA_Z = PAGE_HEIGHT / (2 * Math.tan((FOV * Math.PI) / 360));

/**
 * Permanently mounted WebGL Canvas while the folder is open so there is
 * zero WebGL context creation or shader compilation delay on click/hover.
 */
export const PageTurnCanvas: React.FC<PageTurnCanvasProps> = ({
  turns,
  visible,
}) => {
  return (
    <div
      className={`pointer-events-none [&_*]:pointer-events-none absolute inset-y-2 inset-x-2 z-30 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Canvas
        style={{ pointerEvents: 'none' }}
        camera={{ position: [0, 0, CAMERA_Z], fov: FOV, near: 0.1, far: 50 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 1.5]}
        frameloop={visible && turns.length > 0 ? 'always' : 'demand'}
      >
        {turns.map((turn) => (
          <CurvedPageMesh
            key={turn.id}
            width={PAGE_WIDTH}
            height={PAGE_HEIGHT}
            frontTexture={turn.frontTexture}
            backTexture={turn.backTexture}
            progressRef={turn.progressRef}
            zOffset={turn.zOffset}
            curlStrength={0.44}
          />
        ))}
      </Canvas>
    </div>
  );
};
