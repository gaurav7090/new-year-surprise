import React, { useEffect, useRef, useState } from 'react';

const Fireworks = ({ onClose }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const heartsRef = useRef([]);
  const animationRef = useRef(null);
  const [showHearts, setShowHearts] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas to full screen
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Enhanced particle class
    class Particle {
      constructor(x, y, color, isExplosion = true, shape = 'circle') {
        this.x = x;
        this.y = y;
        this.color = color;
        this.shape = shape;
        this.size = Math.random() * 4 + 1;
        this.speed = Math.random() * 5 + 2;
        this.velocity = {
          x: (Math.random() - 0.5) * (isExplosion ? 8 : 0.5),
          y: (Math.random() - 0.5) * (isExplosion ? 8 : 0.5)
        };
        this.gravity = isExplosion ? 0.05 : 0.02;
        this.friction = 0.97;
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.01;
        this.flicker = Math.random() * 0.05;
        this.trail = [];
        this.maxTrail = 5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
      }

      update() {
        // Apply gravity
        this.velocity.y += this.gravity;
        
        // Apply friction
        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;
        
        // Update position
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        
        // Update rotation
        this.rotation += this.rotationSpeed;
        
        // Store trail position
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.maxTrail) {
          this.trail.shift();
        }
        
        // Decay alpha with flicker effect
        this.alpha -= this.decay;
        this.alpha = Math.max(0, this.alpha - Math.random() * this.flicker);
      }

      draw() {
        ctx.save();
        
        // Draw particle trail
        if (this.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(this.trail[0].x, this.trail[0].y);
          for (let i = 1; i < this.trail.length; i++) {
            const point = this.trail[i];
            const alpha = (i / this.trail.length) * this.alpha * 0.5;
            ctx.strokeStyle = this.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba');
            ctx.lineWidth = this.size * 0.5;
            ctx.lineTo(point.x, point.y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
          }
        }

        // Draw particle glow
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size * 2
        );
        gradient.addColorStop(0, this.color.replace(')', `, ${this.alpha})`).replace('rgb', 'rgba'));
        gradient.addColorStop(1, this.color.replace(')', `, 0)`).replace('rgb', 'rgba'));
        
        ctx.fillStyle = gradient;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        if (this.shape === 'heart') {
          // Draw heart shape with improved rendering
          ctx.beginPath();
          const heartSize = this.size * 1.5;
          
          // Draw using parametric equation for heart
          const points = [];
          for (let t = 0; t <= Math.PI * 2; t += 0.05) {
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
            points.push({ x: x * heartSize / 16, y: y * heartSize / 16 });
          }
          
          // Create smooth heart path
          ctx.moveTo(points[0].x, points[0].y);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
          }
          ctx.closePath();
          ctx.fill();
          
          // Add heart outline for definition
          ctx.strokeStyle = `rgba(255, 255, 255, ${this.alpha * 0.7})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        } else {
          // Draw circle shape
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      }
    }

    // ❤️ Enhanced Heart Cracker Class
    class HeartCracker {
      constructor(x, y, isSpecial = false) {
        this.x = x;
        this.y = y;
        this.isSpecial = isSpecial; // For special heart crackers
        this.size = Math.random() * (isSpecial ? 25 : 15) + (isSpecial ? 20 : 10);
        this.speed = Math.random() * 3 + 2;
        this.velocity = {
          x: (Math.random() - 0.5) * (isSpecial ? 2 : 4),
          y: -Math.random() * (isSpecial ? 8 : 6) - (isSpecial ? 4 : 3)
        };
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * (isSpecial ? 0.15 : 0.2);
        this.alpha = 1;
        this.decay = isSpecial ? 0.01 : 0.015;
        this.color = `hsl(${Math.random() * 30 + 330}, ${Math.random() * 30 + 70}%, ${Math.random() * 20 + 65}%)`;
        this.pulse = 0;
        this.pulseSpeed = Math.random() * 0.1 + (isSpecial ? 0.08 : 0.05);
        this.floatOffset = Math.random() * Math.PI * 2;
        this.floatSpeed = Math.random() * 0.05 + 0.03;
        this.floatAmplitude = Math.random() * 2 + 1;
        this.trail = [];
        this.maxTrail = 8;
        this.sparkles = [];
        this.hasExploded = false;
        this.explosionTimer = Math.random() * 60 + 30; // Random explosion timing
        this.glowIntensity = 1;
        this.glowSpeed = Math.random() * 0.05 + 0.03;
      }

      update() {
        // Smooth floating motion
        const floatX = Math.sin((Date.now() * 0.001) * this.floatSpeed + this.floatOffset) * this.floatAmplitude;
        
        // Apply gravity with floating effect
        this.velocity.y += 0.08;
        this.x += this.velocity.x + floatX * 0.1;
        this.y += this.velocity.y;
        
        // Update rotation
        this.rotation += this.rotationSpeed;
        
        // Update pulsing glow
        this.pulse += this.pulseSpeed;
        this.glowIntensity = 0.7 + Math.sin(this.pulse) * 0.3;
        
        // Update alpha with slower decay for special hearts
        this.alpha -= this.decay;
        
        // Store trail for smooth ascent effect
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.maxTrail) {
          this.trail.shift();
        }
        
        // Update sparkles
        this.sparkles.forEach((sparkle, index) => {
          sparkle.x += sparkle.vx;
          sparkle.y += sparkle.vy;
          sparkle.alpha -= 0.03;
          if (sparkle.alpha <= 0) {
            this.sparkles.splice(index, 1);
          }
        });
        
        // Randomly add sparkles during ascent
        if (Math.random() < 0.3 && !this.hasExploded) {
          this.sparkles.push({
            x: this.x + (Math.random() - 0.5) * this.size,
            y: this.y + (Math.random() - 0.5) * this.size,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            alpha: Math.random() * 0.5 + 0.5,
            color: `hsl(${Math.random() * 60 + 300}, 100%, 80%)`
          });
        }
        
        // Countdown to explosion
        if (!this.hasExploded) {
          this.explosionTimer--;
          if (this.explosionTimer <= 0 || this.y < canvas.height * 0.3) {
            return false; // Trigger explosion
          }
        }
        
        // Remove if off screen or invisible
        return this.y < canvas.height && this.alpha > 0;
      }

      draw() {
        ctx.save();
        
        // Draw trail with gradient opacity
        if (this.trail.length > 1 && !this.hasExploded) {
          ctx.beginPath();
          ctx.moveTo(this.trail[0].x, this.trail[0].y);
          for (let i = 1; i < this.trail.length; i++) {
            const point = this.trail[i];
            const alpha = (i / this.trail.length) * this.alpha * 0.3;
            ctx.strokeStyle = this.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba');
            ctx.lineWidth = this.size * 0.2;
            ctx.lineTo(point.x, point.y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
          }
        }
        
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        // Draw multiple glow layers for pulsing effect
        const pulseSize = this.size * this.glowIntensity;
        
        // Outer glow
        const outerGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, pulseSize * 1.8);
        outerGradient.addColorStop(0, this.color.replace(')', `, ${this.alpha * 0.3})`).replace('rgb', 'rgba'));
        outerGradient.addColorStop(1, this.color.replace(')', `, 0)`).replace('rgb', 'rgba'));
        
        ctx.fillStyle = outerGradient;
        ctx.beginPath();
        ctx.arc(0, 0, pulseSize * 1.8, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner glow
        const innerGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, pulseSize);
        innerGradient.addColorStop(0, this.color.replace(')', `, ${this.alpha * 0.8})`).replace('rgb', 'rgba'));
        innerGradient.addColorStop(0.7, this.color.replace(')', `, ${this.alpha * 0.4})`).replace('rgb', 'rgba'));
        innerGradient.addColorStop(1, this.color.replace(')', `, 0)`).replace('rgb', 'rgba'));
        
        // Draw beautiful heart shape
        ctx.fillStyle = innerGradient;
        ctx.beginPath();
        
        // Enhanced heart drawing with smoother curves
        const heartScale = pulseSize / 16;
        const detail = 0.05; // Increased detail for smoother hearts
        
        for (let t = 0; t <= Math.PI * 2; t += detail) {
          const x = 16 * Math.pow(Math.sin(t), 3);
          const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
          
          if (t === 0) {
            ctx.moveTo(x * heartScale, y * heartScale);
          } else {
            ctx.lineTo(x * heartScale, y * heartScale);
          }
        }
        
        ctx.closePath();
        ctx.fill();
        
        // Draw heart outline with shimmer effect
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.alpha * (0.5 + Math.sin(this.pulse * 2) * 0.2)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        
        // Draw inner highlight for 3D effect
        if (this.isSpecial) {
          ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha * 0.3})`;
          ctx.beginPath();
          for (let t = Math.PI * 0.3; t <= Math.PI * 1.7; t += detail) {
            const x = 10 * Math.pow(Math.sin(t), 3);
            const y = -(8 * Math.cos(t) - 3 * Math.cos(2*t) - 1 * Math.cos(3*t) - 0.5 * Math.cos(4*t));
            if (t === Math.PI * 0.3) {
              ctx.moveTo(x * heartScale * 0.7, y * heartScale * 0.7);
            } else {
              ctx.lineTo(x * heartScale * 0.7, y * heartScale * 0.7);
            }
          }
          ctx.fill();
        }
        
        // Draw sparkles
        this.sparkles.forEach(sparkle => {
          ctx.save();
          ctx.translate(sparkle.x - this.x, sparkle.y - this.y);
          ctx.fillStyle = sparkle.color.replace(')', `, ${sparkle.alpha})`).replace('rgb', 'rgba');
          ctx.beginPath();
          ctx.arc(0, 0, sparkle.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        
        ctx.restore();
      }

      explode() {
        this.hasExploded = true;
        const heartParticles = [];
        const baseHue = Math.random() * 30 + 330; // Pink/red range
        
        // Create beautiful heart-shaped explosion particles
        for (let i = 0; i < 40; i++) {
          const angle = (i / 40) * Math.PI * 2;
          const speed = Math.random() * 4 + 2;
          
          const particle = new Particle(
            this.x,
            this.y,
            `hsl(${baseHue + Math.random() * 30}, ${Math.random() * 30 + 70}%, ${Math.random() * 20 + 70}%)`,
            true,
            Math.random() > 0.6 ? 'heart' : 'circle' // 40% hearts, 60% circles
          );
          
          particle.velocity.x = Math.cos(angle) * speed;
          particle.velocity.y = Math.sin(angle) * speed;
          particle.size = Math.random() * (this.isSpecial ? 4 : 3) + (this.isSpecial ? 2 : 1);
          particle.rotationSpeed = (Math.random() - 0.5) * 0.2;
          particle.decay = 0.01 + Math.random() * 0.02;
          
          heartParticles.push(particle);
        }
        
        // Create sparkle particles
        for (let i = 0; i < 30; i++) {
          const sparkle = new Particle(
            this.x,
            this.y,
            `hsl(${Math.random() * 60 + 50}, 100%, 80%)`,
            true,
            'circle'
          );
          sparkle.size = Math.random() * 2 + 0.5;
          sparkle.decay = 0.02 + Math.random() * 0.03;
          heartParticles.push(sparkle);
        }
        
        // Create lingering floating mini-hearts
        for (let i = 0; i < 15; i++) {
          const miniHeart = new Particle(
            this.x,
            this.y,
            `hsl(${baseHue}, 100%, 75%)`,
            false,
            'heart'
          );
          miniHeart.size = Math.random() * 2 + 1;
          miniHeart.velocity.x = (Math.random() - 0.5) * 1.5;
          miniHeart.velocity.y = -Math.random() * 2 - 1;
          miniHeart.gravity = 0.02;
          miniHeart.decay = 0.005;
          miniHeart.friction = 0.98;
          heartParticles.push(miniHeart);
        }
        
        return heartParticles;
      }
    }

    // Create a firework launch
    const createFirework = () => {
      const x = Math.random() * canvas.width;
      const y = canvas.height;
      const targetY = Math.random() * canvas.height * 0.4 + canvas.height * 0.1;
      const color = `hsl(${Math.random() * 60 + 300}, 100%, 60%)`;
      
      const ascentParticle = new Particle(x, y, color, false);
      ascentParticle.velocity.y = -Math.random() * 6 - 8;
      ascentParticle.velocity.x = (Math.random() - 0.5) * 2;
      ascentParticle.gravity = 0.1;
      ascentParticle.size = 2;
      ascentParticle.maxTrail = 10;
      
      particlesRef.current.push(ascentParticle);

      // Schedule explosion
      setTimeout(() => {
        const explosionColor = `hsl(${Math.random() * 360}, 100%, ${Math.random() * 30 + 60}%)`;
        for (let i = 0; i < 150; i++) {
          particlesRef.current.push(new Particle(x, targetY, explosionColor));
        }
      }, (y - targetY) / Math.abs(ascentParticle.velocity.y) * 16);
    };

    // Create beautiful heart cracker
    const createHeartCracker = (isSpecial = false) => {
      const x = Math.random() * canvas.width;
      const y = canvas.height + 50;
      heartsRef.current.push(new HeartCracker(x, y, isSpecial));
      
      // Show heart message for special crackers
      if (isSpecial) {
        setShowHearts(true);
        setTimeout(() => setShowHearts(false), 2000);
      }
    };

    // Launch heart crackers in beautiful bursts
    const launchHeartBurst = () => {
      setShowHearts(true);
      
      // Create a beautiful pattern of hearts
      const patterns = [
        // Pattern 1: Flower burst
        () => {
          for (let i = 0; i < 8; i++) {
            setTimeout(() => {
              createHeartCracker(i === 4); // Middle one is special
            }, i * 150);
          }
        },
        // Pattern 2: Spiral
        () => {
          for (let i = 0; i < 12; i++) {
            setTimeout(() => {
              createHeartCracker(i % 4 === 0);
            }, i * 100);
          }
        },
        // Pattern 3: Random shower
        () => {
          for (let i = 0; i < 15; i++) {
            setTimeout(() => {
              createHeartCracker(Math.random() > 0.7);
            }, i * 80);
          }
        }
      ];
      
      // Pick a random pattern
      const pattern = patterns[Math.floor(Math.random() * patterns.length)];
      pattern();
      
      // Hide hearts text after burst
      setTimeout(() => setShowHearts(false), 3000);
    };

    // Create sparkles
    const createSparkle = () => {
      if (Math.random() < 0.3) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const color = `hsl(${Math.random() * 60 + 50}, 100%, ${Math.random() * 30 + 60}%)`;
        particlesRef.current.push(new Particle(x, y, color));
      }
    };

    // Main animation loop
    const animate = () => {
      // Clear with a beautiful gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, 'rgba(10, 5, 30, 0.15)');
      gradient.addColorStop(1, 'rgba(30, 10, 50, 0.2)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw twinkling stars in background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      for (let i = 0; i < 100; i++) {
        const x = (i * 137.3) % canvas.width;
        const y = (i * 97.7) % canvas.height;
        const size = Math.sin(Date.now() * 0.001 + i) * 0.5 + 0.8;
        const alpha = Math.sin(Date.now() * 0.002 + i) * 0.3 + 0.7;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Randomly create new fireworks
      if (Math.random() < 0.03) {
        createFirework();
      }

      // Randomly create heart crackers
      if (Math.random() < 0.015 && heartsRef.current.length < 15) {
        createHeartCracker(Math.random() > 0.8);
      }

      // Create occasional sparkles
      createSparkle();

      // Update and draw heart crackers
      heartsRef.current.forEach((heart, index) => {
        const isAlive = heart.update();
        heart.draw();
        
        // Check if heart should explode
        if (!heart.hasExploded && !isAlive) {
          const newParticles = heart.explode();
          particlesRef.current.push(...newParticles);
          heartsRef.current.splice(index, 1);
        } else if (heart.hasExploded && heart.alpha <= 0) {
          heartsRef.current.splice(index, 1);
        }
      });

      // Update and draw particles
      particlesRef.current.forEach((particle, index) => {
        particle.update();
        particle.draw();
        
        if (particle.alpha <= 0) {
          particlesRef.current.splice(index, 1);
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    // Start animation
    animate();

    // Launch initial heart burst
    setTimeout(() => {
      launchHeartBurst();
      setTimeout(launchHeartBurst, 2000);
    }, 1000);

    // Schedule periodic heart bursts
    const heartInterval = setInterval(launchHeartBurst, 10000);

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      clearInterval(heartInterval);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      particlesRef.current = [];
      heartsRef.current = [];
    };
  }, []);

  // Function to launch hearts manually
  const launchHearts = () => {
    setShowHearts(true);
    
    // Create a beautiful heart launch sequence
    for (let i = 0; i < 12; i++) {
      setTimeout(() => {
        if (canvasRef.current) {
          const x = (i / 12) * canvasRef.current.width;
          const y = canvasRef.current.height + 50;
          heartsRef.current.push(new HeartCracker(x, y, i % 3 === 0));
        }
      }, i * 120);
    }
    
    // Hide text after delay
    setTimeout(() => setShowHearts(false), 2500);
  };

  // Function to launch a special heart burst
  const launchSpecialHearts = () => {
    setShowHearts(true);
    
    // Launch from center
    const centerX = canvasRef.current ? canvasRef.current.width / 2 : window.innerWidth / 2;
    const centerY = canvasRef.current ? canvasRef.current.height + 50 : window.innerHeight + 50;
    
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        if (canvasRef.current) {
          const angle = (i / 20) * Math.PI * 2;
          const radius = Math.random() * 100;
          const x = centerX + Math.cos(angle) * radius;
          const y = centerY + Math.sin(angle) * radius;
          heartsRef.current.push(new HeartCracker(x, y, true));
        }
      }, i * 50);
    }
    
    setTimeout(() => setShowHearts(false), 3000);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(to bottom, #000428, #1a0033, #4a004b)',
      zIndex: 1000,
      overflow: 'hidden',
      fontFamily: 'Arial, sans-serif'
    }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
      
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        color: 'white',
        textShadow: '0 0 20px rgba(255,105,180,0.9)',
        zIndex: 1001,
        pointerEvents: 'none',
        animation: 'float 3s ease-in-out infinite'
      }}>
        <h1 style={{
          fontSize: '4rem',
          margin: 0,
          background: 'linear-gradient(45deg, #ff1493, #ff69b4, #ff5e00, #ff00ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundSize: '300% 300%',
          animation: 'gradient 5s ease infinite',
        }}>❤️ Love Fireworks ❤️</h1>
        <p style={{ 
          fontSize: '1.5rem', 
          opacity: 0.9, 
          marginTop: '1rem',
          animation: 'pulse 2s ease-in-out infinite'
        }}>
          Follow your heart to the stars...
        </p>
        
        {showHearts && (
          <div style={{
            animation: 'fadeInOut 3s ease-in-out',
            marginTop: '2rem'
          }}>
            <span style={{
              fontSize: '2.5rem',
              background: 'linear-gradient(45deg, #ff1493, #ff69b4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'heartBeat 1.5s infinite, gradient 3s infinite'
            }}>
              ✨ Heart Crackers! ✨
            </span>
          </div>
        )}
      </div>

      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '20px',
        zIndex: 1001,
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <button 
          onClick={launchHearts}
          style={{
            padding: '14px 35px',
            background: 'linear-gradient(45deg, #ff1493, #ff69b4)',
            color: 'white',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            boxShadow: '0 4px 20px rgba(255, 20, 147, 0.6)',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            animation: 'pulse 2s infinite'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.08)';
            e.target.style.boxShadow = '0 6px 25px rgba(255, 20, 147, 0.9)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 20px rgba(255, 20, 147, 0.6)';
          }}
        >
          <span style={{ fontSize: '1.3rem' }}>💖</span>
          Launch Heart Crackers
        </button>
        
        <button 
          onClick={launchSpecialHearts}
          style={{
            padding: '14px 35px',
            background: 'linear-gradient(45deg, #ff416c, #ff4b2b)',
            color: 'white',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            boxShadow: '0 4px 20px rgba(255, 65, 108, 0.6)',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.08)';
            e.target.style.boxShadow = '0 6px 25px rgba(255, 65, 108, 0.9)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 20px rgba(255, 65, 108, 0.6)';
          }}
        >
          <span style={{ fontSize: '1.3rem' }}>🌟</span>
          Special Heart Burst
        </button>
        
        <button 
          onClick={onClose} 
          style={{
            padding: '14px 35px',
            background: 'linear-gradient(45deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            boxShadow: '0 4px 20px rgba(102, 126, 234, 0.6)',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.08)';
            e.target.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.9)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.6)';
          }}
        >
          <span style={{ fontSize: '1.3rem' }}>✨</span>
          Close Fireworks
        </button>
      </div>

      <style>
        {`
          @keyframes gradient {
            0% { 
              background-position: 0% 50%;
              filter: hue-rotate(0deg);
            }
            50% { 
              background-position: 100% 50%;
              filter: hue-rotate(180deg);
            }
            100% { 
              background-position: 0% 50%;
              filter: hue-rotate(360deg);
            }
          }
          
          @keyframes heartBeat {
            0%, 100% { 
              transform: scale(1);
              filter: drop-shadow(0 0 10px rgba(255, 20, 147, 0.7));
            }
            50% { 
              transform: scale(1.15);
              filter: drop-shadow(0 0 20px rgba(255, 20, 147, 1));
            }
          }
          
          @keyframes fadeInOut {
            0%, 100% { 
              opacity: 0;
              transform: translateY(20px);
            }
            20%, 80% { 
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes pulse {
            0%, 100% { 
              opacity: 1;
              filter: brightness(1);
            }
            50% { 
              opacity: 0.9;
              filter: brightness(1.2);
            }
          }
          
          @keyframes float {
            0%, 100% { 
              transform: translate(-50%, -50%) translateY(0px);
            }
            50% { 
              transform: translate(-50%, -50%) translateY(-15px);
            }
          }
          
          @keyframes shimmer {
            0% { filter: brightness(1) blur(0px); }
            50% { filter: brightness(1.5) blur(1px); }
            100% { filter: brightness(1) blur(0px); }
          }
        `}
      </style>
    </div>
  );
};

export default Fireworks;