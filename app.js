const subjectsData = {
    mathematics: {
        id: 'mathematics',
        title: 'Mathematics ➗',
        questions: [
            { id: 1, type: 'mcq', q: 'If x = 5, what is 2x + 10?', options: ['15', '20', '25', '30'], answer: 1 },
            { id: 2, type: 'mcq', q: 'Which is the derivative of sin(x)?', options: ['cos(x)', '-cos(x)', 'tan(x)', '-sin(x)'], answer: 0 },
            { id: 3, type: 'tf', q: 'True or False: The determinant of an identity matrix is always 1.', options: ['True', 'False'], answer: 0 },
            { id: 4, type: 'mcq', q: 'What is the sum of angles in a triangle?', options: ['90°', '180°', '270°', '360°'], answer: 1 },
            { id: 5, type: 'mcq', q: 'Which matrix has a determinant of 0?', options: ['Identity Matrix', 'Singular Matrix', 'Orthogonal Matrix', 'Diagonal Matrix'], answer: 1 },
            { id: 6, type: 'mcq', q: 'What is the dot product of two perpendicular vectors?', options: ['1', '0', '-1', 'Infinity'], answer: 1 },
            { id: 7, type: 'tf', q: 'Integration is the reverse process of differentiation.', options: ['True', 'False'], answer: 0 },
            { id: 8, type: 'mcq', q: 'What does the Pythagorean theorem calculate?', options: ['Area of a circle', 'Volume of a sphere', 'Hypotenuse of a right-angled triangle', 'Roots of a quadratic equation'], answer: 2 },
            { id: 9, type: 'mcq', q: 'What is the value of pi (π) up to two decimal places?', options: ['3.12', '3.14', '3.16', '3.18'], answer: 1 },
            { id: 10, type: 'sc', q: 'Imagine teaching algebra: Which analogy works best for solving equations?', options: ['A balancing scale', 'A puzzle', 'A recipe', 'A race'], answer: 0 }
        ]
    },
    'digital-electronics': {
        id: 'digital-electronics',
        title: 'Digital Electronics 🔌',
        questions: [
            { id: 1, type: 'mcq', q: 'Which logic gate outputs 1 only when all inputs are 1?', options: ['OR gate', 'AND gate', 'XOR gate', 'NOR gate'], answer: 1 },
            { id: 2, type: 'tf', q: 'True or False: A flip-flop is a combinational circuit.', options: ['True', 'False'], answer: 1 },
            { id: 3, type: 'mcq', q: 'What is the binary equivalent of decimal 10?', options: ['1010', '1001', '1100', '1111'], answer: 0 },
            { id: 4, type: 'mcq', q: 'Which of these is a Universal Gate?', options: ['AND', 'OR', 'NAND', 'XOR'], answer: 2 },
            { id: 5, type: 'mcq', q: 'How many states does a JK flip-flop have?', options: ['1', '2', '3', '4'], answer: 3 },
            { id: 6, type: 'mcq', q: 'What does a multiplexer do?', options: ['Converts AC to DC', 'Selects one of many inputs', 'Amplifies a signal', 'Stores data'], answer: 1 },
            { id: 7, type: 'tf', q: 'Boolean algebra uses only 0s and 1s.', options: ['True', 'False'], answer: 0 },
            { id: 8, type: 'mcq', q: 'Which IC is commonly used as a 555 timer?', options: ['NE555', 'LM324', '74HC08', 'ATmega328'], answer: 0 },
            { id: 9, type: 'mcq', q: 'What does a shift register do?', options: ['Adds numbers', 'Stores and shifts data', 'Converts analog to digital', 'Filters noise'], answer: 1 },
            { id: 10, type: 'sc', q: 'Teaching Boolean Algebra: Best analogy for an OR gate?', options: ['Two switches in series', 'Two switches in parallel', 'A single switch', 'A faulty switch'], answer: 1 }
        ]
    },
    'electronics-communication': {
        id: 'electronics-communication',
        title: 'Electronics & Comm 📡',
        questions: [
            { id: 1, type: 'mcq', q: 'Which component allows current to flow in only one direction?', options: ['Resistor', 'Capacitor', 'Diode', 'Inductor'], answer: 2 },
            { id: 2, type: 'mcq', q: 'What is the primary function of a transistor?', options: ['Store energy', 'Amplify or switch signals', 'Block DC current', 'Generate heat'], answer: 1 },
            { id: 3, type: 'tf', q: 'AM stands for Amplitude Modulation.', options: ['True', 'False'], answer: 0 },
            { id: 4, type: 'mcq', q: 'Which modulation technique is most robust against noise?', options: ['AM', 'FM', 'PM', 'ASK'], answer: 1 },
            { id: 5, type: 'mcq', q: 'What is the basic unit of a signal\'s frequency?', options: ['Watts', 'Volts', 'Hertz', 'Ohms'], answer: 2 },
            { id: 6, type: 'tf', q: 'Optic fiber communication uses light to transmit data.', options: ['True', 'False'], answer: 0 },
            { id: 7, type: 'mcq', q: 'What device converts electrical signals into sound?', options: ['Microphone', 'Speaker', 'Antenna', 'Oscillator'], answer: 1 },
            { id: 8, type: 'mcq', q: 'Which band is typically used for satellite TV?', options: ['AM radio', 'VHF', 'Ku band', 'LF'], answer: 2 },
            { id: 9, type: 'mcq', q: 'What is a Zener diode mainly used for?', options: ['Light emission', 'Current amplification', 'Voltage regulation', 'Signal mixing'], answer: 2 },
            { id: 10, type: 'sc', q: 'Teaching Modulation: Best analogy for a carrier wave?', options: ['A letter inside an envelope', 'The postman carrying the letter', 'The ink on the letter', 'The pen used to write'], answer: 1 }
        ]
    },
    physics: {
        id: 'physics',
        title: 'Physics ⚛️',
        questions: [
            { id: 1, type: 'mcq', q: 'What is the standard unit of force?', options: ['Watt', 'Joule', 'Newton', 'Pascal'], answer: 2 },
            { id: 2, type: 'mcq', q: 'Which law states that for every action, there is an equal and opposite reaction?', options: ['Newton\'s First Law', 'Newton\'s Second Law', 'Newton\'s Third Law', 'Law of Gravity'], answer: 2 },
            { id: 3, type: 'tf', q: 'Sound can travel through a vacuum.', options: ['True', 'False'], answer: 1 },
            { id: 4, type: 'mcq', q: 'What is the speed of light in a vacuum?', options: ['300,000 km/s', '150,000 km/s', '1,000 km/s', '3,000,000 km/s'], answer: 0 },
            { id: 5, type: 'mcq', q: 'Energy of motion is called what?', options: ['Potential Energy', 'Kinetic Energy', 'Thermal Energy', 'Nuclear Energy'], answer: 1 },
            { id: 6, type: 'mcq', q: 'Which particle has a negative charge?', options: ['Proton', 'Neutron', 'Electron', 'Photon'], answer: 2 },
            { id: 7, type: 'tf', q: 'Gravity is the strongest of the four fundamental forces.', options: ['True', 'False'], answer: 1 },
            { id: 8, type: 'mcq', q: 'What device measures atmospheric pressure?', options: ['Thermometer', 'Barometer', 'Hygrometer', 'Anemometer'], answer: 1 },
            { id: 9, type: 'mcq', q: 'Bending of light as it passes from one medium to another is called?', options: ['Reflection', 'Refraction', 'Diffraction', 'Dispersion'], answer: 1 },
            { id: 10, type: 'sc', q: 'Teaching Inertia: Best way to demonstrate it?', options: ['Dropping a feather', 'Pulling a tablecloth from under dishes', 'Rolling a ball up a hill', 'Boiling water'], answer: 1 }
        ]
    },
    'computer-science': {
        id: 'computer-science',
        title: 'Computer Science 💻',
        questions: [
            { id: 1, type: 'mcq', q: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Machine Language', 'Hyperlink Text Module Language'], answer: 0 },
            { id: 2, type: 'mcq', q: 'Which data structure follows LIFO (Last In First Out)?', options: ['Queue', 'Tree', 'Stack', 'Graph'], answer: 2 },
            { id: 3, type: 'tf', q: 'A loop that never ends is called an infinite loop.', options: ['True', 'False'], answer: 0 },
            { id: 4, type: 'mcq', q: 'Which of these is NOT a programming language?', options: ['Python', 'Java', 'HTML', 'C++'], answer: 2 },
            { id: 5, type: 'mcq', q: 'What is the time complexity of binary search?', options: ['O(1)', 'O(n)', 'O(n log n)', 'O(log n)'], answer: 3 },
            { id: 6, type: 'mcq', q: 'What do we call a blueprint for an object in OOP?', options: ['Function', 'Method', 'Class', 'Variable'], answer: 2 },
            { id: 7, type: 'tf', q: 'An array stores elements inside contiguous memory locations.', options: ['True', 'False'], answer: 0 },
            { id: 8, type: 'mcq', q: 'What separates variables from values in JavaScript?', options: ['An equal sign (=)', 'A comma (,)', 'A semicolon (;)', 'A colon (:)'], answer: 0 },
            { id: 9, type: 'mcq', q: 'What does an algorithm represent?', options: ['Hardware', 'A step-by-step procedure to solve a problem', 'A database', 'A compiler'], answer: 1 },
            { id: 10, type: 'sc', q: 'Teaching Recursion: Best visual metaphor?', options: ['A train on a track', 'Russian nesting dolls', 'A light switch', 'A bucket of water'], answer: 1 }
        ]
    },
    'electrical-engineering': {
        id: 'electrical-engineering',
        title: 'Electrical Engineering ⚡',
        questions: [
            { id: 1, type: 'mcq', q: 'Voltage is also known as:', options: ['Current', 'Resistance', 'Potential Difference', 'Power'], answer: 2 },
            { id: 2, type: 'mcq', q: 'What does Ohm\'s Law state?', options: ['V = I/R', 'V = I*R', 'P = V*I', 'R = V*P'], answer: 1 },
            { id: 3, type: 'tf', q: 'A transformer works on DC voltage.', options: ['True', 'False'], answer: 1 },
            { id: 4, type: 'mcq', q: 'What is the unit of power?', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], answer: 3 },
            { id: 5, type: 'mcq', q: 'Which type of current comes from a battery?', options: ['AC', 'DC', 'Pulsating DC', 'RF'], answer: 1 },
            { id: 6, type: 'mcq', q: 'What protects a circuit from overcurrent?', options: ['Capacitor', 'Inductor', 'Fuse/Circuit Breaker', 'Diode'], answer: 2 },
            { id: 7, type: 'tf', q: 'An open circuit has infinite resistance.', options: ['True', 'False'], answer: 0 },
            { id: 8, type: 'mcq', q: 'What does a motor do?', options: ['Electrical to Mechanical energy', 'Mechanical to Electrical energy', 'Heat to Light', 'Stores charge'], answer: 0 },
            { id: 9, type: 'mcq', q: 'Which color wire is typically used for Ground in AC wiring?', options: ['Red', 'Black', 'Green/Yellow', 'Blue'], answer: 2 },
            { id: 10, type: 'sc', q: 'Teaching Voltage and Current: Best analogy?', options: ['Water pressure and water flow', 'Wind and rain', 'Heat and cold', 'Light and darkness'], answer: 0 }
        ]
    },
    'general-knowledge': {
        id: 'general-knowledge',
        title: 'General Knowledge 🌎',
        questions: [
            { id: 1, type: 'mcq', q: 'Whose birthday is celebrated as Teachers\' Day in India?', options: ['Mahatma Gandhi', 'Dr. APJ Abdul Kalam', 'Dr. Sarvepalli Radhakrishnan', 'Jawaharlal Nehru'], answer: 2 },
            { id: 2, type: 'mcq', q: 'World Teachers\' Day is celebrated on:', options: ['September 5', 'October 5', 'November 14', 'December 25'], answer: 1 },
            { id: 3, type: 'tf', q: 'Education is the most powerful weapon which you can use to change the world. (Quote by Nelson Mandela)', options: ['True', 'False'], answer: 0 },
            { id: 4, type: 'mcq', q: 'What is the capital of Australia?', options: ['Sydney', 'Canberra', 'Melbourne', 'Perth'], answer: 1 },
            { id: 5, type: 'mcq', q: 'Which is the largest ocean on Earth?', options: ['Atlantic', 'Indian', 'Pacific', 'Arctic'], answer: 2 },
            { id: 6, type: 'mcq', q: 'Who painted the Mona Lisa?', options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Claude Monet'], answer: 2 },
            { id: 7, type: 'tf', q: 'A group of crows is called a "murder".', options: ['True', 'False'], answer: 0 },
            { id: 8, type: 'mcq', q: 'What is the chemical symbol for Gold?', options: ['Go', 'Au', 'Ag', 'Gd'], answer: 1 },
            { id: 9, type: 'mcq', q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], answer: 1 },
            { id: 10, type: 'sc', q: 'What is the best gift a teacher can ever receive?', options: ['An expensive pen', 'A student\'s success and gratitude', 'A long vacation', 'More syllabus to teach'], answer: 1 }
        ]
    },
    'memory-game': {
        id: 'memory-game',
        title: 'Memory Game 🧩',
        questions: [] // Handled custom
    }
};

