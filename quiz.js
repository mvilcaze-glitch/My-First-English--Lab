/**
 * AstroVenture - Space Cadet Quiz Challenge Engine
 */

class QuizEngine {
    constructor() {
        this.questions = [
            {
                text: "¿Cuál es el planeta más masivo y grande de nuestro sistema solar?",
                options: [
                    "Saturno",
                    "Júpiter",
                    "Neptuno",
                    "Tierra"
                ],
                correct: 1, // Júpiter
                explanation: "Júpiter es el planeta más grande. Su masa es más del doble de la de todos los demás planetas del sistema solar combinados."
            },
            {
                text: "¿Qué fuerza física invisible descubierta por Newton mantiene a los planetas en órbita alrededor del Sol?",
                options: [
                    "Magnetismo estelar",
                    "Fuerza centrífuga solar",
                    "Fuerza de Gravedad",
                    "Presión de radiación lumínica"
                ],
                correct: 2, // Gravedad
                explanation: "La fuerza de gravedad es la atracción mutua entre masas. Mantiene a la Luna con la Tierra y a los planetas con el Sol."
            },
            {
                text: "¿Por qué la luz no puede escapar de la atracción de un agujero negro?",
                options: [
                    "Porque la gravedad es tan fuerte que la velocidad de escape requerida supera a la velocidad de la luz.",
                    "Porque la luz choca contra la materia oscura concentrada en su superficie.",
                    "Porque el horizonte de sucesos funciona como un espejo perfecto reflejando los rayos.",
                    "Porque los agujeros negros consumen el oxígeno necesario para que la luz viaje."
                ],
                correct: 0, // A
                explanation: "El horizonte de sucesos define el límite donde la gravedad de la singularidad es tan alta que la velocidad de escape necesaria es superior a 300,000 km/s (velocidad de la luz)."
            },
            {
                text: "¿Qué ocurre con la trayectoria de una nave si es lanzada a una velocidad superior a la velocidad de escape de un planeta?",
                options: [
                    "Caerá en espiral hacia el centro gravitacional.",
                    "Orbitará en una elipse perfectamente estable y cerrada.",
                    "Escapará para siempre de la influencia del planeta describiendo una trayectoria hiperbólica.",
                    "Se desintegrará inmediatamente debido a la fricción orbital."
                ],
                correct: 2, // C
                explanation: "Al superar la velocidad de escape, el objeto rompe la ligadura gravitatoria del cuerpo masivo y viaja al espacio interestelar en una trayectoria abierta."
            },
            {
                text: "¿Aproximadamente cuánto tiempo tarda en llegar a la Tierra la luz emitida por el Sol?",
                options: [
                    "8 segundos",
                    "8 minutos",
                    "8 horas",
                    "1 año luz"
                ],
                correct: 1, // 8 min
                explanation: "La luz viaja a unos 300,000 km/s. Como la distancia media Tierra-Sol es de 150 millones de km, el viaje de los fotones toma unos 8 minutos y 20 segundos."
            },
            {
                text: "¿Qué científico revolucionó la física al proponer que la gravedad es en realidad la curvatura del tejido del espacio-tiempo?",
                options: [
                    "Isaac Newton",
                    "Galileo Galilei",
                    "Albert Einstein",
                    "Johannes Kepler"
                ],
                correct: 2, // Einstein
                explanation: "Albert Einstein propuso la Teoría de la Relatividad General en 1915, redefiniendo la gravedad como la deformación del espacio-tiempo causada por las masas."
            }
        ];

        this.currentIndex = 0;
        this.score = 0;
        this.selectedOption = null;
        this.hasAnswered = false;
        
        // Web Audio Context placeholder
        this.audioCtx = null;
    }

