import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface FloatingBit {
  id: number;
  text: string;
  x: number;
  y: number;
  scale: number;
  duration: number;
  opacity: number;
}

interface DataPacket {
  id: number;
  direction: 'h' | 'v';
  position: number; // percentage coordinate
  delay: number;
}

export default function TechBackground() {
  const [bits, setBits] = useState<FloatingBit[]>([]);
  const [packets, setPackets] = useState<DataPacket[]>([]);

  useEffect(() => {
    // Generate scattered code particles & floating bits representing an IT environment
    const codeTokens = [
      '01', '10', '{...}', '=>', 'function()', 'const', 'db.connect()', 
      'SSL_AES256', 'HTTP/3', 'JSON', 'API', 'import', 'npm run build',
      '<JSX>', 'async/await', '[]', 'null', 'TRUE'
    ];

    const generatedBits = Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      text: codeTokens[Math.floor(Math.random() * codeTokens.length)],
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      scale: 0.7 + Math.random() * 0.5,
      duration: 15 + Math.random() * 25,
      opacity: 0.04 + Math.random() * 0.08
    }));

    setBits(generatedBits);

    // Generate tracks for horizontal & vertical data flow pulses
    const generatedPackets = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      direction: i % 2 === 0 ? 'h' : 'v' as 'h' | 'v',
      position: 10 + Math.random() * 80, // Track coordinate
      delay: Math.random() * 10
    }));

    setPackets(generatedPackets);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#070a13]" id="tech-bg-container">
      {/* 1. Deep space color gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-900/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-blue-900/10 rounded-full blur-[180px]" />
      <div className="absolute top-[40%] left-[50%] w-[40%] h-[40%] bg-emerald-950/5 rounded-full blur-[130px] -translate-x-1/2" />

      {/* 2. Precision Cybernetic Orthogonal Grid */}
      <div 
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(99, 102, 241, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px'
        }}
      />
      
      {/* 3. Subtler helper grid dots */}
      <div 
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: 'radial-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* 4. Moving Data Packet Pulses running along the grid tracks */}
      {packets.map((pkt) => (
        <div key={pkt.id} className="absolute inset-0 overflow-hidden">
          {pkt.direction === 'h' ? (
            // Horizontal Track & Pulse
            <div 
              className="absolute w-full h-[1px] bg-indigo-500/[0.01]"
              style={{ top: `${pkt.position}%` }}
            >
              <motion.div
                className="w-24 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_8px_rgba(34,211,238,0.6)]"
                initial={{ left: '-15%' }}
                animate={{ left: '115%' }}
                transition={{
                  duration: 6 + Math.random() * 4,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: pkt.delay
                }}
                style={{ position: 'absolute' }}
              />
            </div>
          ) : (
            // Vertical Track & Pulse
            <div 
              className="absolute h-full w-[1px] bg-indigo-500/[0.01]"
              style={{ left: `${pkt.position}%` }}
            >
              <motion.div
                className="h-24 w-[2px] bg-gradient-to-b from-transparent via-blue-400 to-transparent shadow-[0_0_8px_rgba(96,165,250,0.6)]"
                initial={{ top: '-15%' }}
                animate={{ top: '115%' }}
                transition={{
                  duration: 8 + Math.random() * 4,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: pkt.delay
                }}
                style={{ position: 'absolute' }}
              />
            </div>
          )}
        </div>
      ))}

      {/* 5. Drifting code blocks & symbols */}
      {bits.map((bit) => (
        <motion.div
          key={bit.id}
          className="absolute font-mono text-xs select-none text-indigo-300 font-bold"
          style={{
            left: `${bit.x}%`,
            top: `${bit.y}%`,
            scale: bit.scale,
            opacity: bit.opacity,
          }}
          animate={{
            y: ['0px', '-40px', '0px'],
            opacity: [bit.opacity, bit.opacity * 2.5, bit.opacity],
          }}
          transition={{
            duration: bit.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {bit.text}
        </motion.div>
      ))}

      {/* 6. Glowing subtle light rays traveling */}
      <div 
        className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-indigo-500/10 to-transparent" 
        style={{ transform: 'skewX(-20deg)' }}
      />
      <div 
        className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent" 
        style={{ transform: 'skewX(-20deg)' }}
      />
    </div>
  );
}