let state = {
    teacherType: '', // 'Maam', 'Sir'
    teacherName: '',
    currentSubject: null,
    questionIndex: 0,
    score: 0,
    audioEnabled: false
};

const appContainer = document.getElementById('app');
const audioToggleBtn = document.getElementById('audio-toggle');

// YouTube iframe API logic
window.ytPlayer = null;
window.isYtReady = false;

var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

window.onYouTubeIframeAPIReady = function() {
    window.ytPlayer = new YT.Player('yt-player', {
        height: '0',
        width: '0',
        videoId: 'QLEC8hF7dQ4',
        playerVars: { 'autoplay': 0, 'loop': 1, 'playlist': 'QLEC8hF7dQ4' },
        events: {
            'onReady': (event) => {
                window.isYtReady = true;
                event.target.setVolume(20);
            }
        }
    });
};

// Audio toggle
audioToggleBtn.addEventListener('click', () => {
    if (!window.isYtReady) return showToast("Music is loading...");
    const stateVal = window.ytPlayer.getPlayerState();
    if (stateVal !== 1) {
        window.ytPlayer.playVideo();
        state.audioEnabled = true;
        audioToggleBtn.innerHTML = '🔊';
    } else {
        window.ytPlayer.pauseVideo();
        state.audioEnabled = false;
        audioToggleBtn.innerHTML = '🔈';
    }
});

