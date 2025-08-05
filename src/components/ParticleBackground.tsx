import React, { useRef, useEffect } from 'react';

const ParticleBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];
        const particleCount = 300; // Increased for density

        const debounce = (func: () => void, delay: number) => {
            let timeout: ReturnType<typeof setTimeout>;
            return () => {
                clearTimeout(timeout);
                timeout = setTimeout(func, delay);
            };
        };

        class Particle {
            x: number;
            y: number;
            size: number;
            speedX: number;
            speedY: number;
            color: string;

            constructor(x: number, y: number, size: number, speedX: number, speedY: number, color: string) {
                this.x = x;
                this.y = y;
                this.size = size;
                this.speedX = speedX;
                this.speedY = speedY;
                this.color = color;
            }

            update() {
                // If particle goes off the bottom, reset it to the top
                if (this.y > canvas.height) {
                    this.y = 0 - this.size;
                    this.x = Math.random() * canvas.width;
                }
                // Bounce off the sides
                if (this.x > canvas.width || this.x < 0) {
                    this.speedX = -this.speedX;
                }
                
                this.x += this.speedX;
                this.y += this.speedY;
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fill();
            }
        }

        const init = () => {
            particles = [];
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const themeColors = [
                '6, 182, 212',   // cyan
                '236, 72, 153',  // pink
                '139, 92, 246',  // violet
                '200, 200, 200'  // white-ish
            ];

            for (let i = 0; i < particleCount; i++) {
                const size = Math.random() * 1 + 0.05; // Smaller particles
                const x = Math.random() * canvas.width;
                // Start at various heights for a continuous flow
                const y = Math.random() * canvas.height; 
                const speedX = (Math.random() - 0.5) * 0.05; // Slower sideways drift
                const speedY = Math.random() * 0.2 + 0.05; // Slower fall
                
                const opacity = Math.random() * 0.4 + 0.1; // Faint particles
                const baseColor = themeColors[Math.floor(Math.random() * themeColors.length)];
                const color = `rgba(${baseColor}, ${opacity})`;
                
                particles.push(new Particle(x, y, size, speedX, speedY, color));
            }
        };

        const animate = () => {
            if(!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const particle of particles) {
                particle.update();
                particle.draw();
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            cancelAnimationFrame(animationFrameId);
            init();
            animate();
        };
        
        const debouncedResizeHandler = debounce(handleResize, 250);

        init();
        animate();

        window.addEventListener('resize', debouncedResizeHandler);

        return () => {
            window.removeEventListener('resize', debouncedResizeHandler);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none" />;
};

export default ParticleBackground;