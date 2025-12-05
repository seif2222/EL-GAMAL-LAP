import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

const Visualizer: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [step, setStep] = useState(0);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Animation Step Descriptions
  const steps = [
    { title: "Idle", desc: "System Ready. Waiting for input." },
    { title: "Key Generation", desc: "Alice (Red) generates Private X and Public Y." },
    { title: "Encryption", desc: "Bob (Blue) uses Public Y + Random K to mask Message M." },
    { title: "Transmission", desc: "Ciphertext (C1, C2) travels across the channel." },
    { title: "Decryption", desc: "Alice uses Private X to remove the mask and recover M." }
  ];

  const startRecording = () => {
    if (!canvasRef.current) return;
    const stream = canvasRef.current.captureStream(30); // 30 FPS
    const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
    
    mediaRecorderRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'elgamal-visualization.webm';
      a.click();
      URL.revokeObjectURL(url);
    };

    recorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  useEffect(() => {
    if (!mountRef.current) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a); // Match slate-900
    scene.fog = new THREE.Fog(0x0f172a, 10, 50);

    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 15;
    camera.position.y = 5;
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement);
    canvasRef.current = renderer.domElement;

    // LIGHTS
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xdc2626, 2, 50); // Red light
    pointLight.position.set(0, 10, 5);
    scene.add(pointLight);

    // OBJECTS
    // 1. Alice (Receiver/Owner of Keys) - Left
    const aliceGeo = new THREE.BoxGeometry(2, 4, 2);
    const aliceMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.2, metalness: 0.8 });
    const alice = new THREE.Mesh(aliceGeo, aliceMat);
    alice.position.x = -8;
    scene.add(alice);

    // 2. Bob (Sender) - Right
    const bobGeo = new THREE.BoxGeometry(2, 4, 2);
    const bobMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.2, metalness: 0.8 });
    const bob = new THREE.Mesh(bobGeo, bobMat);
    bob.position.x = 8;
    scene.add(bob);

    // 3. Channel/Grid
    const gridHelper = new THREE.GridHelper(30, 30, 0x334155, 0x1e293b);
    scene.add(gridHelper);

    // 4. Message/Packet
    const pktGeo = new THREE.SphereGeometry(0.8, 32, 32);
    const pktMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.5 });
    const packet = new THREE.Mesh(pktGeo, pktMat);
    packet.position.set(8, 2, 0); // Starts at Bob
    packet.visible = false;
    scene.add(packet);

    // 5. Key Orb (Public Key)
    const keyGeo = new THREE.IcosahedronGeometry(1, 0);
    const keyMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, wireframe: true });
    const keyOrb = new THREE.Mesh(keyGeo, keyMat);
    keyOrb.position.set(-8, 4, 0);
    keyOrb.visible = false;
    scene.add(keyOrb);

    // ANIMATION LOOP
    let frameId: number;
    let time = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      time += 0.01;

      // Bob & Alice idle breath
      alice.position.y = Math.sin(time) * 0.2 + 2;
      bob.position.y = Math.cos(time) * 0.2 + 2;

      // Key Rotation
      keyOrb.rotation.x += 0.01;
      keyOrb.rotation.y += 0.02;

      // Logic based on STEP
      if (step === 0) {
          // Idle
          packet.visible = false;
          keyOrb.visible = false;
      } 
      else if (step === 1) {
          // KeyGen
          keyOrb.visible = true;
          keyOrb.position.set(-8, 5, 0);
          keyOrb.scale.setScalar(1 + Math.sin(time * 3) * 0.1);
      }
      else if (step === 2) {
          // Encrypt
          keyOrb.visible = true;
          // Key moves to Bob
          keyOrb.position.lerp(new THREE.Vector3(8, 5, 0), 0.05);
          packet.visible = true;
          packet.position.set(8, 2, 0);
      }
      else if (step === 3) {
          // Transmission
          packet.visible = true;
          keyOrb.visible = false;
          // Packet moves Bob -> Alice
          const target = new THREE.Vector3(-8, 2, 0);
          if (packet.position.distanceTo(target) > 0.1) {
              packet.position.lerp(target, 0.03);
          } else {
              packet.position.copy(target); // Snap
          }
          packet.rotation.z -= 0.1;
      }
      else if (step === 4) {
          // Decrypt
          packet.visible = true;
          packet.position.set(-8, 2, 0);
          // Pulse effect
          packet.scale.setScalar(1 + Math.sin(time * 10) * 0.2);
          if (Math.sin(time * 10) > 0.8) {
              packet.material.emissive.setHex(0xffffff);
          } else {
              packet.material.emissive.setHex(0x059669);
          }
      }

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(frameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [step]); 

  return (
    <div className="flex flex-col h-full">
      <div className="bg-surface p-4 border-b border-slate-700 flex justify-between items-center z-10 relative">
        <h2 className="text-xl font-bold text-white">3D Process Visualizer</h2>
        <div className="flex gap-4">
             <div className="flex gap-2">
                <button 
                    onClick={() => setStep(Math.max(0, step - 1))}
                    className="px-4 py-2 bg-slate-700 rounded hover:bg-slate-600 disabled:opacity-50"
                    disabled={step === 0}
                >
                    Prev
                </button>
                <span className="px-4 py-2 bg-slate-900 rounded font-mono border border-slate-700 min-w-[150px] text-center">
                    {steps[step].title}
                </span>
                <button 
                    onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
                    className="px-4 py-2 bg-primary rounded hover:bg-primaryHover disabled:opacity-50"
                    disabled={step === steps.length - 1}
                >
                    Next
                </button>
             </div>
             
             <button
               onClick={recording ? stopRecording : startRecording}
               className={`flex items-center gap-2 px-4 py-2 rounded font-bold border ${recording ? 'bg-red-900 border-red-500 text-red-200 animate-pulse' : 'bg-slate-800 border-slate-600 hover:bg-slate-700'}`}
             >
                <div className={`w-3 h-3 rounded-full ${recording ? 'bg-red-500' : 'bg-slate-400'}`}></div>
                {recording ? 'Stop REC' : 'Export Video'}
             </button>
        </div>
      </div>
      
      {/* 3D Canvas Container */}
      <div className="flex-1 relative bg-black" ref={mountRef}>
         <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur p-4 rounded-lg border-l-4 border-primary max-w-2xl mx-auto pointer-events-none select-none">
            <p className="text-lg text-white font-medium">{steps[step].desc}</p>
         </div>
      </div>
    </div>
  );
};

export default Visualizer;
