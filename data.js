export const subjectsData = {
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
    }
};
