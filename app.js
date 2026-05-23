/**
 * AstroVenture - Core Application JavaScript
 */

const app = {
    // Application Data
    lessons: [
        {
            id: 'solar-system',
            title: 'El Sistema Solar',
            category: 'planets',
            icon: '🪐',
            difficulty: 'Principiante',
            time: '5 min',
            summary: 'Conoce los planetas terrestres y gaseosos que orbitan alrededor del Sol en nuestro vecindario cósmico.',
            slides: [
                {
                    title: 'Nuestra Estrella Madre: El Sol',
                    text: 'En el centro de nuestro sistema solar se encuentra el Sol, una estrella de secuencia principal de tipo G. Contiene el 99.86% de toda la masa del sistema y ejerce la atracción gravitatoria que mantiene a todos los planetas en órbita. Su luz tarda 8 minutos y 20 segundos en llegar a la Tierra.',
                    graphicHtml: `<div class="slide-graphic-box">
                        <div class="center-star" style="width: 80px; height: 80px; box-shadow: 0 0 40px #f5af19;"></div>
                        <p style="margin-top: 1rem; font-size: 0.85rem; color: var(--yellow);">Sol (99.8% de la masa total)</p>
                    </div>`
                },
                {
                    title: 'Gigantes vs. Rocosos',
                    text: 'El sistema solar se divide en dos regiones principales: los <strong>planetas terrestres</strong> (Mercurio, Venus, Tierra y Marte), que son mundos pequeños compuestos de roca y metal; y los <strong>gigantes gaseosos y helados</strong> (Júpiter, Saturno, Urano y Neptuno), formados por hidrógeno, helio, agua y amoníaco.',
                    graphicHtml: `<div class="slide-graphic-box">
                        <div style="display: flex; gap: 2rem; align-items: flex-end;">
                            <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
                                <div style="width: 15px; height: 15px; background: #a18cd1; border-radius: 50%;"></div>
                                <span style="font-size: 0.75rem;">Rocosos</span>
                            </div>
                            <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
                                <div style="width: 55px; height: 55px; background: radial-gradient(circle, #ff7b00, #ffe066); border-radius: 50%;"></div>
                                <span style="font-size: 0.75rem;">Gigantes</span>
                            </div>
                        </div>
                    </div>`
                },
                {
                    title: 'Herramienta de Escala de Planetas',
                    text: 'Júpiter es tan masivo que en su interior podrían caber más de 1,300 Tierras. Usa este simulador para comparar visualmente el tamaño real de la Tierra con respecto a Júpiter. ¡La diferencia es sobrecogedora!',
                    graphicHtml: `<div class="slide-graphic-box">
                        <div class="scale-comparison-tool">
                            <div class="scale-visuals">
                                <div class="scale-item">
                                    <div class="scale-circle circle-earth"></div>
                                    <span>Tierra</span>
                                </div>
                                <div class="scale-item">
                                    <div class="scale-circle circle-jupiter-scale" id="jupiter-visual"></div>
                                    <span>Júpiter</span>
                                </div>
                            </div>
                            <div class="control-group" style="margin-top: 1rem;">
                                <label for="scale-slider">Factor de Escala Comparativo</label>
                                <input type="range" id="scale-slider" min="1" max="11" step="0.5" value="11">
                                <div class="slider-val" style="font-size: 0.8rem;">Escala Visual: <span id="scale-val">11x</span> más grande</div>
                            </div>
                        </div>
                    </div>`,
                    initScript: () => {
                        const slider = document.getElementById('scale-slider');
                        const jupiterVisual = document.getElementById('jupiter-visual');
                        const scaleVal = document.getElementById('scale-val');
                        
                        if (slider && jupiterVisual && scaleVal) {
                            slider.addEventListener('input', () => {
                                const val = parseFloat(slider.value);
                                scaleVal.textContent = val.toFixed(1) + 'x';
                                // 10px is Earth's base size. Max scale is 110px.
                                const size = val * 10;
                                jupiterVisual.style.width = size + 'px';
                                jupiterVisual.style.height = size + 'px';
                            });
                        }
                    }
                }
            ]
        },
        {
            id: 'gravity-orbits',
            title: 'Gravedad y Órbitas',
            category: 'physics',
            icon: '🍏',
            difficulty: 'Intermedio',
            time: '7 min',
            summary: 'Aprende cómo Isaac Newton e Albert Einstein explicaron las fuerzas invisibles que guían el movimiento orbital.',
            slides: [
                {
                    title: 'La Manzana y la Luna',
                    text: 'Sir Isaac Newton fue el primero en formular la Ley de la Gravitación Universal: descubrió que la misma fuerza de atracción que hace caer una manzana mantiene a la Luna orbitando la Tierra. Estableció que la fuerza gravitacional depende de la masa de los objetos y es inversamente proporcional al cuadrado de la distancia entre ellos.',
                    graphicHtml: `<div class="slide-graphic-box">
                        <div style="display:flex; justify-content:space-around; width:100%; align-items:center;">
                            <div style="text-align:center;">🍎<br><span style="font-size:0.75rem;">Manzana (Cae)</span></div>
                            <div style="font-size: 1.5rem; color:var(--cyan);">&larr; Gravedad &rarr;</div>
                            <div style="text-align:center;">🌕<br><span style="font-size:0.75rem;">Luna (Orbita)</span></div>
                        </div>
                    </div>`
                },
                {
                    title: 'Espacio-Tiempo Curvado',
                    text: 'Albert Einstein revolucionó el concepto en 1915 con la Relatividad General. Explicó que la gravedad no es una fuerza de atracción misteriosa, sino la consecuencia geométrica de la curvatura del espacio-tiempo provocada por masas masivas (como planetas o estrellas). La Tierra se desliza por el espacio-tiempo curvado por el Sol.',
                    graphicHtml: `<div class="slide-graphic-box">
                        <div style="position:relative; width:200px; height:100px; border-bottom: 2px cubic-bezier(.17,.67,.83,.67) solid; border-radius: 50%; border-top:0; border-left:0; border-right:0; display:flex; align-items:center; justify-content:center;">
                            <div class="center-star" style="width:30px; height:30px;"></div>
                            <div style="position:absolute; width:10px; height:10px; background:#4facfe; border-radius:50%; top:60px; right:40px;"></div>
                        </div>
                        <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:0.5rem;">Cuerpos deforman el espacio a su alrededor</p>
                    </div>`
                },
                {
                    title: 'Velocidad de Escape',
                    text: 'Para que un cohete escape de la atracción gravitatoria de la Tierra, debe alcanzar una velocidad crítica llamada <strong>Velocidad de Escape</strong>. En la Tierra, esta velocidad es de aproximadamente 11.2 km/s (40,320 km/h). Si el satélite va más lento, orbitará de forma estable o colapsará; si va más rápido, escapará para siempre.',
                    graphicHtml: `<div class="slide-graphic-box">
                        <div style="text-align: center; width: 100%;">
                            <div style="font-size:0.9rem; margin-bottom: 0.5rem;">Simulación de Lanzamiento:</div>
                            <div style="display:flex; justify-content:center; gap:1rem;">
                                <button class="btn btn-secondary btn-sm" id="btn-demo-colapso" style="font-size:0.75rem;">&lt; 7.9 km/s (Colapso)</button>
                                <button class="btn btn-secondary btn-sm" id="btn-demo-escape" style="font-color:var(--cyan); font-size:0.75rem;">&gt; 11.2 km/s (Escape)</button>
                            </div>
                            <div style="height:60px; position:relative; margin-top:1rem; border:1px solid #1a1a3a; overflow:hidden;" id="launch-demo-box">
                                <div style="position:absolute; bottom:0; left:10px; width:20px; height:20px; background:#f5af19; border-radius:50%;"></div>
                                <div id="demo-missile" style="position:absolute; bottom:5px; left:15px; width:6px; height:6px; background:var(--cyan); border-radius:50%; transition: all 1s ease;"></div>
                            </div>
                        </div>
                    </div>`,
                    initScript: () => {
                        const btnColapso = document.getElementById('btn-demo-colapso');
                        const btnEscape = document.getElementById('btn-demo-escape');
                        const missile = document.getElementById('demo-missile');
                        
                        if (btnColapso && btnEscape && missile) {
                            btnColapso.addEventListener('click', () => {
                                missile.style.transition = 'none';
                                missile.style.left = '15px';
                                missile.style.bottom = '5px';
                                setTimeout(() => {
                                    missile.style.transition = 'all 1s cubic-bezier(0.55, 0.055, 0.675, 0.19)';
                                    missile.style.left = '70px';
                                    missile.style.bottom = '0px';
                                }, 50);
                            });
                            
                            btnEscape.addEventListener('click', () => {
                                missile.style.transition = 'none';
                                missile.style.left = '15px';
                                missile.style.bottom = '5px';
                                setTimeout(() => {
                                    missile.style.transition = 'all 0.8s ease-in';
                                    missile.style.left = '250px';
                                    missile.style.bottom = '50px';
                                }, 50);
                            });
                        }
                    }
                }
            ]
        },
        {
            id: 'black-holes',
            title: 'Agujeros Negros',
            category: 'physics',
            icon: '🕳️',
            difficulty: 'Avanzado',
            time: '9 min',
            summary: 'Descubre los objetos más extremos de la astrofísica moderna, donde ni siquiera la luz puede escapar.',
            slides: [
                {
                    title: '¿Qué es un Agujero Negro?',
                    text: 'Un agujero negro es una región del espacio con una cantidad de materia concentrada de tal densidad que crea un campo gravitatorio infinito. Se forman cuando estrellas extremadamente masivas (más de 20 masas solares) mueren y colapsan sobre sí mismas en una explosión de Supernova.',
                    graphicHtml: `<div class="slide-graphic-box">
                        <div style="width: 50px; height: 50px; background: black; border: 2px solid rgba(177, 159, 251, 0.4); border-radius: 50%; box-shadow: 0 0 30px rgba(177, 159, 251, 0.6); display:flex; align-items:center; justify-content:center; animation: blackHolePulse 4s infinite alternate;">
                            <div style="width:40px; height:40px; background:black; border-radius:50%;"></div>
                        </div>
                        <style>
                        @keyframes blackHolePulse {
                            0% { box-shadow: 0 0 15px rgba(177, 159, 251, 0.4); }
                            100% { box-shadow: 0 0 35px rgba(177, 159, 251, 0.9); }
                        }
                        </style>
                    </div>`
                },
                {
                    title: 'El Horizonte de Sucesos',
                    text: 'El "límite exterior" del agujero negro se denomina <strong>Horizonte de Sucesos</strong>. Es el punto de no retorno. Una vez que cualquier objeto, materia o rayo de luz cruza esta frontera invisible, su velocidad de escape requerida supera a la velocidad de la luz (300,000 km/s). Dado que nada puede viajar más rápido que la luz, nada puede volver a salir.',
                    graphicHtml: `<div class="slide-graphic-box" style="position:relative; width: 100%; height: 130px; overflow:hidden;">
                        <div style="position:absolute; width: 300px; height: 300px; border-radius:50%; border:1px solid rgba(255,255,255,0.05); top:-85px; left:50%; transform:translateX(-50%);"></div>
                        <div style="position:absolute; width: 140px; height: 140px; border-radius:50%; border:2px dashed rgba(248, 87, 166, 0.5); top:-5px; left:50%; transform:translateX(-50%);">
                            <span style="position:absolute; top:-22px; left:20px; font-size:0.7rem; color:var(--pink);">Horizonte de Sucesos</span>
                        </div>
                        <div style="position:absolute; width: 60px; height: 60px; background:black; border-radius:50%; top:35px; left:50%; transform:translateX(-50%);"></div>
                    </div>`
                },
                {
                    title: 'Espaguetización',
                    text: 'Si te acercaras demasiado a un agujero negro, experimentarías "espaguetización". Debido a que la gravedad aumenta exponencialmente cerca de la singularidad, la fuerza ejercida en tus pies sería órdenes de magnitud superior a la ejercida en tu cabeza. Serías estirado como un largo fideo antes de cruzar el horizonte de sucesos.',
                    graphicHtml: `<div class="slide-graphic-box">
                        <div style="display:flex; flex-direction:column; align-items:center; gap:0.5rem;">
                            <div style="height:80px; width:4px; background:linear-gradient(to bottom, #fff, rgba(248, 87, 166, 0.2)); border-radius:2px;"></div>
                            <span style="font-size:0.75rem; color:var(--text-muted);">Estiramiento por gradiente gravitatorio</span>
                        </div>
                    </div>`
                }
            ]
        }
    ],

    glossary: [
        { term: 'Gravedad', category: 'physics', desc: 'Fuerza de atracción mutua que experimentan todos los objetos con masa en el universo. Descrita por Newton como fuerza y por Einstein como curvatura del espacio-tiempo.' },
        { term: 'Supernova', category: 'stars', desc: 'Explosión cataclísmica de una estrella masiva al final de su ciclo de vida, liberando enormes cantidades de energía y elementos pesados al medio interestelar.' },
        { term: 'Órbitas', category: 'physics', desc: 'Trayectoria curva que describe un objeto celeste en el espacio alrededor de otro debido a la atracción de la gravedad.' },
        { term: 'Agujero Negro', category: 'stars', desc: 'Región del espacio-tiempo con una atracción gravitatoria tan intensa que nada, ni siquiera la luz, puede escapar de su interior.' },
        { term: 'Leyes de Kepler', category: 'physics', desc: 'Tres leyes físicas científicas formuladas por Johannes Kepler que describen matemáticamente el movimiento de los planetas alrededor del Sol.' },
        { term: 'Exoplaneta', category: 'planets', desc: 'Cualquier planeta ubicado fuera de nuestro sistema solar, orbitando otra estrella que no sea el Sol o flotando libremente.' },
        { term: 'Año Luz', category: 'physics', desc: 'Unidad de distancia que equivale a la distancia que recorre la luz en un año en el vacío. Aproximadamente 9.46 billones de kilómetros.' },
        { term: 'Cinturón de Asteroides', category: 'planets', desc: 'Región con forma de disco situada aproximadamente entre las órbitas de Marte y Júpiter, repleta de cuerpos rocosos y fragmentos de planetas.' },
        { term: 'Velocidad de Escape', category: 'physics', desc: 'La velocidad mínima que un objeto sin autopropulsión requiere para escapar de la influencia gravitatoria de un cuerpo masivo.' },
        { term: 'Horizonte de Sucesos', category: 'physics', desc: 'La frontera esférica imaginaria que rodea a un agujero negro, más allá de la cual la velocidad de escape excede la velocidad de la luz.' },
        { term: 'Nebulosa', category: 'stars', desc: 'Nube gigante de polvo cósmico y gas en el espacio interestelar. A menudo sirve como "cuna de estrellas" donde nacen nuevos soles.' },
        { term: 'Telescopio James Webb', category: 'missions', desc: 'Observatorio espacial de última generación optimizado para luz infrarroja, capaz de mirar hacia atrás en el tiempo a las primeras galaxias del cosmos.' }
    ],

    facts: [
        "Un año en Venus es más corto que su propio día. Tarda 225 días terrestres en orbitar el Sol, pero gira sobre su eje una vez cada 243 días.",
        "Las huellas dejadas por los astronautas del Apolo en la Luna durarán millones de años porque la Luna no tiene atmósfera ni viento.",
        "Si dos piezas del mismo tipo de metal se tocan en el espacio, se unirán permanentemente debido a la 'soldadura en frío'.",
        "El Olimpo en Marte es el volcán más grande del sistema solar. Es tres veces más alto que el Monte Everest.",
        "Los agujeros negros no son embudos que succionan cosas a distancia; si sustituyéramos al Sol por un agujero negro de la misma masa, la Tierra seguiría orbitando igual sin ser absorbida.",
        "Urano orbita de lado. Su eje de rotación tiene una inclinación de 98 grados, lo que hace que parezca rodar en su órbita."
    ],

    // User State Tracker
    completedLessons: {},
    quizPassed: false,
    currentActiveSlideIndex: 0,
    currentActiveLessonId: null,

    // Initializer
    init() {
        this.setupStarsBackground();
        this.setupNavigation();
        this.loadFactOfDay();
        this.loadLessonsGrid();
        this.loadGlossaryGrid();
        this.setupGlossaryFilters();
        this.setupQuizEventListeners();
        this.updateGlobalProgressUI();
        
        // Window Resize handling
        window.addEventListener('resize', () => {
            this.resizeStarsBackground();
        });
    },

    // ================= DYNAMIC BACKGROUND =================
    setupStarsBackground() {
        const canvas = document.getElementById('stars-canvas');
        if (!canvas) return;
        this.starsCtx = canvas.getContext('2d');
        this.stars = [];
        this.resizeStarsBackground();
        
        // Generate random star stars
        const starCount = 150;
        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 1.5 + 0.5,
                twinkleSpeed: Math.random() * 0.05 + 0.01,
                alpha: Math.random(),
                dir: Math.random() > 0.5 ? 1 : -1
            });
        }
        
        // Start animation loop
        const animate = () => {
            this.starsCtx.clearRect(0, 0, canvas.width, canvas.height);
            this.starsCtx.fillStyle = '#ffffff';
            
            this.stars.forEach(star => {
                // Twinkle effect
                star.alpha += star.twinkleSpeed * star.dir;
                if (star.alpha >= 1) {
                    star.alpha = 1;
                    star.dir = -1;
                } else if (star.alpha <= 0.1) {
                    star.alpha = 0.1;
                    star.dir = 1;
                }
                
                this.starsCtx.save();
                this.starsCtx.globalAlpha = star.alpha;
                this.starsCtx.beginPath();
                this.starsCtx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                this.starsCtx.fill();
                this.starsCtx.restore();
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    },

    resizeStarsBackground() {
        const canvas = document.getElementById('stars-canvas');
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    },

    // ================= ROUTING & MENU =================
    setupNavigation() {
        const navMenu = document.getElementById('nav-menu');
        const mobileToggle = document.getElementById('mobile-menu-toggle');
        const navButtons = document.querySelectorAll('.nav-btn');
        const appLogo = document.getElementById('app-logo');

        // Navigation clicks
        navButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = btn.getAttribute('data-target');
                this.navigateTo(target);
                
                // Close mobile menu if open
                if (navMenu.classList.contains('mobile-open')) {
                    navMenu.classList.remove('mobile-open');
                    mobileToggle.classList.remove('active');
                }
            });
        });

        // Mobile menu toggle click
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('mobile-open');
                mobileToggle.classList.toggle('active');
            });
        }

        // Logo click returns to dashboard
        if (appLogo) {
            appLogo.addEventListener('click', () => {
                this.navigateTo('dashboard');
            });
        }
    },

    navigateTo(targetViewId) {
        // Toggle view sections
        const sections = document.querySelectorAll('.view-section');
        const targetSection = document.getElementById(`${targetViewId}-page`);
        
        if (targetSection) {
            sections.forEach(sec => {
                sec.classList.remove('active-view');
            });
            targetSection.classList.add('active-view');
            
            // Highlight active nav button
            const navButtons = document.querySelectorAll('.nav-btn');
            navButtons.forEach(btn => {
                if (btn.getAttribute('data-target') === targetViewId) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            // Scroll window to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Specific module triggers
            if (targetViewId === 'simulator') {
                if (window.orbitSimulator) {
                    window.orbitSimulator.startPhysicsLoop();
                } else {
                    initOrbitSimulator();
                }
            } else {
                // Pause simulator loops if page switched
                if (window.orbitSimulator) {
                    window.orbitSimulator.pausePhysicsLoop();
                }
            }
        }
    },

    // ================= GENERAL UTILS =================
    loadFactOfDay() {
        const factEl = document.getElementById('daily-fact');
        if (factEl) {
            const randomIndex = Math.floor(Math.random() * this.facts.length);
            factEl.textContent = this.facts[randomIndex];
        }
    },

    updateGlobalProgressUI() {
        const totalLessons = this.lessons.length;
        const finishedCount = Object.keys(this.completedLessons).length;
        
        // Progress calculator weight: Lessons 60%, Quiz 40%
        let progressPercent = Math.round((finishedCount / totalLessons) * 60);
        if (this.quizPassed) {
            progressPercent += 40;
        }

        // Update indicators
        const progressFill = document.getElementById('global-progress-bar');
        const progressLabel = document.getElementById('global-progress-percent');
        const rankEl = document.getElementById('user-rank');

        if (progressFill) progressFill.style.width = progressPercent + '%';
        if (progressLabel) progressLabel.textContent = progressPercent + '% Completado';

        // Rank updates
        if (rankEl) {
            if (progressPercent >= 100) {
                rankEl.textContent = '🏅 Comandante Galáctico';
                rankEl.style.color = 'var(--yellow)';
            } else if (progressPercent >= 50) {
                rankEl.textContent = '🚀 Explorador Cósmico';
                rankEl.style.color = 'var(--cyan)';
            } else if (progressPercent > 0) {
                rankEl.textContent = '🛰️ Cadete del Espacio';
                rankEl.style.color = 'var(--purple)';
            } else {
                rankEl.textContent = 'Novato del Espacio';
                rankEl.style.color = 'var(--text-secondary)';
            }
        }
    },

    // ================= LESSONS SYSTEM =================
    loadLessonsGrid() {
        const lessonsList = document.getElementById('lessons-list');
        if (!lessonsList) return;

        lessonsList.innerHTML = '';
        this.lessons.forEach(les => {
            const isCompleted = this.completedLessons[les.id];
            const card = document.createElement('div');
            card.className = `lesson-card card-glow-cyan`;
            card.id = `lesson-card-${les.id}`;
            card.innerHTML = `
                <div class="lesson-img-placeholder" style="background-color: #070725;">
                    <div class="lesson-badge">${les.difficulty}</div>
                    <div class="lesson-card-icon">${les.icon}</div>
                    <div class="lesson-img-gradient-overlay"></div>
                </div>
                <div class="lesson-info">
                    <h3>${les.title}</h3>
                    <p>${les.summary}</p>
                    <div class="lesson-meta">
                        <span>⏱️ ${les.time}</span>
                        <span class="lesson-completed-status" id="status-${les.id}">
                            ${isCompleted ? '✅ Completada' : '⏳ Pendiente'}
                        </span>
                    </div>
                </div>
            `;
            
            card.addEventListener('click', () => {
                this.openLessonModal(les.id);
            });
            lessonsList.appendChild(card);
        });
    },

    openLessonModal(lessonId) {
        const modal = document.getElementById('lesson-modal');
        if (!modal) return;
        
        this.currentActiveLessonId = lessonId;
        this.currentActiveSlideIndex = 0;
        
        modal.style.display = 'flex';
        this.renderLessonSlide();
        this.setupLessonModalEvents();
    },

    renderLessonSlide() {
        const lesson = this.lessons.find(l => l.id === this.currentActiveLessonId);
        const slideContainer = document.getElementById('slide-container');
        const track = document.getElementById('lesson-progress-track');
        const counter = document.getElementById('slide-counter');
        const prevBtn = document.getElementById('prev-slide-btn');
        const nextBtn = document.getElementById('next-slide-btn');

        if (!lesson || !slideContainer) return;

        const currentSlide = lesson.slides[this.currentActiveSlideIndex];
        
        // Progress slide calculation
        const percent = ((this.currentActiveSlideIndex + 1) / lesson.slides.length) * 100;
        if (track) track.style.width = percent + '%';
        if (counter) counter.textContent = `Slide ${this.currentActiveSlideIndex + 1} de ${lesson.slides.length}`;

        // Render HTML content
        slideContainer.innerHTML = `
            <h3 class="slide-title">${currentSlide.title}</h3>
            <p class="slide-content-text">${currentSlide.text}</p>
            ${currentSlide.graphicHtml || ''}
        `;

        // Exec slider action script if it exists
        if (currentSlide.initScript) {
            currentSlide.initScript();
        }

        // Toggle buttons visibility
        prevBtn.style.visibility = this.currentActiveSlideIndex === 0 ? 'hidden' : 'visible';
        
        if (this.currentActiveSlideIndex === lesson.slides.length - 1) {
            nextBtn.textContent = 'Finalizar Lección';
            nextBtn.classList.remove('btn-primary');
            nextBtn.classList.add('btn-primary'); // Make complete accent
            nextBtn.style.background = 'var(--grad-purple-pink)';
        } else {
            nextBtn.textContent = 'Siguiente';
            nextBtn.style.background = 'var(--grad-cyan-blue)';
        }
    },

    setupLessonModalEvents() {
        const prevBtn = document.getElementById('prev-slide-btn');
        const nextBtn = document.getElementById('next-slide-btn');
        const closeModal = document.getElementById('close-lesson-modal');
        const modal = document.getElementById('lesson-modal');

        // Remove old event listeners by replacing buttons with clones
        const prevClone = prevBtn.cloneNode(true);
        const nextClone = nextBtn.cloneNode(true);
        prevBtn.parentNode.replaceChild(prevClone, prevBtn);
        nextBtn.parentNode.replaceChild(nextClone, nextBtn);

        prevClone.addEventListener('click', () => {
            if (this.currentActiveSlideIndex > 0) {
                this.currentActiveSlideIndex--;
                this.renderLessonSlide();
            }
        });

        nextClone.addEventListener('click', () => {
            const lesson = this.lessons.find(l => l.id === this.currentActiveLessonId);
            if (this.currentActiveSlideIndex < lesson.slides.length - 1) {
                this.currentActiveSlideIndex++;
                this.renderLessonSlide();
            } else {
                // Complete lesson
                this.completedLessons[this.currentActiveLessonId] = true;
                this.updateGlobalProgressUI();
                this.loadLessonsGrid(); // Refresh cards statuses
                modal.style.display = 'none';
            }
        });

        const handleClose = () => {
            modal.style.display = 'none';
        };
        closeModal.onclick = handleClose;
        
        // Click outside modal content exits
        modal.onclick = (e) => {
            if (e.target === modal) {
                handleClose();
            }
        };
    },

    // ================= GLOSSARY SYSTEM =================
    loadGlossaryGrid(filter = 'all', searchQuery = '') {
        const grid = document.getElementById('glossary-grid');
        if (!grid) return;

        grid.innerHTML = '';
        
        // Filter terms
        const filtered = this.glossary.filter(item => {
            const matchesFilter = filter === 'all' || item.category === filter;
            const matchesSearch = item.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  item.desc.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesFilter && matchesSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 2rem;">No se encontraron términos para tu búsqueda.</div>`;
            return;
        }

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'glossary-card';
            
            // Map category tags
            let categoryName = 'General';
            if (item.category === 'planets') categoryName = '🪐 Planetas';
            if (item.category === 'stars') categoryName = '⭐ Estrellas';
            if (item.category === 'physics') categoryName = '🍏 Física';
            if (item.category === 'missions') categoryName = '🛰️ Misiones';

            card.innerHTML = `
                <div class="glossary-card-header">
                    <h3>${item.term}</h3>
                    <span class="glossary-tag">${categoryName}</span>
                </div>
                <p>${item.desc}</p>
            `;
            grid.appendChild(card);
        });
    },

    setupGlossaryFilters() {
        const filtersContainer = document.getElementById('glossary-filters');
        const searchInput = document.getElementById('glossary-search');
        
        if (!filtersContainer || !searchInput) return;

        const buttons = filtersContainer.querySelectorAll('.filter-btn');

        // Button categories click
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.getAttribute('data-filter');
                this.loadGlossaryGrid(filter, searchInput.value);
            });
        });

        // Search inputs
        searchInput.addEventListener('input', () => {
            const activeBtn = filtersContainer.querySelector('.filter-btn.active');
            const filter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
            this.loadGlossaryGrid(filter, searchInput.value);
        });
    },

    // ================= QUIZ ENGINE HOOKS =================
    setupQuizEventListeners() {
        const startBtn = document.getElementById('btn-start-quiz');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                if (window.quizEngine) {
                    window.quizEngine.startQuiz();
                }
            });
        }
    }
};