// Toast system
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Visual Effects
function initEffects() {
    // Cursor glow
    const cursor = document.getElementById('cursor-glow');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    document.addEventListener('mousedown', () => {
        cursor.style.width = '60px';
        cursor.style.height = '60px';
    });
    document.addEventListener('mouseup', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
    });

    // Floating icons
    const icons = ['📚', '✏️', '🧠', '🎓', '⭐', '❤️', '⚛️', '⚡', '💻'];
    const container = document.getElementById('floating-icons');
    for (let i = 0; i < 15; i++) {
        const span = document.createElement('span');
        span.classList.add('float-icon');
        span.textContent = icons[Math.floor(Math.random() * icons.length)];
        span.style.left = `${Math.random() * 100}%`;
        span.style.animationDuration = `${Math.random() * 10 + 10}s`;
        span.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(span);
    }
}

function triggerConfetti() {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#9b5de5', '#f15bb5', '#fee440', '#00bbf9', '#00f5d4']
    });
}

function triggerFireworks() {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } }));
    }, 250);
}

// Screen Transitions
function transitionTo(renderFunc) {
    // try to play audio automatically on first interaction if not playing
    if (!state.audioEnabled && window.isYtReady) {
        if (window.ytPlayer.getPlayerState() !== 1) {
            window.ytPlayer.playVideo();
            state.audioEnabled = true;
            audioToggleBtn.innerHTML = '🔊';
        }
    }

    const currentScreen = appContainer.querySelector('.screen');
    if (currentScreen) {
        currentScreen.classList.remove('active');
        currentScreen.classList.add('exit');
        setTimeout(() => {
            appContainer.innerHTML = '';
            renderFunc();
        }, 500);
    } else {
        renderFunc();
    }
}

