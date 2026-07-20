import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { Sparkles, BrainCircuit, ShieldCheck, Activity } from 'lucide-react';
import LucideIcon from './LucideIcon';

export default function AICore3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Create Scene
    const scene = new THREE.Scene();

    // 2. Create Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 15;

    // 3. Create WebGL Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      console.warn('WebGL is not supported or context creation failed. Fallback to animated vectors.', e);
      setWebglSupported(false);
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Group to hold all 3D components for easy rotation & parallax
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // --- Procedural Glowing Particle Texture Helpers ---
    const createCircularGlowTexture = (colorHex: string) => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.25, colorHex);
        gradient.addColorStop(0.6, colorHex + '33'); // Fade out
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(canvas);
    };

    // Textures with brand colors
    const orangeTexture = createCircularGlowTexture('#FF4F18');
    const limeTexture = createCircularGlowTexture('#BEF264');
    const purpleTexture = createCircularGlowTexture('#D946EF');
    const whiteTexture = createCircularGlowTexture('#ffffff');

    // 4. Create the Rotating 3D Neural Core Sphere
    const coreCount = 120;
    const coreGeometry = new THREE.BufferGeometry();
    const corePositions = new Float32Array(coreCount * 3);
    const coreColors = new Float32Array(coreCount * 3);
    
    const colorOrange = new THREE.Color('#FF4F18');
    const colorLime = new THREE.Color('#BEF264');
    const colorPurple = new THREE.Color('#140F19');

    // Distribute points in a spherical shell
    for (let i = 0; i < coreCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 4.2 + Math.random() * 0.8; // Radius between 4.2 and 5

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      corePositions[i * 3] = x;
      corePositions[i * 3 + 1] = y;
      corePositions[i * 3 + 2] = z;

      // Assign random color weights based on brand identity
      const rand = Math.random();
      let selectedColor = colorOrange;
      if (rand > 0.6) selectedColor = colorLime;
      else if (rand < 0.2) selectedColor = new THREE.Color('#1d4ed8'); // Blue element

      coreColors[i * 3] = selectedColor.r;
      coreColors[i * 3 + 1] = selectedColor.g;
      coreColors[i * 3 + 2] = selectedColor.b;
    }

    coreGeometry.setAttribute('position', new THREE.BufferAttribute(corePositions, 3));
    coreGeometry.setAttribute('color', new THREE.BufferAttribute(coreColors, 3));

    // Neural Core Particles Material
    const coreMaterial = new THREE.PointsMaterial({
      size: 0.55,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const corePoints = new THREE.Points(coreGeometry, coreMaterial);
    mainGroup.add(corePoints);

    // 5. Connect core particles with thin neural lines
    const lineIndices: number[] = [];
    // Connect points that are close to each other
    for (let i = 0; i < coreCount; i++) {
      let connections = 0;
      const p1 = new THREE.Vector3(
        corePositions[i * 3],
        corePositions[i * 3 + 1],
        corePositions[i * 3 + 2]
      );

      for (let j = i + 1; j < coreCount; j++) {
        if (connections >= 3) break; // Limit connections per node

        const p2 = new THREE.Vector3(
          corePositions[j * 3],
          corePositions[j * 3 + 1],
          corePositions[j * 3 + 2]
        );

        if (p1.distanceTo(p2) < 2.5) {
          lineIndices.push(i, j);
          connections++;
        }
      }
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(corePositions, 3));
    lineGeometry.setIndex(lineIndices);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x140f19,
      transparent: true,
      opacity: 0.18,
      blending: THREE.NormalBlending,
    });

    const neuralLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    mainGroup.add(neuralLines);

    // 6. Holographic Orbital Rings (Data Streams)
    const ringCount = 3;
    const ringGroups: THREE.Group[] = [];
    const ringColors = ['#FF4F18', '#BEF264', '#D946EF'];

    for (let r = 0; r < ringCount; r++) {
      const ringGroup = new THREE.Group();
      
      // Rotate rings at beautiful offset angles
      if (r === 0) ringGroup.rotation.set(Math.PI / 4, Math.PI / 6, 0);
      if (r === 1) ringGroup.rotation.set(-Math.PI / 3, Math.PI / 4, Math.PI / 2);
      if (r === 2) ringGroup.rotation.set(Math.PI / 2, -Math.PI / 8, -Math.PI / 4);

      const ptsCount = 80;
      const ringGeom = new THREE.BufferGeometry();
      const ringPositions = new Float32Array(ptsCount * 3);
      const ringRadius = 6.2 + r * 1.1;

      for (let i = 0; i < ptsCount; i++) {
        const angle = (i / ptsCount) * Math.PI * 2;
        ringPositions[i * 3] = ringRadius * Math.cos(angle);
        ringPositions[i * 3 + 1] = ringRadius * Math.sin(angle);
        ringPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.15; // Subtle variance
      }

      ringGeom.setAttribute('position', new THREE.BufferAttribute(ringPositions, 3));

      const ringTex = r === 0 ? orangeTexture : r === 1 ? limeTexture : purpleTexture;
      const ringMat = new THREE.PointsMaterial({
        size: 0.35,
        map: ringTex,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const ringPoints = new THREE.Points(ringGeom, ringMat);
      ringGroup.add(ringPoints);

      // Add a fine line for the orbit ring path itself
      const pathIndices: number[] = [];
      for (let i = 0; i < ptsCount; i++) {
        pathIndices.push(i, (i + 1) % ptsCount);
      }
      const orbitPathGeom = new THREE.BufferGeometry();
      orbitPathGeom.setAttribute('position', new THREE.BufferAttribute(ringPositions, 3));
      orbitPathGeom.setIndex(pathIndices);

      const orbitPathMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(ringColors[r]),
        transparent: true,
        opacity: 0.08,
      });
      const orbitLine = new THREE.LineSegments(orbitPathGeom, orbitPathMat);
      ringGroup.add(orbitLine);

      mainGroup.add(ringGroup);
      ringGroups.push(ringGroup);
    }

    // 7. Ambient Twinkling Floating Particles Background (Starfield/Grid feel)
    const starCount = 180;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 45;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 45;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 15 - 5;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 0.18,
      color: 0x140f19,
      transparent: true,
      opacity: 0.25,
    });

    const starPoints = new THREE.Points(starGeometry, starMaterial);
    scene.add(starPoints);

    // 8. Custom Interactive Mouse-Based Parallax Setup
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      
      targetX = x * 4.5;
      targetY = -y * 4.5;

      setMousePos({ x: x * 20, y: -y * 20 });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 9. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Smooth camera interpolation based on mouse movement (Parallax)
      mainGroup.position.x += (targetX - mainGroup.position.x) * 0.08;
      mainGroup.position.y += (targetY - mainGroup.position.y) * 0.08;

      // Base rotations
      const rotationSpeedFactor = isHovered ? 2.2 : 1.0;
      corePoints.rotation.y += 0.002 * rotationSpeedFactor;
      corePoints.rotation.x += 0.001 * rotationSpeedFactor;
      neuralLines.rotation.copy(corePoints.rotation);

      // Rotate orbital rings in different directions
      ringGroups[0].rotation.z += 0.004 * rotationSpeedFactor;
      ringGroups[1].rotation.z -= 0.003 * rotationSpeedFactor;
      ringGroups[2].rotation.z += 0.002 * rotationSpeedFactor;

      // Volumetric "Energy Breathing" pulse effect
      const scaleVal = 1 + Math.sin(time * 1.5) * 0.04;
      corePoints.scale.set(scaleVal, scaleVal, scaleVal);
      neuralLines.scale.set(scaleVal, scaleVal, scaleVal);

      // Soft twinkling effect for stars
      starPoints.rotation.y += 0.0002;

      renderer.render(scene, camera);
    };

    animate();

    // 10. Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(containerRef.current);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (renderer) {
        if (containerRef.current && renderer.domElement) {
          try {
            containerRef.current.removeChild(renderer.domElement);
          } catch (e) {}
        }
        // Dispose Geometries and Materials
        coreGeometry.dispose();
        coreMaterial.dispose();
        lineGeometry.dispose();
        lineMaterial.dispose();
        starGeometry.dispose();
        starMaterial.dispose();
        orangeTexture.dispose();
        limeTexture.dispose();
        purpleTexture.dispose();
        whiteTexture.dispose();
        renderer.dispose();
      }
    };
  }, [isHovered]);

  return (
    <div 
      className="relative w-full h-full cursor-grab active:cursor-grabbing"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
    >
      {/* 3D Canvas or SVG fallback */}
      {!webglSupported ? (
        <div className="absolute inset-0 z-0 flex items-center justify-center bg-gradient-to-tr from-white to-[#FAF9F6] opacity-90 overflow-hidden">
          {/* Animated concentric circles */}
          <div className="relative w-72 h-72 flex items-center justify-center">
            {/* Pulsing glow filters */}
            <div className="absolute inset-0 rounded-full bg-[#FF4F18]/5 blur-2xl animate-pulse" />
            
            {/* Outer dotted ring */}
            <svg className="absolute w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" stroke="#FF4F18" strokeWidth="0.5" strokeDasharray="3 5" fill="none" opacity="0.3" className="origin-center animate-spin" style={{ animationDuration: '40s' }} />
              <circle cx="50" cy="50" r="35" stroke="#D946EF" strokeWidth="0.5" strokeDasharray="1 8" fill="none" opacity="0.4" className="origin-center animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
            </svg>

            {/* Middle ring with rotating dots */}
            <svg className="absolute w-[80%] h-[80%]" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="#BEF264" strokeWidth="0.75" strokeDasharray="5 15" fill="none" opacity="0.5" className="origin-center animate-spin" style={{ animationDuration: '25s' }} />
              <circle cx="90" cy="50" r="2.5" fill="#FF4F18" />
              <circle cx="10" cy="50" r="2.5" fill="#D946EF" />
              <circle cx="50" cy="90" r="3" fill="#BEF264" />
              <circle cx="50" cy="10" r="2" fill="#140F19" />
            </svg>

            {/* Inner connected neural nodes SVG */}
            <svg className="absolute w-[60%] h-[60%] animate-pulse" viewBox="0 0 100 100" style={{ animationDuration: '6s' }}>
              <line x1="50" y1="50" x2="30" y2="30" stroke="#140F19" strokeWidth="0.5" opacity="0.2" />
              <line x1="50" y1="50" x2="70" y2="30" stroke="#140F19" strokeWidth="0.5" opacity="0.2" />
              <line x1="50" y1="50" x2="50" y2="80" stroke="#140F19" strokeWidth="0.5" opacity="0.2" />
              <line x1="30" y1="30" x2="70" y2="30" stroke="#140F19" strokeWidth="0.5" opacity="0.15" />
              <line x1="30" y1="30" x2="50" y2="80" stroke="#140F19" strokeWidth="0.5" opacity="0.15" />
              <line x1="70" y1="30" x2="50" y2="80" stroke="#140F19" strokeWidth="0.5" opacity="0.15" />
              
              <circle cx="50" cy="50" r="8" fill="#FF4F18" opacity="0.9" />
              
              <circle cx="30" cy="30" r="5" fill="#BEF264" />
              <circle cx="70" cy="30" r="5" fill="#D946EF" />
              <circle cx="50" cy="80" r="6" fill="#140F19" />
            </svg>
          </div>
        </div>
      ) : (
        /* 3D Canvas Container */
        <div 
          ref={containerRef} 
          className="w-full h-full absolute inset-0 z-0 opacity-80"
          id="neural-core-webgl-canvas"
        />
      )}

      {/* Floating Holographic UI Overlay 1 */}
      <motion.div 
        animate={{ 
          x: mousePos.x * 0.5, 
          y: mousePos.y * 0.5 
        }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        className="absolute top-6 left-6 z-20 bg-white/80 backdrop-blur-md border border-[#140F19]/10 rounded-2xl py-3 px-4 shadow-[0_8px_30px_rgb(20,15,25,0.03)] flex items-center space-x-2.5 max-w-[280px]"
        id="holo-ui-card-1"
      >
        <div className="w-7 h-7 rounded-full bg-[#FF4F18]/10 flex items-center justify-center shrink-0">
          <LucideIcon name="BrainCircuit" className="w-4 h-4 text-[#FF4F18]" size={16} />
        </div>
        <div>
          <div className="text-[9px] font-extrabold uppercase text-[#FF4F18] tracking-wider leading-none mb-0.5">Zentrix AI Agency</div>
          <div className="text-[10px] font-black text-[#140F19] uppercase tracking-tight leading-tight whitespace-normal break-words max-w-[150px] sm:max-w-[180px]">
            Premium Neural Network Orchestrator
          </div>
        </div>
      </motion.div>

      {/* Floating Holographic UI Overlay 2 */}
      <motion.div 
        animate={{ 
          x: -mousePos.x * 0.4, 
          y: -mousePos.y * 0.4 
        }}
        transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        className="absolute bottom-6 right-6 z-20 bg-[#140F19] text-white rounded-2xl py-3 px-4 shadow-xl flex items-center space-x-2.5 border border-white/5"
        id="holo-ui-card-2"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#BEF264] animate-ping shrink-0" />
        <div className="text-left">
          <div className="text-[9px] font-bold text-white/40 tracking-widest uppercase">Zentrix Engine</div>
          <div className="text-xs font-black font-mono text-[#BEF264] tracking-wider">+3.4K BLUEPRINTS</div>
        </div>
      </motion.div>

      {/* Floating Holographic UI Overlay 3 (Glow Ring & Metrics) */}
      <motion.div 
        animate={{ 
          x: mousePos.x * 0.3, 
          y: -mousePos.y * 0.3 
        }}
        transition={{ type: 'spring', stiffness: 70, damping: 20 }}
        className="absolute top-6 right-6 z-20 flex space-x-1.5 bg-white/40 backdrop-blur-sm p-1.5 rounded-full border border-white/20 shadow-sm"
        id="holo-dots"
      >
        <span className="w-5 h-5 rounded-full bg-[#BEF264] flex items-center justify-center text-[9px] shadow-sm font-bold">●</span>
        <span className="w-5 h-5 rounded-full bg-[#FF4F18] flex items-center justify-center text-[9px] text-white font-bold">⚡</span>
        <span className="w-5 h-5 rounded-full bg-[#D946EF] flex items-center justify-center text-[9px] text-white font-mono font-bold">↗</span>
      </motion.div>

      {/* Futuristic Center Grid Floor Line Overlay (Very subtle) */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none bg-gradient-to-t from-[#FAF9F6] to-transparent opacity-60 z-10" />
    </div>
  );
}
