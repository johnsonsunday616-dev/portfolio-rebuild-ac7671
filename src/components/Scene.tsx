import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { ExtrudeGeometry, Group, Shape } from 'three';
import type { FigureKind } from './Figures';

function ObjectShape({ kind }: { kind: FigureKind }) {
  const group = useRef<Group>(null);
  const geometry = useMemo(() => {
    const shape = new Shape();
    if (kind === 'play') { shape.moveTo(-.38, -.6); shape.lineTo(.67, 0); shape.lineTo(-.38, .6); shape.closePath(); }
    else if (kind === 'heart') {
      shape.moveTo(0, -.55); shape.bezierCurveTo(-1, 0, -.7, .8, 0, .35); shape.bezierCurveTo(.7, .8, 1, 0, 0, -.55);
    } else if (kind === 'spark') {
      shape.moveTo(0, .72); shape.quadraticCurveTo(.12, .12, .72, 0); shape.quadraticCurveTo(.12, -.12, 0, -.72); shape.quadraticCurveTo(-.12, -.12, -.72, 0); shape.quadraticCurveTo(-.12, .12, 0, .72);
    } else if (kind === 'chat') {
      shape.moveTo(-.62, -.32); shape.quadraticCurveTo(-.68, .22, -.5, .38); shape.quadraticCurveTo(0, .53, .51, .38); shape.quadraticCurveTo(.65, .18, .59, -.24); shape.quadraticCurveTo(.48, -.39, .06, -.38); shape.lineTo(-.37, -.57); shape.lineTo(-.32, -.36); shape.closePath();
    } else {
      const width = kind === 'phone' ? .36 : .57;
      shape.moveTo(-width, -.51); shape.lineTo(width, -.51); shape.quadraticCurveTo(width + .08, -.51, width + .08, -.43); shape.lineTo(width + .08, .48); shape.lineTo(-width, .48); shape.quadraticCurveTo(-width - .08, .48, -width - .08, .38); shape.lineTo(-width - .08, -.42); shape.closePath();
    }
    return new ExtrudeGeometry(shape, { depth: .23, bevelEnabled: true, bevelSize: .10, bevelThickness: .10, bevelSegments: 4, steps: 1 }).center();
  }, [kind]);
  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const time = clock.elapsedTime;
    group.current.rotation.y = Math.sin(time * .7) * .45 + pointer.x * .35;
    group.current.rotation.x = -.16 + Math.sin(time * .8) * .2 - pointer.y * .22;
    group.current.rotation.z = -.12 + Math.sin(time * .6) * .12;
    group.current.position.y = Math.sin(time * .9) * .10;
  });
  const color = { play: '#C6FF3D', heart: '#3DE0D0', chat: '#3DE0D0', clap: '#C6FF3D', phone: '#FF8A3D', spark: '#FF8A3D' }[kind];
  return <group ref={group}><mesh geometry={geometry}><meshPhysicalMaterial color={color} roughness={.24} metalness={.17} clearcoat={.8} /></mesh>
    {kind === 'chat' && [-.22, 0, .22].map(offset => <mesh key={offset} position={[offset, .02, .215]}><sphereGeometry args={[.045, 16, 12]} /><meshStandardMaterial color="#1B0B4D" /></mesh>)}
    {kind === 'phone' && <><mesh position={[0, 0, .215]}><planeGeometry args={[.62, .78]} /><meshStandardMaterial color="#1B0B4D" metalness={.3} roughness={.3} /></mesh><mesh position={[0, .31, .23]}><boxGeometry args={[.17, .028, .015]} /><meshStandardMaterial color="#C6FF3D" /></mesh></>}
    {kind === 'clap' && [-.38, -.13, .13, .38].map(offset => <mesh key={offset} position={[offset, .32, .218]} rotation={[0, 0, -.3]}><boxGeometry args={[.10, .24, .032]} /><meshStandardMaterial color="#1B0B4D" /></mesh>)}
  </group>;
}

export default function Scene({ kind }: { kind: FigureKind }) {
  return <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 3], fov: 37 }} gl={{ alpha: true, antialias: true }}><ambientLight intensity={1.3} /><directionalLight color="#EAE4FF" position={[2, 3, 4]} intensity={2.65} /><directionalLight color="#5B2EFF" position={[-4, -2, 1]} intensity={1.25} /><ObjectShape kind={kind} /></Canvas>;
}