function createScreenElement() {
    const div = document.createElement('div');
    div.classList.add('screen');
    appContainer.appendChild(div);
    setTimeout(() => div.classList.add('active'), 50);
    return div;
}

// -- SCREENS --

function renderWelcome() {
    const screen = createScreenElement();
    screen.innerHTML = `
        <div class="glass-card">
            <h1>🌸 Happy Teachers’ Day 🌸</h1>
            <p>To the teachers who turn questions into knowledge, mistakes into lessons, and dreams into possibilities.</p>
            <button class="btn" id="start-btn">✨ Start the Celebration ✨</button>
        </div>
    `;
    screen.querySelector('#start-btn').addEventListener('click', () => transitionTo(renderTeacherSelection));
}

function renderTeacherSelection() {
    const screen = createScreenElement();
    screen.innerHTML = `
        <div class="glass-card">
            <h2>Who are we celebrating today? 💐</h2>
            <div class="input-group" style="margin: 0 auto 20px;">
                <input type="text" id="teacher-name" class="custom-input" placeholder="What is your name? (Optional)">
            </div>
            <div class="choice-grid">
                <div class="choice-card" id="btn-maam">
                    <div class="choice-icon">👩‍🏫</div>
                    <h3>Ma’am</h3>
                    <p>An amazing teacher who makes learning meaningful.</p>
                </div>
                <div class="choice-card" id="btn-sir">
                    <div class="choice-icon">👨‍🏫</div>
                    <h3>Sir</h3>
                    <p>A wonderful teacher who inspires us to keep learning.</p>
                </div>
            </div>
        </div>
    `;

    const nameInput = screen.querySelector('#teacher-name');
    
    screen.querySelector('#btn-maam').addEventListener('click', () => {
        state.teacherType = 'Ma’am';
        state.teacherName = nameInput.value.trim();
        showToast(`Welcome, Ma’am ${state.teacherName}! 🌷`);
        transitionTo(renderSubjectSelection);
    });
    
    screen.querySelector('#btn-sir').addEventListener('click', () => {
        state.teacherType = 'Sir';
        state.teacherName = nameInput.value.trim();
        showToast(`Welcome, Sir ${state.teacherName}! 🌟`);
        transitionTo(renderSubjectSelection);
    });
}

