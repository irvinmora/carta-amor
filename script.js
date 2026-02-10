// script.js - Carta de Amor Completa
class LoveLetterApp {
    constructor() {
        this.audio = null;
        this.isPlaying = false;
        this.isMuted = false;
        this.currentTime = 0;
        this.duration = 0;
        this.volume = 0.8;
        this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupElements();
            this.setupAudio();
            this.createFloatingHearts();
            this.typeWriterEffect();
            this.updateFooterYear();
            this.setupEventListeners();
            this.setupMobileOptimizations();
            this.showWelcomeMessage();
        });
    }

    setupElements() {
        this.elements = {
            loveLetter: document.getElementById('loveLetter'),
            btnHeart: document.getElementById('btnHeart'),
            btnMusic: document.getElementById('btnMusic'),
            btnMessage: document.getElementById('btnMessage'),
            musicPlayer: document.getElementById('musicPlayer'),
            specialMessage: document.getElementById('specialMessage'),
            playPauseBtn: document.getElementById('playPauseBtn'),
            rewindBtn: document.getElementById('rewindBtn'),
            forwardBtn: document.getElementById('forwardBtn'),
            volumeBtn: document.getElementById('volumeBtn'),
            volumeSlider: document.getElementById('volumeSlider'),
            progressBar: document.getElementById('progressBar'),
            progressContainer: document.getElementById('progressContainer'),
            currentTime: document.getElementById('currentTime'),
            duration: document.getElementById('duration'),
            audioPlayer: document.getElementById('audioPlayer'),
            audioStatus: document.getElementById('audioStatus'),
            names: document.querySelectorAll('.name')
        };
    }

    setupAudio() {
        this.audio = document.getElementById('angelAudio');
        
        if (!this.audio) {
            console.error('No se encontró el elemento de audio');
            return;
        }

        // Configurar audio principal
        this.audio.volume = this.volume;
        this.audio.muted = false;
        
        // Eventos del audio
        this.audio.addEventListener('loadedmetadata', () => {
            this.duration = this.audio.duration;
            this.updateDurationDisplay();
            this.updateAudioStatus('✅ Música cargada correctamente');
        });

        this.audio.addEventListener('timeupdate', () => {
            this.currentTime = this.audio.currentTime;
            this.updateProgressBar();
            this.updateCurrentTimeDisplay();
        });

        this.audio.addEventListener('ended', () => {
            this.isPlaying = false;
            this.updatePlayPauseButton();
            this.showNotification('🎵 Canción finalizada');
        });

        this.audio.addEventListener('error', (e) => {
            console.error('Error de audio:', this.audio.error);
            this.handleAudioError();
        });

        this.audio.addEventListener('canplay', () => {
            this.updateAudioStatus('✅ Audio listo para reproducir');
        });

        // Configurar UI del reproductor
        if (this.elements.audioPlayer) {
            this.elements.audioPlayer.src = this.audio.src;
        }
        
        // Configurar barra de progreso
        if (this.elements.progressContainer) {
            this.elements.progressContainer.addEventListener('click', (e) => this.handleProgressClick(e));
            this.elements.progressContainer.addEventListener('touchstart', (e) => this.handleProgressClick(e));
        }
    }

    handleAudioError() {
        const error = this.audio.error;
        let message = 'Error al cargar la música';
        
        switch(error.code) {
            case 1:
                message = 'Usuario canceló la carga';
                break;
            case 2:
                message = 'Error de red';
                break;
            case 3:
                message = 'Error al decodificar el archivo';
                break;
            case 4:
                message = 'Formato no soportado';
                break;
        }
        
        this.updateAudioStatus(`❌ ${message}`);
        this.showNotification('🔇 Error de audio - Verifica el archivo');
        
        // Intentar cargar fuente alternativa
        this.tryAlternativeSources();
    }

    tryAlternativeSources() {
        const sources = [
            'audio/elefante-angel.mp3',
            'audio/Elefante - Ángel.mp3',
            'audio/Elefante%20-%20%C3%81ngel.mp3',
            'elefante-angel.mp3',
            'Elefante - Ángel.mp3',
            'musica.mp3'
        ];
        
        let currentIndex = 0;
        const tryNextSource = () => {
            if (currentIndex < sources.length) {
                const source = sources[currentIndex];
                this.updateAudioStatus(`🔍 Probando: ${source}`);
                
                const testAudio = new Audio();
                testAudio.src = source;
                
                testAudio.addEventListener('canplaythrough', () => {
                    this.audio.src = source;
                    this.audio.load();
                    this.updateAudioStatus('✅ Fuente alternativa encontrada');
                }, { once: true });
                
                testAudio.addEventListener('error', () => {
                    currentIndex++;
                    tryNextSource();
                }, { once: true });
                
                testAudio.load();
            } else {
                this.updateAudioStatus('❌ No se encontró ninguna fuente válida');
            }
        };
        
        tryNextSource();
    }

    updateAudioStatus(message) {
        if (this.elements.audioStatus) {
            const icon = message.includes('✅') ? 'fa-check' : 
                        message.includes('🔍') ? 'fa-search' : 
                        message.includes('❌') ? 'fa-times' : 'fa-music';
            
            this.elements.audioStatus.innerHTML = `
                <i class="fas ${icon}"></i> ${message}
            `;
        }
    }

    createFloatingHearts() {
        const container = document.getElementById('floatingHearts');
        if (!container) return;
        
        const heartCount = this.isMobile ? 15 : 25;
        
        for (let i = 0; i < heartCount; i++) {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = '<i class="fas fa-heart"></i>';
            
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = 5 + Math.random() * 8;
            const size = this.isMobile ? 16 + Math.random() * 20 : 20 + Math.random() * 30;
            const colors = ['#e63946', '#ff6b9d', '#d63384', '#ff8fab', '#c77dff'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            heart.style.cssText = `
                left: ${left}%;
                top: ${top}%;
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
                font-size: ${size}px;
                opacity: ${0.2 + Math.random() * 0.4};
                color: ${color};
            `;
            
            container.appendChild(heart);
        }
    }

    typeWriterEffect() {
        if (!this.elements.loveLetter) return;
        
        const text = `Mi querida Josselyn,

Desde que llegaste a mi vida, cada día es más brillante. Tu amor ha transformado mi mundo de manera que nunca imaginé posible. Eres mi sueño hecho realidad, mi paz en la tormenta y la razón de mi felicidad.

Cada latido de mi corazón lleva tu nombre, cada pensamiento tuyo se convierte en mi deseo. Prometo amarte cada día más, cuidarte siempre y hacerte feliz por el resto de nuestros días. Eres y siempre serás mi eterno amor.`;
        
        this.elements.loveLetter.innerHTML = '';
        let i = 0;
        const speed = this.isMobile ? 30 : 20;
        
        const typeWriter = () => {
            if (i < text.length) {
                if (text.charAt(i) === '\n') {
                    this.elements.loveLetter.innerHTML += '<br><br>';
                    i++;
                } else {
                    this.elements.loveLetter.innerHTML += text.charAt(i);
                    i++;
                }
                setTimeout(typeWriter, speed);
            } else {
                this.elements.loveLetter.style.borderRight = 'none';
            }
        };
        
        // Cursor parpadeante
        this.elements.loveLetter.style.borderRight = '2px solid #e63946';
        this.elements.loveLetter.style.paddingRight = '5px';
        this.elements.loveLetter.style.animation = 'blink 1s infinite';
        
        // Definir animación de parpadeo
        const style = document.createElement('style');
        style.textContent = `
            @keyframes blink {
                0%, 100% { border-color: transparent; }
                50% { border-color: #e63946; }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(typeWriter, 500);
    }

    updateFooterYear() {
        const yearElement = document.querySelector('.footer-year');
        if (yearElement) {
            const currentYear = new Date().getFullYear();
            yearElement.textContent = `© ${currentYear} - Con todo mi amor para ti`;
        }
    }

    setupEventListeners() {
        // Botón de corazones
        if (this.elements.btnHeart) {
            this.elements.btnHeart.addEventListener('click', () => this.handleHearts());
            this.elements.btnHeart.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.handleHearts();
            });
        }
        
        // Botón de música
        if (this.elements.btnMusic) {
            this.elements.btnMusic.addEventListener('click', () => this.toggleMusicPlayer());
            this.elements.btnMusic.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.toggleMusicPlayer();
            });
        }
        
        // Botón de mensaje
        if (this.elements.btnMessage) {
            this.elements.btnMessage.addEventListener('click', () => this.toggleSpecialMessage());
            this.elements.btnMessage.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.toggleSpecialMessage();
            });
        }
        
        // Controles del reproductor
        if (this.elements.playPauseBtn) {
            this.elements.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        }
        
        if (this.elements.rewindBtn) {
            this.elements.rewindBtn.addEventListener('click', () => this.rewind());
        }
        
        if (this.elements.forwardBtn) {
            this.elements.forwardBtn.addEventListener('click', () => this.forward());
        }
        
        if (this.elements.volumeBtn) {
            this.elements.volumeBtn.addEventListener('click', () => this.toggleMute());
        }
        
        if (this.elements.volumeSlider) {
            this.elements.volumeSlider.addEventListener('input', (e) => {
                this.volume = e.target.value / 100;
                if (this.audio) {
                    this.audio.volume = this.volume;
                    this.updateVolumeButton();
                }
            });
        }
        
        // Efectos en nombres
        if (this.elements.names) {
            this.elements.names.forEach(name => {
                name.addEventListener('click', (e) => this.handleNameClick(e.target));
                name.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    this.handleNameClick(e.target);
                });
            });
        }
        
        // Redimensionamiento
        window.addEventListener('resize', () => this.handleResize());
        
        // Tecla espacio para play/pause
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && !e.target.matches('input, textarea')) {
                e.preventDefault();
                this.togglePlayPause();
            }
        });
    }

    setupMobileOptimizations() {
        if (!this.isMobile) return;
        
        // Aumentar áreas táctiles
        const interactiveElements = document.querySelectorAll('button, .player-btn, .name');
        interactiveElements.forEach(element => {
            element.style.minHeight = '44px';
            element.style.minWidth = '44px';
        });
        
        // Prevenir zoom no deseado
        let lastTouchEnd = 0;
        document.addEventListener('touchstart', (e) => {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        }, { passive: false });
        
        document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, false);
    }

    handleHearts() {
        const heartCount = this.isMobile ? 10 : 20;
        
        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => this.createHeartAnimation(), i * 100);
        }
        
        const card = document.querySelector('.card');
        card.style.backgroundColor = '#fff5f7';
        card.style.boxShadow = '0 15px 35px rgba(230, 57, 70, 0.3)';
        
        setTimeout(() => {
            card.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            card.style.boxShadow = '0 15px 35px rgba(214, 51, 132, 0.15)';
        }, 1500);
        
        this.showNotification('💖 Enviando todo mi amor para ti, Josselyn 💖');
    }

    toggleMusicPlayer() {
        if (!this.elements.musicPlayer) return;
        
        const isActive = this.elements.musicPlayer.classList.contains('active');
        
        if (!isActive) {
            this.elements.musicPlayer.classList.add('active');
            this.elements.btnMusic.innerHTML = '<i class="fas fa-pause"></i> Pausar canción';
            
            // Iniciar música si no está reproduciéndose
            if (!this.isPlaying && this.audio) {
                this.playAudio();
            }
        } else {
            this.elements.musicPlayer.classList.remove('active');
            this.elements.btnMusic.innerHTML = '<i class="fas fa-play"></i> Escuchar canción';
        }
        
        // Cerrar mensaje especial si está abierto
        if (this.elements.specialMessage) {
            this.elements.specialMessage.classList.remove('active');
        }
    }

    toggleSpecialMessage() {
        if (!this.elements.specialMessage) return;
        
        const isActive = this.elements.specialMessage.classList.contains('active');
        
        if (!isActive) {
            this.elements.specialMessage.classList.add('active');
            this.showNotification('💌 Un mensaje especial para ti, mi amor');
            
            // Cerrar reproductor si está abierto
            if (this.elements.musicPlayer) {
                this.elements.musicPlayer.classList.remove('active');
                this.elements.btnMusic.innerHTML = '<i class="fas fa-play"></i> Escuchar canción';
            }
        } else {
            this.elements.specialMessage.classList.remove('active');
        }
    }

    playAudio() {
        if (!this.audio) return;
        
        this.audio.play()
            .then(() => {
                this.isPlaying = true;
                this.updatePlayPauseButton();
                this.updateAudioStatus('🎵 Reproduciendo: Ángel - Elefante');
            })
            .catch(error => {
                console.error('Error al reproducir:', error);
                
                if (error.name === 'NotAllowedError') {
                    this.showNotification('🔇 Haz clic en cualquier parte y luego en Play');
                    this.updateAudioStatus('👆 Necesita interacción del usuario');
                    
                    const enablePlayback = () => {
                        this.audio.play()
                            .then(() => {
                                this.isPlaying = true;
                                this.updatePlayPauseButton();
                            })
                            .catch(e => console.error('Error persistente:', e));
                        
                        document.removeEventListener('click', enablePlayback);
                        document.removeEventListener('touchstart', enablePlayback);
                    };
                    
                    document.addEventListener('click', enablePlayback);
                    document.addEventListener('touchstart', enablePlayback);
                }
            });
    }

    togglePlayPause() {
        if (!this.audio) return;
        
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
        } else {
            this.playAudio();
        }
        
        this.updatePlayPauseButton();
    }

    updatePlayPauseButton() {
        if (!this.elements.playPauseBtn) return;
        
        const icon = this.elements.playPauseBtn.querySelector('i');
        if (icon) {
            icon.className = this.isPlaying ? 'fas fa-pause' : 'fas fa-play';
        }
    }

    rewind() {
        if (!this.audio) return;
        
        this.audio.currentTime = Math.max(0, this.audio.currentTime - 10);
        this.showNotification('⏪ Retrocediendo 10 segundos');
    }

    forward() {
        if (!this.audio) return;
        
        this.audio.currentTime = Math.min(this.duration, this.audio.currentTime + 10);
        this.showNotification('⏩ Avanzando 10 segundos');
    }

    toggleMute() {
        if (!this.audio) return;
        
        this.isMuted = !this.isMuted;
        this.audio.muted = this.isMuted;
        this.updateVolumeButton();
        
        this.showNotification(this.isMuted ? '🔇 Sonido silenciado' : '🔊 Sonido activado');
    }

    updateVolumeButton() {
        if (!this.elements.volumeBtn || !this.audio) return;
        
        const icon = this.elements.volumeBtn.querySelector('i');
        if (!icon) return;
        
        if (this.audio.muted || this.audio.volume === 0) {
            icon.className = 'fas fa-volume-mute';
        } else if (this.audio.volume < 0.5) {
            icon.className = 'fas fa-volume-down';
        } else {
            icon.className = 'fas fa-volume-up';
        }
    }

    handleProgressClick(e) {
        if (!this.audio || !this.duration) return;
        
        const rect = this.elements.progressContainer.getBoundingClientRect();
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clickPosition = (clientX - rect.left) / rect.width;
        this.audio.currentTime = clickPosition * this.duration;
    }

    updateProgressBar() {
        if (!this.elements.progressBar || !this.duration) return;
        
        const progress = (this.currentTime / this.duration) * 100;
        this.elements.progressBar.style.width = `${progress}%`;
    }

    updateCurrentTimeDisplay() {
        if (!this.elements.currentTime) return;
        
        this.elements.currentTime.textContent = this.formatTime(this.currentTime);
    }

    updateDurationDisplay() {
        if (!this.elements.duration) return;
        
        this.elements.duration.textContent = this.formatTime(this.duration);
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    createHeartAnimation() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        
        const colors = ['#e63946', '#ff6b9d', '#d63384', '#ff8fab', '#c77dff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        const size = this.isMobile ? 15 + Math.random() * 25 : 20 + Math.random() * 30;
        const startX = Math.random() * window.innerWidth;
        const horizontalMovement = (Math.random() - 0.5) * 200;
        
        heart.style.cssText = `
            position: fixed;
            font-size: ${size}px;
            color: ${color};
            left: ${startX}px;
            top: 100%;
            opacity: 0.9;
            z-index: 9999;
            pointer-events: none;
            transform: translateY(0);
        `;
        
        document.body.appendChild(heart);
        
        const animation = heart.animate([
            { 
                transform: 'translateY(0) translateX(0) scale(1) rotate(0deg)', 
                opacity: 1 
            },
            { 
                transform: `translateY(-${window.innerHeight}px) translateX(${horizontalMovement}px) scale(1.5) rotate(${Math.random() * 360}deg)`, 
                opacity: 0 
            }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
        });
        
        animation.onfinish = () => heart.remove();
    }

    handleNameClick(nameElement) {
        nameElement.style.transform = 'scale(1.1)';
        nameElement.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            nameElement.style.transform = 'scale(1)';
        }, 300);
        
        for (let i = 0; i < (this.isMobile ? 10 : 15); i++) {
            setTimeout(() => this.createHeartAnimation(), i * 100);
        }
        
        if (nameElement.classList.contains('name-1')) {
            this.showNotification('💝 Josselyn, eres el amor de mi vida 💝');
        } else {
            this.showNotification('💌 Te amo con todo mi corazón, Josselyn 💌');
        }
    }

    showNotification(message) {
        const existing = document.querySelectorAll('.notification');
        existing.forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            bottom: ${this.isMobile ? '20px' : '30px'};
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, rgba(230, 57, 70, 0.95), rgba(214, 51, 132, 0.95));
            color: white;
            padding: ${this.isMobile ? '12px 20px' : '15px 30px'};
            border-radius: 50px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            z-index: 10000;
            font-weight: 500;
            font-size: ${this.isMobile ? '0.9rem' : '1.1rem'};
            text-align: center;
            backdrop-filter: blur(10px);
            border: 2px solid #ffcdd2;
            max-width: ${this.isMobile ? '90%' : '80%'};
            word-wrap: break-word;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.style.opacity = '1', 10);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    handleResize() {
        this.isMobile = window.innerWidth <= 768;
    }

    showWelcomeMessage() {
        setTimeout(() => {
            this.showNotification('💝 Bienvenida a tu carta de amor, Josselyn 💝');
        }, 1500);
    }
}

// Inicializar la aplicación
const app = new LoveLetterApp();

// Estilos para notificaciones
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .notification {
            animation: notificationPulse 2s infinite;
        }
        
        @keyframes notificationPulse {
            0% { box-shadow: 0 5px 20px rgba(0,0,0,0.3); }
            50% { box-shadow: 0 5px 25px rgba(230, 57, 70, 0.5); }
            100% { box-shadow: 0 5px 20px rgba(0,0,0,0.3); }
        }
    </style>
`);

// Animación de entrada
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Prevenir que la música siga sonando al cerrar
window.addEventListener('beforeunload', () => {
    if (app.audio && app.isPlaying) {
        app.audio.pause();
    }
});