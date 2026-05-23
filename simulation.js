/**
 * AstroVenture - Gravity and Orbits Canvas Simulation
 */

class OrbitSimulator {
    constructor() {
        this.canvas = document.getElementById('orbit-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.container = this.canvas.parentElement;
        
        // Simulation Parameters
        this.G = 0.5; // Gravitational Constant scaling
        this.star = {
            x: 0,
            y: 0,
            mass: 150,
            radius: 24,
            pulse: 0
        };
        
        this.satellites = [];
        this.particles = []; // Collision explosion particles
        
        // Interaction State
        this.isDragging = false;
        this.dragStart = { x: 0, y: 0 };
        this.dragCurrent = { x: 0, y: 0 };
        this.isPlaying = true;
        this.showTrails = true;
        this.physicsRequestId = null;
        
        // Mouse coordinates for relative scaling
        this.mousePos = { x: 0, y: 0 };
        
        // Initialize
        this.resize();
        this.star.x = this.canvas.width / 2;
        this.star.y = this.canvas.height / 2;
        
        this.setupEventListeners();
        this.loadPreset('stable');
    }

    resize() {
        this.canvas.width = this.container.clientWidth;
        this.canvas.height = this.container.clientHeight;
        this.star.x = this.canvas.width / 2;
        this.star.y = this.canvas.height / 2;
    }

    setupEventListeners() {
        // Handle window resize
        window.addEventListener('resize', () => {
            const oldWidth = this.canvas.width;
            const oldHeight = this.canvas.height;
            this.resize();
            // Recenter satellites relative to new size
            const dx = this.canvas.width - oldWidth;
            const dy = this.canvas.height - oldHeight;
            this.satellites.forEach(sat => {
                sat.x += dx / 2;
                sat.y += dy / 2;
                sat.trail.forEach(pt => {
                    pt.x += dx / 2;
                    pt.y += dy / 2;
                });
            });
        });

        // Mouse Down - Start launching drag vector
        this.canvas.addEventListener('mousedown', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.isDragging = true;
            this.dragStart.x = e.clientX - rect.left;
            this.dragStart.y = e.clientY - rect.top;
            this.dragCurrent.x = this.dragStart.x;
            this.dragCurrent.y = this.dragStart.y;
            
            // Hide instruction HUD on first interaction
            const instHUD = document.getElementById('hud-instruction');
            if (instHUD) instHUD.style.opacity = 0;
        });

        // Mouse Move - Update launching vector
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mousePos.x = e.clientX - rect.left;
            this.mousePos.y = e.clientY - rect.top;
            
            if (this.isDragging) {
                this.dragCurrent.x = this.mousePos.x;
                this.dragCurrent.y = this.mousePos.y;
            }
        });

        // Mouse Up - Launch satellite
        window.addEventListener('mouseup', () => {
            if (this.isDragging) {
                this.isDragging = false;
                
                // Vector calculations
                const dx = this.dragStart.x - this.dragCurrent.x;
                const dy = this.dragStart.y - this.dragCurrent.y;
                
                // Launch scaling factor
                const speedScale = 0.08; 
                this.launchSatellite(
                    this.dragStart.x,
                    this.dragStart.y,
                    dx * speedScale,
                    dy * speedScale
                );
            }
        });

        // HTML Sliders Bindings
        const gravitySlider = document.getElementById('slider-gravity');
        const starMassSlider = document.getElementById('slider-star-mass');
        const valGravity = document.getElementById('val-gravity');
        const valStarMass = document.getElementById('val-star-mass');
        const hudGravity = document.getElementById('hud-gravity');
        const hudStarMass = document.getElementById('hud-star-mass');
        
        if (gravitySlider) {
            gravitySlider.addEventListener('input', () => {
                const val = parseFloat(gravitySlider.value);
                this.G = 0.5 * val;
                if (valGravity) valGravity.textContent = val.toFixed(1);
                
                if (hudGravity) {
                    if (val < 0.8) hudGravity.textContent = 'Baja (Microgravedad)';
                    else if (val > 1.8) hudGravity.textContent = 'Alta (Fuerte)';
                    else hudGravity.textContent = 'Normal';
                }
            });
        }

        if (starMassSlider) {
            starMassSlider.addEventListener('input', () => {
                const val = parseInt(starMassSlider.value);
                this.star.mass = val;
                // Scale star radius based on mass
                this.star.radius = Math.max(16, Math.min(45, val * 0.14));
                if (valStarMass) valStarMass.textContent = val;
                if (hudStarMass) hudStarMass.textContent = (val / 150).toFixed(1) + 'x';
            });
        }

        // Checkbox Trails
        const cbTrails = document.getElementById('checkbox-trails');
        if (cbTrails) {
            cbTrails.addEventListener('change', () => {
                this.showTrails = cbTrails.checked;
            });
        }

        // Control Buttons
        const btnClear = document.getElementById('btn-clear-sim');
        if (btnClear) {
            btnClear.addEventListener('click', () => {
                this.satellites = [];
                this.particles = [];
            });
        }

        const btnPause = document.getElementById('btn-pause-sim');
        if (btnPause) {
            btnPause.addEventListener('click', () => {
                this.isPlaying = !this.isPlaying;
                btnPause.textContent = this.isPlaying ? 'Pausar Física' : 'Reanudar Física';
                btnPause.classList.toggle('btn-secondary');
                btnPause.classList.toggle('btn-primary');
            });
        }

        // Preset Selector
        const selectPreset = document.getElementById('select-preset');
        if (selectPreset) {
            selectPreset.addEventListener('change', () => {
                this.loadPreset(selectPreset.value);
            });
        }
    }

    launchSatellite(x, y, vx, vy) {
        // Random coloring for visual distinction
        const colors = ['#00f2fe', '#4facfe', '#b19ffb', '#f857a6', '#ffd700', '#39ff14'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        this.satellites.push({
            x: x,
            y: y,
            vx: vx,
            vy: vy,
            color: randomColor,
            radius: Math.random() * 3 + 3,
            trail: [],
            collided: false
        });
    }

    loadPreset(presetName) {
        this.satellites = [];
        this.particles = [];
        
        // Reset gravity and sliders to defaults for stable configurations
        const gravSlider = document.getElementById('slider-gravity');
        const massSlider = document.getElementById('slider-star-mass');
        
        if (presetName === 'stable') {
            this.G = 0.5;
            this.star.mass = 150;
            this.star.radius = 21;
            
            if (gravSlider) gravSlider.value = 1;
            if (massSlider) massSlider.value = 150;
            
            // Calculate orbit velocity: v = sqrt(G * M / r)
            const orbitRadius = 140;
            const velocity = Math.sqrt((this.G * this.star.mass) / orbitRadius);
            
            // Spawn circular planet
            this.launchSatellite(
                this.star.x,
                this.star.y - orbitRadius,
                velocity, // vx moving perpendicular right
                0
            );
        } 
        else if (presetName === 'decay') {
            this.G = 0.5;
            this.star.mass = 150;
            this.star.radius = 21;
            if (gravSlider) gravSlider.value = 1;
            if (massSlider) massSlider.value = 150;

            const orbitRadius = 140;
            // 35% less speed than circular orbit velocity (decay path)
            const velocity = Math.sqrt((this.G * this.star.mass) / orbitRadius) * 0.65;

            this.launchSatellite(
                this.star.x,
                this.star.y - orbitRadius,
                velocity,
                0
            );
        }
        else if (presetName === 'escape') {
            this.G = 0.5;
            this.star.mass = 150;
            this.star.radius = 21;
            if (gravSlider) gravSlider.value = 1;
            if (massSlider) massSlider.value = 150;

            const orbitRadius = 100;
            // 45% faster speed (surpasses circular velocity escape thresh)
            const velocity = Math.sqrt((this.G * this.star.mass) / orbitRadius) * 1.5;

            this.launchSatellite(
                this.star.x,
                this.star.y - orbitRadius,
                velocity,
                0
            );
        }
        else if (presetName === 'binary') {
            // Simulated twin planets orbiting around central star
            this.G = 0.55;
            this.star.mass = 220;
            this.star.radius = 30;
            if (gravSlider) gravSlider.value = 1.1;
            if (massSlider) massSlider.value = 220;

            // Inner Planet
            const r1 = 90;
            const v1 = Math.sqrt((this.G * this.star.mass) / r1);
            this.launchSatellite(this.star.x, this.star.y - r1, v1, 0);

            // Outer Planet in resonance
            const r2 = 180;
            const v2 = Math.sqrt((this.G * this.star.mass) / r2);
            this.launchSatellite(this.star.x, this.star.y + r2, -v2, 0);
        }

        // Trigger updates in UI
        const valGravity = document.getElementById('val-gravity');
        const valStarMass = document.getElementById('val-star-mass');
        const hudGravity = document.getElementById('hud-gravity');
        const hudStarMass = document.getElementById('hud-star-mass');
        if (valGravity) valGravity.textContent = (this.G / 0.5).toFixed(1);
        if (valStarMass) valStarMass.textContent = this.star.mass;
        if (hudGravity) hudGravity.textContent = 'Normal';
        if (hudStarMass) hudStarMass.textContent = (this.star.mass / 150).toFixed(1) + 'x';
    }

    createExplosion(x, y, color) {
        const particleCount = 15;
        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 2 + 1;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                decay: Math.random() * 0.03 + 0.02,
                color: color,
                size: Math.random() * 2 + 1
            });
        }
    }

    updatePhysics() {
        if (!this.isPlaying) return;

        // Update active particles explosion
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;
            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
            }
        }

        // Update Satellites
        for (let i = this.satellites.length - 1; i >= 0; i--) {
            const sat = this.satellites[i];
            
            // Calculate distance to star
            const dx = this.star.x - sat.x;
            const dy = this.star.y - sat.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            // Collision detection
            if (dist <= this.star.radius + sat.radius) {
                this.createExplosion(sat.x, sat.y, sat.color);
                this.satellites.splice(i, 1);
                continue;
            }

            // Boundary escape limit (Offscreen safety)
            if (dist > 3000) {
                this.satellites.splice(i, 1);
                continue;
            }

            // Gravitational Force Vector
            // F = G * M * m / r^2
            // Acceleration a = F / m = G * M / r^2
            const acceleration = (this.G * this.star.mass) / (dist * dist);
            
            // Components of acceleration direction vector
            const ax = acceleration * (dx / dist);
            const ay = acceleration * (dy / dist);
            
            sat.vx += ax;
            sat.vy += ay;
            sat.x += sat.vx;
            sat.y += sat.vy;
            
            // Record Trail coordinate points
            if (this.showTrails) {
                sat.trail.push({ x: sat.x, y: sat.y });
                if (sat.trail.length > 180) {
                    sat.trail.shift();
                }
            } else {
                sat.trail = [];
            }
        }

        // HUD live telemetry updates for the last index
        const hudVelocity = document.getElementById('hud-velocity');
        const hudSatCount = document.getElementById('hud-satellites');
        
        if (hudSatCount) {
            hudSatCount.textContent = this.satellites.length;
        }
        
        if (hudVelocity) {
            if (this.satellites.length > 0) {
                const lastSat = this.satellites[this.satellites.length - 1];
                const velocityMagnitude = Math.sqrt(lastSat.vx * lastSat.vx + lastSat.vy * lastSat.vy);
                // Convert simulation speed into km/s scaling factor for readability
                const kmSpeed = (velocityMagnitude * 5.4).toFixed(1);
                hudVelocity.textContent = kmSpeed + ' km/s';
            } else {
                hudVelocity.textContent = '0.0 km/s';
            }
        }
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw orbital trails
        if (this.showTrails) {
            this.satellites.forEach(sat => {
                if (sat.trail.length < 2) return;
                
                this.ctx.beginPath();
                this.ctx.moveTo(sat.trail[0].x, sat.trail[0].y);
                
                for (let j = 1; j < sat.trail.length; j++) {
                    this.ctx.lineTo(sat.trail[j].x, sat.trail[j].y);
                }
                
                // Trail opacity gradient fade out
                this.ctx.strokeStyle = sat.color;
                this.ctx.globalAlpha = 0.25;
                this.ctx.lineWidth = 1.5;
                this.ctx.stroke();
            });
            this.ctx.globalAlpha = 1.0; // Reset alpha
        }
        
        // Draw Satellites
        this.satellites.forEach(sat => {
            this.ctx.beginPath();
            this.ctx.arc(sat.x, sat.y, sat.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = sat.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = sat.color;
            this.ctx.fill();
            this.ctx.shadowBlur = 0; // Reset shadow
        });

        // Draw Explosion Particles
        this.particles.forEach(p => {
            this.ctx.save();
            this.ctx.globalAlpha = p.alpha;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.fill();
            this.ctx.restore();
        });

        // Draw Drag Aim Vector Line (if dragging)
        if (this.isDragging) {
            this.ctx.beginPath();
            this.ctx.moveTo(this.dragStart.x, this.dragStart.y);
            this.ctx.lineTo(this.dragCurrent.x, this.dragCurrent.y);
            this.ctx.strokeStyle = 'rgba(0, 242, 254, 0.6)';
            this.ctx.lineWidth = 2;
            this.ctx.setLineDash([4, 4]);
            this.ctx.stroke();
            this.ctx.setLineDash([]); // Reset dash

            // Draw launch target dot
            this.ctx.beginPath();
            this.ctx.arc(this.dragStart.x, this.dragStart.y, 4, 0, Math.PI * 2);
            this.ctx.fillStyle = 'var(--cyan)';
            this.ctx.fill();

            // Draw vector arrowhead
            const dx = this.dragCurrent.x - this.dragStart.x;
            const dy = this.dragCurrent.y - this.dragStart.y;
            const angle = Math.atan2(dy, dx);
            
            this.ctx.beginPath();
            this.ctx.moveTo(this.dragCurrent.x, this.dragCurrent.y);
            this.ctx.lineTo(
                this.dragCurrent.x - 12 * Math.cos(angle - Math.PI / 6),
                this.dragCurrent.y - 12 * Math.sin(angle - Math.PI / 6)
            );
            this.ctx.lineTo(
                this.dragCurrent.x - 12 * Math.cos(angle + Math.PI / 6),
                this.dragCurrent.y - 12 * Math.sin(angle + Math.PI / 6)
            );
            this.ctx.closePath();
            this.ctx.fillStyle = 'rgba(0, 242, 254, 0.7)';
            this.ctx.fill();
        }

        // Draw Central Star
        this.star.pulse += 0.02;
        const pulseRadius = this.star.radius + Math.sin(this.star.pulse) * 1.5;
        
        const grad = this.ctx.createRadialGradient(
            this.star.x, this.star.y, pulseRadius * 0.1,
            this.star.x, this.star.y, pulseRadius
        );
        grad.addColorStop(0, '#ffe066');
        grad.addColorStop(0.2, '#f5af19');
        grad.addColorStop(0.8, '#ff5858');
        grad.addColorStop(1, 'rgba(255, 88, 88, 0)');

        // Outer Glow effect
        this.ctx.beginPath();
        this.ctx.arc(this.star.x, this.star.y, pulseRadius * 2.2, 0, Math.PI * 2);
        this.ctx.fillStyle = grad;
        this.ctx.fill();

        // Star Core core
        this.ctx.beginPath();
        this.ctx.arc(this.star.x, this.star.y, pulseRadius, 0, Math.PI * 2);
        this.ctx.fillStyle = '#ffffff';
        this.ctx.shadowBlur = 20;
        this.ctx.shadowColor = '#f5af19';
        this.ctx.fill();
        this.ctx.shadowBlur = 0; // Reset
    }

    startPhysicsLoop() {
        this.isPlaying = true;
        const btnPause = document.getElementById('btn-pause-sim');
        if (btnPause) btnPause.textContent = 'Pausar Física';

        const run = () => {
            this.updatePhysics();
            this.render();
            this.physicsRequestId = requestAnimationFrame(run);
        };
        
        // Stop current frames before starting new loops
        this.pausePhysicsLoop();
        run();
    }

    pausePhysicsLoop() {
        if (this.physicsRequestId) {
            cancelAnimationFrame(this.physicsRequestId);
            this.physicsRequestId = null;
        }
    }
}

// Global initialization hookup
function initOrbitSimulator() {
    window.orbitSimulator = new OrbitSimulator();
    window.orbitSimulator.startPhysicsLoop();
}