function renderSubjectSelection() {
    const screen = createScreenElement();
    let subjectsHtml = '';
    
    Object.values(subjectsData).forEach(subj => {
        subjectsHtml += `
            <div class="choice-card subject-card" data-id="${subj.id}">
                <h3>${subj.title}</h3>
            </div>
        `;
    });

    const greeting = state.teacherName ? `${state.teacherType} ${state.teacherName}` : state.teacherType;

    screen.innerHTML = `
        <div class="glass-card" style="max-width: 800px;">
            <h2>Choose your subject, ${greeting}! 📚</h2>
            <p>Select a subject to begin your Teachers’ Day challenge.</p>
            <div class="subject-grid">
                ${subjectsHtml}
            </div>
        </div>
    `;

    const cards = screen.querySelectorAll('.subject-card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            const subjId = e.currentTarget.getAttribute('data-id');
            state.currentSubject = subjectsData[subjId];
            state.questionIndex = 0;
            state.score = 0;
            if (subjId === 'memory-game') {
                transitionTo(renderMemoryIntro);
            } else {
                transitionTo(renderQuizIntro);
            }
        });
    });
}

function renderMemoryIntro() {
    const screen = createScreenElement();
    const greeting = state.teacherName ? `${state.teacherName}, ` : '';
    screen.innerHTML = `
        <div class="glass-card">
            <h2>🧩 Fun Memory Challenge!</h2>
            <p>${greeting}Match the pairs of cards as quickly as you can!</p>
            <button class="btn" id="start-mem-btn">Start Game!</button>
        </div>
    `;
    screen.querySelector('#start-mem-btn').addEventListener('click', () => transitionTo(renderMemoryGame));
}

