import React from 'react'
import "../App.css";
import { Canvas } from "@react-three/fiber";
import KeysTry from "./KeysTry.jsx";
import {  Suspense } from "react";
import {
  PerspectiveCamera,
  Html,
  useProgress,
  Environment,
  Lightformer,
  OrbitControls,
  SoftShadows,
  OrthographicCamera
} from "@react-three/drei";
import { EffectComposer,Pixelation } from '@react-three/postprocessing'

function HomePage() {

    function Loader() {
        const { progress } = useProgress();
        return (
            <Html center>
                <div style={{ color: "#B3CBF6" }}>Loading {progress.toFixed(0)}%</div>
            </Html>
        );
    }
  return (
   <div className="bg-primary absolute inset-0 w-full h-full block">
        {/* <Header /> */}
        <Canvas className='' shadows>
          {/* <Perf position="bottom-left" /> */}
          <Suspense fallback={<Loader />}>
            <PerspectiveCamera position={[0,0,0]}>
              {/* <Common /> */}
              <KeysTry position={[0, -6, -5]} rotation={[0, 0, 0]}/>
            </PerspectiveCamera>
              <ambientLight intensity={0.5 * Math.PI}/>
              <mesh rotation={[-0.5 * Math.PI, 0, 0]} position={[-3, -4, -6]} receiveShadow>
                <planeGeometry args={[30, 15, 2, 2]} />
                {/* <meshBasicMaterial color={"red"} /> */}
                <shadowMaterial transparent opacity={0.5} color={"#2c7da0"}/>
              </mesh>
              <SoftShadows size={70} samples={16} />
              <spotLight position={[50, 50, -30]} decay={0} intensity={Math.PI} />
              <pointLight position={[-10, -10, -10]} color="white" decay={0} intensity={10 * Math.PI}/>
              <pointLight position={[0, -5, 5]} decay={0} intensity={0.5 * Math.PI} />
              <directionalLight position={[-1, 2, 1]} color="white" decay={0} intensity={2 * Math.PI} castShadow
                shadow-mapSize={[1080, 1080]}  // higher = sharper shadows
                shadow-camera-near={0.5}
                shadow-camera-far={50}
                shadow-camera-left={-10}
                shadow-camera-right={10}
                shadow-camera-top={10}
                shadow-camera-bottom={-10}
                />
                <EffectComposer>
                    <Pixelation
                        granularity={3} // pixel granularity
                    />
                </EffectComposer>
          </Suspense>
        </Canvas>
    </div>
  )
}


export default HomePage