    initAudio() {
        if (!this.audioCtx) {
            // Lazy initialization of audio context due to browser autoplay policies
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // Sound Synthesizers
    playFeedbackSound(isCorrect) {
        try {
            this.initAudio();
            if (this.audioCtx.state === 'suspended') {
                this.audioCtx.resume();
            }

            const osc = this.audioCtx.createOscillator();
            const gainNode = this.audioCtx.createGain();
            
            osc.connect(gainNode);
            gainNode.connect(this.audioCtx.destination);
            
            const now = this.audioCtx.currentTime;

            if (isCorrect) {
                // Happy major third chime
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(523.25, now); // C5
                osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
                osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
                
                gainNode.gain.setValueAtTime(0.15, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
                
                osc.start(now);
                osc.stop(now + 0.4);
            } else {
                // Descending buzz
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(220, now); // A3
                osc.frequency.linearRampToValueAtTime(110, now + 0.3); // A2
                
                gainNode.gain.setValueAtTime(0.15, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
                
                osc.start(now);
                osc.stop(now + 0.4);
            }
        } catch (e) {
            console.warn('Audio synthesis not supported or blocked: ', e);
        }
    }

    playVictorySound() {
        try {
            this.initAudio();
            const now = this.audioCtx.currentTime;
            
            const playTone = (freq, start, duration) => {
                const osc = this.audioCtx.createOscillator();
                const gainNode = this.audioCtx.createGain();
                osc.connect(gainNode);
                gainNode.connect(this.audioCtx.destination);
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + start);
                gainNode.gain.setValueAtTime(0.12, now + start);
                gainNode.gain.exponentialRampToValueAtTime(0.001, now + start + duration - 0.02);
                osc.start(now + start);
                osc.stop(now + start + duration);
            };

            // Melodic arpeggio fanfare
            playTone(261.63, 0, 0.15); // C4
            playTone(329.63, 0.12, 0.15); // E4
            playTone(392.00, 0.24, 0.15); // G4
            playTone(523.25, 0.36, 0.4); // C5
            playTone(659.25, 0.48, 0.5); // E5
        } catch (e) {
            console.warn(e);
        }
    }

    startQuiz() {
        this.initAudio();
        this.currentIndex = 0;
        this.score = 0;
        this.selectedOption = null;
        this.hasAnswered = false;

        // Transitions views
        this.switchSubView('question');
        this.loadQuestion();
    }

    switchSubView(view) {
        const startView = document.getElementById('quiz-start-view');
        const questionView = document.getElementById('quiz-question-view');
        const resultsView = document.getElementById('quiz-results-view');

        startView.classList.remove('active-subview');
        questionView.classList.remove('active-subview');
        resultsView.classList.remove('active-subview');

        if (view === 'start') startView.classList.add('active-subview');
        if (view === 'question') questionView.classList.add('active-subview');
        if (view === 'results') resultsView.classList.add('active-subview');
    }

    loadQuestion() {
        this.selectedOption = null;
        this.hasAnswered = false;

        const q = this.questions[this.currentIndex];
        
        // Progress display
        const progressFill = document.getElementById('quiz-progress-fill');
        const questionNum = document.getElementById('quiz-question-number');
        const questionText = document.getElementById('quiz-question-text');
        const optionsContainer = document.getElementById('quiz-options-container');
        const submitBtn = document.getElementById('btn-submit-answer');
        const nextBtn = document.getElementById('btn-next-question');
        const feedbackBox = document.getElementById('quiz-feedback-box');

        if (progressFill) {
            const percent = (this.currentIndex / this.questions.length) * 100;
            progressFill.style.width = percent + '%';
        }
        if (questionNum) {
            questionNum.textContent = `Pregunta ${this.currentIndex + 1} de ${this.questions.length}`;
        }
        if (questionText) questionText.textContent = q.text;

        // Load option buttons
        if (optionsContainer) {
            optionsContainer.innerHTML = '';
            q.options.forEach((opt, idx) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.innerHTML = `
                    <span>${opt}</span>
                    <span class="option-marker"></span>
                `;
                btn.addEventListener('click', () => this.selectOption(idx, btn));
                optionsContainer.appendChild(btn);
            });
        }

        // Reset submit action buttons
        if (submitBtn) {
            submitBtn.style.display = 'block';
            submitBtn.disabled = true;
        }
        if (nextBtn) nextBtn.style.display = 'none';
        if (feedbackBox) {
            feedbackBox.className = 'quiz-feedback-box';
        }
    }

    selectOption(index, buttonEl) {
        if (this.hasAnswered) return;

        this.selectedOption = index;
        
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach(btn => btn.classList.remove('selected'));
        buttonEl.classList.add('selected');

        const submitBtn = document.getElementById('btn-submit-answer');
        if (submitBtn) submitBtn.disabled = false;
    }

    submitAnswer() {
        if (this.selectedOption === null || this.hasAnswered) return;
        this.hasAnswered = true;

        const q = this.questions[this.currentIndex];
        const isCorrect = this.selectedOption === q.correct;
        
        const submitBtn = document.getElementById('btn-submit-answer');
        const nextBtn = document.getElementById('btn-next-question');
        const feedbackBox = document.getElementById('quiz-feedback-box');
        const fbIcon = document.getElementById('feedback-icon');
        const fbText = document.getElementById('feedback-text');

        // Play synth audio feedback
        this.playFeedbackSound(isCorrect);

        // Highlight options in UI
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach((btn, idx) => {
            btn.classList.remove('selected');
            if (idx === q.correct) {
                btn.classList.add('correct');
                btn.querySelector('.option-marker').textContent = '✔';
                btn.querySelector('.option-marker').style.color = 'var(--green)';
            } else if (idx === this.selectedOption) {
                btn.classList.add('incorrect');
                btn.querySelector('.option-marker').textContent = '✘';
                btn.querySelector('.option-marker').style.color = 'var(--pink)';
            }
        });

        // Load feedback box info
        if (isCorrect) {
            this.score++;
            if (feedbackBox) feedbackBox.className = 'quiz-feedback-box correct-fb';
            if (fbIcon) fbIcon.textContent = '🚀';
            if (fbText) fbText.innerHTML = `<strong>¡Correcto!</strong> ${q.explanation}`;
        } else {
            if (feedbackBox) feedbackBox.className = 'quiz-feedback-box incorrect-fb';
            if (fbIcon) fbIcon.textContent = '🛰️';
            if (fbText) fbText.innerHTML = `<strong>Incorrecto.</strong> ${q.explanation}`;
        }

        // Toggle buttons
        if (submitBtn) submitBtn.style.display = 'none';
        if (nextBtn) {
            nextBtn.style.display = 'block';
            if (this.currentIndex === this.questions.length - 1) {
                nextBtn.textContent = 'Ver Resultados';
            } else {
                nextBtn.textContent = 'Siguiente Pregunta';
            }
        }
    }

    nextQuestion() {
        this.currentIndex++;
        if (this.currentIndex < this.questions.length) {
            this.loadQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        this.switchSubView('results');

        const isPass = this.score >= 5; // 80%+ threshold
        const resultsIcon = document.getElementById('results-icon');
        const resultsTitle = document.getElementById('results-title');
        const resultsDesc = document.getElementById('results-description');
        const correctCount = document.getElementById('correct-count');
        const certBox = document.getElementById('certificate-box');

        if (correctCount) correctCount.textContent = this.score;

        if (isPass) {
            // Updated state
            app.quizPassed = true;
            app.updateGlobalProgressUI();

            this.playVictorySound();
            
            if (resultsIcon) resultsIcon.textContent = '🎓';
            if (resultsTitle) resultsTitle.textContent = '¡Felicidades, has aprobado!';
            if (resultsDesc) resultsDesc.innerHTML = `Respondiste correctamente <strong id="correct-count">${this.score}</strong> de ${this.questions.length} preguntas.<br>Has demostrado conocimientos dignos de un explorador estelar.`;
            
            // Show certificate generation
            if (certBox) certBox.style.display = 'flex';
            this.drawCertificate('Explorador Estelar');
        } else {
            if (resultsIcon) resultsIcon.textContent = '🛰️';
            if (resultsTitle) resultsTitle.textContent = 'No lograste aprobar esta vez';
            if (resultsDesc) resultsDesc.innerHTML = `Respondiste correctamente <strong id="correct-count">${this.score}</strong> de ${this.questions.length} preguntas.<br>Necesitas al menos 5 respuestas correctas para obtener tu certificado espacial. ¡Vuelve a repasar las lecciones e inténtalo!`;
            
            // Hide certificate generation
            if (certBox) certBox.style.display = 'none';
        }
    }

    drawCertificate(name) {
        const canvas = document.getElementById('cert-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;

        // 1. Draw Space background
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#07071c');
        grad.addColorStop(1, '#020207');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // 2. Draw stars in background
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 40; i++) {
            const x = Math.sin(i * 199.12) * w/2 + w/2;
            const y = Math.cos(i * 355.23) * h/2 + h/2;
            ctx.globalAlpha = Math.abs(Math.sin(i)) * 0.7;
            ctx.beginPath();
            ctx.arc(x, y, Math.abs(Math.sin(i)) * 1.2 + 0.4, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1.0;

        // 3. Draw border
        ctx.strokeStyle = '#00f2fe';
        ctx.lineWidth = 4;
        ctx.strokeRect(15, 15, w - 30, h - 30);
        
        // Inner gold border
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 1;
        ctx.strokeRect(22, 22, w - 44, h - 44);

        // 4. Draw corner sci-fi geometries
        const corners = [
            [22, 22, 1, 1],
            [w - 22, 22, -1, 1],
            [22, h - 22, 1, -1],
            [w - 22, h - 22, -1, -1]
        ];
        
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2;
        corners.forEach(([cx, cy, sx, sy]) => {
            ctx.beginPath();
            ctx.moveTo(cx, cy + sy * 20);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx + sx * 20, cy);
            ctx.stroke();
        });

        // 5. Title Text
        ctx.textAlign = 'center';
        
        // Academy header label
        ctx.font = 'bold 11px "Orbitron", "Courier New", sans-serif';
        ctx.fillStyle = '#9ea4c1';
        ctx.fillText('ACADEMIA ESPACIAL ASTROVENTURE', w / 2, 60);

        // Certificate tag line
        ctx.font = '900 24px "Orbitron", Arial, sans-serif';
        const titleGrad = ctx.createLinearGradient(w/2 - 150, 0, w/2 + 150, 0);
        titleGrad.addColorStop(0, '#00f2fe');
        titleGrad.addColorStop(1, '#ffd700');
        ctx.fillStyle = titleGrad;
        ctx.fillText('CERTIFICADO DE EXPLORACIÓN', w / 2, 105);

        // Award subtitle
        ctx.font = 'normal 13px "Outfit", sans-serif';
        ctx.fillStyle = '#f0f0fa';
        ctx.fillText('Este documento oficial certifica que:', w / 2, 150);

        // Student's Name
        ctx.font = 'bold 28px "Outfit", Arial, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00f2fe';
        ctx.fillText(name, w / 2, 200);
        ctx.shadowBlur = 0; // Reset shadow

        // Underline under name
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.4)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w / 2 - 150, 212);
        ctx.lineTo(w / 2 + 150, 212);
        ctx.stroke();

        // Core qualification text
        ctx.font = 'normal 11px "Inter", sans-serif';
        ctx.fillStyle = '#9ea4c1';
        
        const lines = [
            "Ha completado exitosamente todas las lecciones del espacio profundo,",
            "comprendiendo el comportamiento físico de los planetas y las singularidades,",
            "y demostrando el rango académico de Explorador Galáctico."
        ];
        
        lines.forEach((line, index) => {
            ctx.fillText(line, w / 2, 248 + index * 18);
        });

        // 6. Signatures & Date
        const currentDate = new Date().toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        ctx.font = 'italic 10px "Inter", sans-serif';
        ctx.fillStyle = '#676d8b';
        ctx.fillText(`Emitido el ${currentDate}`, w / 2, 320);

        // Director Signature line
        ctx.strokeStyle = 'rgba(158, 164, 193, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(100, 360);
        ctx.lineTo(240, 360);
        ctx.moveTo(w - 240, 360);
        ctx.lineTo(w - 100, 360);
        ctx.stroke();

        ctx.font = 'normal 9px "Orbitron", sans-serif';
        ctx.fillStyle = '#f857a6';
        ctx.fillText('AstroVenture Core', 170, 350);
        ctx.fillStyle = '#9ea4c1';
        ctx.fillText('FIRMA DEL ACADEMIA', 170, 372);

        ctx.font = 'italic 12px "Courier New", monospace';
        ctx.fillStyle = '#00f2fe';
        ctx.fillText('G. Gravity', w - 170, 350);
        ctx.font = 'normal 9px "Orbitron", sans-serif';
        ctx.fillStyle = '#9ea4c1';
        ctx.fillText('DIRECTOR DE MISIÓN', w - 170, 372);
    }
}

// Global initialization and setup of hooks
window.addEventListener('DOMContentLoaded', () => {
    window.quizEngine = new QuizEngine();

    // Setup action triggers
    const submitBtn = document.getElementById('btn-submit-answer');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            window.quizEngine.submitAnswer();
        });
    }

    const nextBtn = document.getElementById('btn-next-question');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            window.quizEngine.nextQuestion();
        });
    }

    const retryBtn = document.getElementById('btn-retry-quiz');
    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            window.quizEngine.startQuiz();
        });
    }

    // Certificate text change updates preview
    const generateBtn = document.getElementById('btn-generate-cert');
    const nameInput = document.getElementById('cert-name-input');
    
    if (generateBtn && nameInput) {
        generateBtn.addEventListener('click', () => {
            const name = nameInput.value.trim() || 'Explorador Estelar';
            window.quizEngine.drawCertificate(name);
        });
    }

    // Download certificate button hook
    const downloadBtn = document.getElementById('btn-download-cert');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const canvas = document.getElementById('cert-canvas');
            if (canvas) {
                const dataUrl = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.download = 'AstroVenture-Certificado.png';
                link.href = dataUrl;
                link.click();
            }
        });
    }
});