function renderMemoryGame() {
    const screen = createScreenElement();
    screen.innerHTML = `
        <div class="glass-card" style="max-width: 600px;">
            <h2>Bonus Game 🧠</h2>
            <p>Find all the matching educational tools!</p>
            <div class="memory-grid" id="mem-grid"></div>
        </div>
    `;

    const grid = screen.querySelector('#mem-grid');
    const items = ['📚', '✏️', '🧠', '🎓', '⭐', '❤️'];
    let cards = [...items, ...items];
    // Shuffle
    cards.sort(() => Math.random() - 0.5);

    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let matches = 0;

    cards.forEach((item, index) => {
        const cardEL = document.createElement('div');
        cardEL.classList.add('memory-card');
        cardEL.dataset.icon = item;
        cardEL.innerHTML = '❓';
        grid.appendChild(cardEL);

        cardEL.addEventListener('click', () => {
            if (lockBoard) return;
            if (cardEL === firstCard) return;

            cardEL.innerHTML = item;
            cardEL.classList.add('flipped');

            if (!firstCard) {
                firstCard = cardEL;
                return;
            }

            secondCard = cardEL;
            lockBoard = true;

            if (firstCard.dataset.icon === secondCard.dataset.icon) {
                // Match
                triggerConfetti();
                setTimeout(() => {
                    firstCard.classList.add('hidden');
                    secondCard.classList.add('hidden');
                    firstCard = null;
                    secondCard = null;
                    lockBoard = false;
                    matches++;
                    if (matches === items.length) {
                        state.score = 10; // Perfect score for completing the fun game
                        transitionTo(renderTaskCompleted);
                    }
                }, 1000);
            } else {
                // No match
                setTimeout(() => {
                    firstCard.innerHTML = '❓';
                    secondCard.innerHTML = '❓';
                    firstCard.classList.remove('flipped');
                    secondCard.classList.remove('flipped');
                    firstCard = null;
                    secondCard = null;
                    lockBoard = false;
                }, 1000);
            }
        });
    });
}


function renderQuizIntro() {
    const screen = createScreenElement();
    const greeting = state.teacherName ? `${state.teacherName}, ` : '';
    screen.innerHTML = `
        <div class="glass-card">
            <h2>🎮 Your Teachers’ Day Challenge Begins!</h2>
            <p>${greeting}Get ready to test your knowledge in <strong>${state.currentSubject.title}</strong>.</p>
            <button class="btn" id="start-quiz-btn">Let's Go!</button>
        </div>
    `;
    screen.querySelector('#start-quiz-btn').addEventListener('click', () => transitionTo(renderQuestion));
}

function renderQuestion() {
    if (state.questionIndex >= 10 || state.questionIndex >= state.currentSubject.questions.length) {
        return transitionTo(renderTaskCompleted);
    }
    
    const screen = createScreenElement();
    const qData = state.currentSubject.questions[state.questionIndex];
    const progressPercent = ((state.questionIndex) / 10) * 100;

    let optionsHtml = '';
    qData.options.forEach((opt, idx) => {
        optionsHtml += `<div class="option-btn" data-idx="${idx}">${opt}</div>`;
    });

    screen.innerHTML = `
        <div class="glass-card" style="max-width: 700px;">
            <div class="progress-container">
                <span class="progress-text">Question ${state.questionIndex + 1} of 10</span>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" style="width: ${progressPercent}%"></div>
                </div>
            </div>
            
            <div class="question-text">${qData.q}</div>
            
            <div class="options-grid">
                ${optionsHtml}
            </div>
            
            <div class="feedback-msg" id="feedback"></div>
        </div>
    `;

    // after a short delay animate the progress bar
    setTimeout(() => {
        screen.querySelector('.progress-bar-fill').style.width = `${((state.questionIndex + 1) / 10) * 100}%`;
    }, 100);

    let isAnswered = false;
    const optionBtns = screen.querySelectorAll('.option-btn');
    const feedback = screen.querySelector('#feedback');

    optionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (isAnswered) return;
            isAnswered = true;
            const selectedIdx = parseInt(e.currentTarget.getAttribute('data-idx'));
            
            if (selectedIdx === qData.answer) {
                state.score++;
                e.currentTarget.classList.add('correct');
                feedback.textContent = `🎉 Excellent, ${state.teacherType}!`;
                feedback.className = 'feedback-msg show success';
                
                // small celebration every 3 correct answers
                if (state.score > 0 && state.score % 3 === 0) {
                    triggerConfetti();
                }
            } else {
                e.currentTarget.classList.add('wrong');
                // highlight correct answer
                screen.querySelector(`.option-btn[data-idx="${qData.answer}"]`).classList.add('correct');
                feedback.textContent = 'Almost! 😄 Let’s learn from it.';
                feedback.className = 'feedback-msg show error';
            }

            setTimeout(() => {
                state.questionIndex++;
                transitionTo(renderQuestion);
            }, 2000);
        });
    });
}

