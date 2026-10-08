import React from 'react'
import "../App.css";
import { Canvas } from "@react-three/fiber";
import {
  PerspectiveCamera,
  Html,
  useProgress,
  Environment,
  Lightformer,
} from "@react-three/drei";
import { EffectComposer, ASCII } from "@react-three/postprocessing";
import useKeysModel from "./Keychains/KeyLoader.jsx";
import { EightBallKey } from "./Keychains/EightBallKey.jsx";

function OtherProjects() {
  const { nodes, materials } = useKeysModel();

  return (
    <div className="mx-width relative z-50">
        <section
        className="relative text-secondary h-screen flex flex-wrap justify-center"
        id="home"
        >
        {/* <Header /> */}
        <Canvas
            style={{
            position: "relative",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            overflow: "hidden",
            }}
        >
            {/* <Suspense fallback={<Loader />}> */}
            <Common />
            <EightBallKey nodes={nodes} materials={materials} />
            <PerspectiveCamera makeDefault position={[0, 0, 15]} />
            {/* <EffectComposer>
                <ASCII
                    font="arial"
                    characters=".:,'-^=*#/{}()."
                    fontSize={62}
                    cellSize={7}
                    color="#6698f2"
                    invert={true}
                />
            </EffectComposer> */}
        </Canvas>
        </section>
    </div>
  )
}

function Common({ color }) {
  return (
    <>
      {color && <color attach="background" args={[color]} />}
      <ambientLight intensity={0.2} />
      <directionalLight intensity={1} />
      <Environment
        files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/blue_photo_studio_1k.hdr"
        resolution={512}
      >
        <group rotation={[0, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={10}
            position={[0, 10, -10]}
            scale={20}
            onUpdate={(self) => self.lookAt(0, 0, 0)}
          />
          <Lightformer
            intensity={0.1}
            onUpdate={(self) => self.lookAt(0, 0, 0)}
            position={[-5, 1, -1]}
            rotation-y={Math.PI / 2}
            scale={[50, 10, 1]}
          />
          <Lightformer
            intensity={0.1}
            onUpdate={(self) => self.lookAt(0, 0, 0)}
            position={[10, 1, 0]}
            rotation-y={-Math.PI / 2}
            scale={[50, 10, 1]}
          />
          <Lightformer
            color="gray"
            intensity={0.4}
            onUpdate={(self) => self.lookAt(0, 0, 0)}
            position={[0, 1, 0]}
            scale={[10, 100, 1]}
          />
        </group>
      </Environment>
    </>
  );
}

export default OtherProjects