document.addEventListener('DOMContentLoaded', () => {
    // Select all the modules in the timeline
    const modules = document.querySelectorAll('.module');
    
    // Add a click event listener to each module
    modules.forEach(module => {
        module.addEventListener('click', () => {
            // Toggle the 'is-flipped' class to trigger the CSS rotation
            module.classList.toggle('is-flipped');
        });
    });

    // Mute button logic
    const bgMusic = document.getElementById('bg-music');
    const muteBtn = document.getElementById('mute-btn');
    const soundWaves = document.getElementById('sound-waves');
    
    if (bgMusic) {
        // Since autoplay might be blocked, set initial volume
        bgMusic.volume = 0.5;
        
        muteBtn.addEventListener('click', () => {
            if (bgMusic.muted) {
                bgMusic.muted = false;
                soundWaves.style.display = 'block';
            } else {
                bgMusic.muted = true;
                soundWaves.style.display = 'none';
            }
        });
    }

    // Modal logic
    const modal = document.getElementById('letter-modal');
    const openLetterBtn = document.getElementById('open-letter-btn');
    const closeLetterBtn = document.getElementById('close-letter-btn');
    
    openLetterBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
    });

    closeLetterBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // Close modal if clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Vals logic
    const valsMusic = document.getElementById('vals-music');
    const playValsBtn = document.getElementById('play-vals-btn');

    if (valsMusic && playValsBtn) {
        playValsBtn.addEventListener('click', () => {
            if (valsMusic.paused) {
                valsMusic.play();
                playValsBtn.textContent = '⏸ Pausar Vals';
                if (bgMusic && !bgMusic.paused) {
                    bgMusic.pause();
                    bgMusic.dataset.wasPlaying = 'true';
                }
            } else {
                valsMusic.pause();
                playValsBtn.textContent = '▶ Reproducir Vals';
                if (bgMusic && bgMusic.dataset.wasPlaying === 'true') {
                    bgMusic.play();
                }
            }
        });
        
        valsMusic.addEventListener('ended', () => {
            playValsBtn.textContent = '▶ Reproducir Vals';
            if (bgMusic && bgMusic.dataset.wasPlaying === 'true') {
                bgMusic.play();
            }
        });
    }
});