function renderTaskCompleted() {
    triggerConfetti();
    const screen = createScreenElement();
    screen.innerHTML = `
        <div class="glass-card">
            <h1>🎉 Challenge Completed! 🎉</h1>
            <p>You completed all 10 challenges!</p>
            <p style="font-size:1.5rem; color:var(--primary); font-weight:bold;">Challenge Score: ${state.score} / 10</p>
            <p>But remember, your true score is the countless lives you've impacted every day.</p>
            <button class="btn" id="unlock-btn">🎁 Unlock Your Gift</button>
        </div>
    `;
    screen.querySelector('#unlock-btn').addEventListener('click', () => transitionTo(renderDigitalGift));
}

function renderDigitalGift() {
    const screen = createScreenElement();
    screen.innerHTML = `
        <div class="glass-card" id="gift-card">
            <h2>🎁 You have a special gift!</h2>
            <div class="gift-container" id="gift-box-container">
                <div class="gift-box">🎁</div>
            </div>
            <button class="btn" id="open-gift-btn">Open My Gift 🎁</button>
            <div id="reward-area" style="display:none; text-align:center;">
                <div class="gift-open">✨</div>
                <div class="reward-card">
                    <h3 style="color:#e4a11b;">🏆 Certificate of Awesome Teaching</h3>
                    <p style="font-size: 1.1rem;">"This little gift is a reminder that your lessons, patience and encouragement make a difference every day."</p>
                    <h4 style="color:var(--primary); margin-top:15px; font-size:1.5rem;">🌟 Best Teacher Award 🌟</h4>
                </div>
                <button class="btn" id="next-btn" style="margin-top:20px;">Read Message ❤️</button>
            </div>
        </div>
    `;

    const openBtn = screen.querySelector('#open-gift-btn');
    const giftBox = screen.querySelector('.gift-box');
    const rewardArea = screen.querySelector('#reward-area');

    openBtn.addEventListener('click', () => {
        openBtn.style.display = 'none';
        giftBox.style.display = 'none';
        rewardArea.style.display = 'block';
        triggerConfetti();
        triggerFireworks();
        
        // Setup next button listener after it is revealed
        document.getElementById('next-btn').addEventListener('click', () => {
            transitionTo(renderThankYou);
        });
    });
}

function renderThankYou() {
    const screen = createScreenElement();
    const greeting = state.teacherName ? `Dear ${state.teacherType} ${state.teacherName},` : `Dear ${state.teacherType},`;
    
    screen.innerHTML = `
        <div class="letter-card">
            <h2 style="margin-bottom:10px; font-family:'Playfair Display', serif;">${greeting} 🌷</h2>
            <p>Thank you for being more than a teacher.<br>
            Thank you for your patience, guidance, encouragement, and the confidence you give us to keep learning.</p>
            <p>Every lesson you teach becomes a small part of our future.<br>
            Your words inspire us, your knowledge guides us, and your kindness makes learning special.</p>
            <p>Today, we just want to say one simple thing:</p>
            <p style="text-align:center; font-size:1.5rem; color:var(--secondary); font-weight:bold;">Thank you for everything you do. ❤️</p>
            <p style="text-align:right;">Happy Teachers’ Day!</p>
            
            <div style="text-align:center; margin-top:40px;">
                <button class="btn" id="surprise-btn">🎂 One Last Surprise</button>
            </div>
        </div>
    `;

    screen.querySelector('#surprise-btn').addEventListener('click', () => transitionTo(renderCake));
}

let micStream = null;
let audioContext = null;
let micAnimationFrame = null;

function renderCake() {
    const screen = createScreenElement();
    
    let candleHtml = '';
    for(let i=0; i<5; i++){
        candleHtml += `
            <div class="candle">
                <div class="flame" id="flame-${i}"></div>
            </div>
        `;
    }

    screen.innerHTML = `
        <div class="glass-card" id="cake-card" style="transition: all 1s;">
            <h2>🎉 Happy Teachers’ Day! 🎉</h2>
            
            <div class="cake-container">
                <div class="cake-base"></div>
                <div class="cake-frosting"></div>
                <div class="candles">
                    ${candleHtml}
                </div>
            </div>
            
            <h3 id="cake-instr">Make a wish and blow out the candles! 🕯️✨</h3>
            <div class="microphone-status" id="mic-status">
                Waiting for microphone...
            </div>
            
            <button class="btn" id="blow-btn" style="margin-top:20px;">💨 Tap to Blow Candles</button>
        </div>
    `;

    const blowBtn = screen.querySelector('#blow-btn');
    const flames = screen.querySelectorAll('.flame');
    const micStatus = screen.querySelector('#mic-status');
    const cakeCard = screen.querySelector('#cake-card');
    
    let isBlown = false;

    function blowOut() {
        if(isBlown) return;
        isBlown = true;
        
        flames.forEach((f, idx) => {
            setTimeout(() => {
                f.classList.add('blown-out');
            }, idx * 150);
        });

        // Effect
        setTimeout(() => {
            triggerConfetti();
            triggerFireworks();
            if(audioContext) audioContext.close();
            if(micStream) micStream.getTracks().forEach(t => t.stop());
            if(micAnimationFrame) cancelAnimationFrame(micAnimationFrame);
            
            cakeCard.style.boxShadow = '0 0 50px rgba(254, 228, 64, 0.8)';
            cakeCard.innerHTML = `
                <h1 style="font-size:3rem; margin-bottom:10px;">🎊 You did it! 🎊</h1>
                <h2 style="font-size:2rem; margin-bottom:20px;">🌸 Happy Teachers’ Day! 🌸</h2>
                <p>Thank you for inspiring us, guiding us and believing in us.</p>
                <p style="font-style:italic; margin-top:20px;">Made with ❤️ by your students</p>
                <div style="display:flex; justify-content:center; gap:15px; margin-top:30px;">
                    <button class="btn" id="replay-btn">🔄 Celebrate Again</button>
                    <button class="btn btn-outline" id="another-btn">Choose Another Subject</button>
                </div>
            `;
            
            document.getElementById('replay-btn').addEventListener('click', () => {
                transitionTo(renderWelcome);
            });
            document.getElementById('another-btn').addEventListener('click', () => {
                transitionTo(renderSubjectSelection);
            });
        }, 800);
    }

    blowBtn.addEventListener('click', blowOut);
    blowBtn.addEventListener('mousedown', blowOut); // if mobile hold
    blowBtn.addEventListener('touchstart', blowOut);

    // Try starting microphone
    navigator.mediaDevices.getUserMedia({ audio: true, video: false })
    .then(stream => {
        micStream = stream;
        micStatus.innerHTML = '<div class="pulse-dot"></div> Listening for you to blow...';
        blowBtn.textContent = 'Or Tap to Blow Candles';
        
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = audioContext.createAnalyser();
        const microphone = audioContext.createMediaStreamSource(stream);
        const scriptProcessor = audioContext.createScriptProcessor(2048, 1, 1);

        analyser.smoothingTimeConstant = 0.8;
        analyser.fftSize = 1024;

        microphone.connect(analyser);
        analyser.connect(scriptProcessor);
        scriptProcessor.connect(audioContext.destination);

        scriptProcessor.onaudioprocess = function() {
            const array = new Uint8Array(analyser.frequencyBinCount);
            analyser.getByteFrequencyData(array);
            let values = 0;

            const length = array.length;
            for (let i = 0; i < length; i++) {
                values += (array[i]);
            }

            const average = values / length;
            // threshold for "blowing" sound (might need tuning)
            if (average > 50 && !isBlown) {
                // To prevent sudden loud noises from triggering it instantly, we could debounce, but instant is fine
                let blowCounter = parseInt(sessionStorage.getItem('blowCount') || '0');
                blowCounter++;
                sessionStorage.setItem('blowCount', blowCounter.toString());
                if(blowCounter > 5) {
                    blowOut();
                    sessionStorage.setItem('blowCount', '0');
                }
            } else {
                 sessionStorage.setItem('blowCount', '0');
            }
        };
    })
    .catch(err => {
        console.warn('Microphone access denied or unavailable.', err);
        micStatus.innerHTML = 'Microphone unavailable. Use the button below.';
    });
}

// Init Application
initEffects();
renderWelcome();
