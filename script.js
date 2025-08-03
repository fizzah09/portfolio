// Matrix rain effect for background
function createMatrixRain() {
    const container = document.getElementById('matrixBg');
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    
    for (let i = 0; i < 20; i++) {
        const span = document.createElement('span');
        span.className = 'matrix-rain';
        span.textContent = chars[Math.floor(Math.random() * chars.length)];
        span.style.left = Math.random() * 100 + '%';
        span.style.animationDelay = Math.random() * 10 + 's';
        span.style.animationDuration = (Math.random() * 10 + 5) + 's';
        container.appendChild(span);
    }
}

// Terminal functionality variables
const terminalBody = document.getElementById('terminal');
let commandHistory = [];
let historyIndex = -1;
let currentInputLine = null;

// ASCII Art patterns
const asciiPatterns = [
//     `
// ╔══════════════════════════════════════╗
// ║           FIZZAH ABDULLAH            ║
// ║                                      ║
// ║    ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░    ║
// ║    ░░██╗░░██╗██████╗░░░░░░░░░░░░    ║
// ║    ░░██║░░██║╚════██╗░░░░░░░░░░░    ║
// ║    ░░███████║░░███╔═╝░░░░░░░░░░░    ║
// ║    ░░██╔══██║██╔══╝░░░░░░░░░░░░░    ║
// ║    ░░██║░░██║███████╗░░░░░░░░░░░    ║
// ║    ░░╚═╝░░╚═╝╚══════╝░░░░░░░░░░░    ║
// ║    ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░    ║
// ╚══════════════════════════════════════╝
//     `,
//     `
// ┌─────────────────────────────────────┐
// │  ╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮  │
// │  │ ││ ││ ││ ││ ││ ││ ││ ││ ││ ││ │  │
// │  ╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯  │
// │                                     │
// │      DATA SCIENTIST PORTFOLIO       │
// │                                     │
// │  ╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮╭─╮  │
// │  │ ││ ││ ││ ││ ││ ││ ││ ││ ││ ││ │  │
// │  ╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯╰─╯  │
// └─────────────────────────────────────┘
//     `,
    `
████████╗███████╗██████╗ ███╗   ███╗██╗███╗   ██╗ █████╗ ██╗     
╚══██╔══╝██╔════╝██╔══██╗████╗ ████║██║████╗  ██║██╔══██╗██║     
   ██║   █████╗  ██████╔╝██╔████╔██║██║██╔██╗ ██║███████║██║     
   ██║   ██╔══╝  ██╔══██╗██║╚██╔╝██║██║██║╚██╗██║██╔══██║██║     
   ██║   ███████╗██║  ██║██║ ╚═╝ ██║██║██║ ╚████║██║  ██║███████╗
   ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝
    `
];

// Command processing
const commands = {
    help: () => {
        return `
<div class="terminal-line output" style="color: #ff00d4;">Available commands:</div>
<div class="terminal-line output" style="margin-left: 20px;">
    <span style="color: #a22ea7;">help</span> - Show this help message<br>
    <span style="color: #a22ea7;">about</span> - Learn about Fizzah Abdullah<br>
    <span style="color: #a22ea7;">skills</span> - Display technical skills<br>
    <span style="color: #a22ea7;">projects</span> - Show project portfolio<br>
    <span style="color: #a22ea7;">contact</span> - Get contact information<br>
    <span style="color: #a22ea7;">ascii</span> - Generate random ASCII art<br>
    <span style="color: #a22ea7;">clear</span> - Clear the terminal<br>
    <span style="color: #a22ea7;">date</span> - Show current date and time<br>
    <span style="color: #a22ea7;">whoami</span> - Display user information<br>
    <span style="color: #a22ea7;">education</span> - Show educational background<br>
    <span style="color: #a22ea7;">experience</span> - Display work experience
</div>
        `;
    },
    
    about: () => {
        return `
<div class="terminal-line output" style="color: #ff00d4;">About Fizzah Abdullah</div>
<div class="terminal-line output">Passionate Data Scientist with expertise in machine learning</div>
<div class="terminal-line output">Specializing in Python, R, and statistical analysis</div>
<div class="terminal-line output">Building intelligent solutions for complex data problems</div>
<div class="terminal-line output">Currently pursuing advanced research in AI/ML</div>
        `;
    },
    
    skills: () => {
        return `
<div class="terminal-line output" style="color: #ff00d4;">Technical Skills:</div>
<div class="terminal-line output">▓▓▓▓▓▓▓▓▓▓ Python (Pandas, NumPy, Scikit-learn)</div>
<div class="terminal-line output">▓▓▓▓▓▓▓▓▓░ Machine Learning (Supervised, Unsupervised)</div>
<div class="terminal-line output">▓▓▓▓▓▓▓▓░░ Data Visualization (Matplotlib, Seaborn)</div>
<div class="terminal-line output">▓▓▓▓▓▓▓░░░ SQL & Database Management</div>
<div class="terminal-line output">▓▓▓▓▓▓░░░░ R Programming & Statistics</div>
<div class="terminal-line output">▓▓▓▓▓░░░░░ C# & .NET(Beginner)</div>
<div class="terminal-line output">▓▓▓▓▓░░░░░ HTML, CSS, JavaScript</div>
<div class="terminal-line output">▓▓▓▓░░░░░░ Jupyter Notebooks & Git</div>
        `;
    },
    
    projects: () => {
        return `
<div class="terminal-line output" style="color: #ff00d4;">Featured Data Science Projects:</div>
<div class="terminal-line output">┌─ 📊 Customer Segmentation Analysis</div>
<div class="terminal-line output">│  | K-means clustering on Netflix Dataset</div>
<div class="terminal-line output">│  └─ Link: <a href="https://github.com/fizzah09/ML_PROJECTS" style="color: #1c18ebff;">github.com/fizzah09/Customer-Segmentation</a></div>
<div class="terminal-line output">├─ 🤖 DataBot using GEMINI : AI - DRIVEN DATA ANALYST </div>
<div class="terminal-line output">│  └─ Link: <a href="https://github.com/fizzah09/DataBot" style="color: #1c18ebff;">github.com/fizzah09/DataBot</a></div>
<div class="terminal-line output">├─ 🧠 Natural Language Processing</div>
<div class="terminal-line output">│  └─ RAG system to make a Urdu Tutor</div>
<div class="terminal-line output">├─ 📈 Financial Budget Management </div>
<div class="terminal-line output">│  └─ Link: <a href="https://huggingface.co/spaces/fizzah90/SMOL_AGENTS" style="color: #1c18ebff;">github.com/fizzah09/Financial-Budget-Management</a></div>
<div class="terminal-line output">└─ 🌐 Interactive Data Dashboards</div>
<div class="terminal-line output">   └─ Real-time analytics with Python & JavaScript(these are posted on my linkedin profile)</div>

        `;
    },
    
    education: () => {
        return `
<div class="terminal-line output" style="color: #ff00d4;">Educational Background:</div>
<div class="terminal-line output"></div>
<div class="terminal-line output">🎓 Bachelor's in Computer Science</div>
<div class="terminal-line output">   NED University of Engineering and Technology (2023-Present)</div>
<div class="terminal-line output">   Focus: Data Science </div>
<div class="terminal-line output"></div>
<div class="terminal-line output">📚 Certifications:</div>
<div class="terminal-line output">   • AWS Cloud Practitioner</div>
<div class="terminal-line output">   • Google Data Analytics Professional(In Progress)</div>
<div class="terminal-line output">   • Introduction to Data Science(IBM)</div>
        `;
    },
    
    experience: () => {
        return `
<div class="terminal-line output" style="color: #ff00d4;">Work Experience:</div>
<div class="terminal-line output">💼 Data Analyst | Pakmanifesto Enterprises (2024-Present)</div>
<div class="terminal-line output">   • Leading ML model development for customer insights</div>
<div class="terminal-line output">   • Reduced churn rate by 25% through predictive analytics</div>
<div class="terminal-line output"></div>
        `;
    },
    
    contact: () => {
        return `
<div class="terminal-line output" style="color: #ff00d4;">My Socials:</div>
<div class="terminal-line output">📧 Email: fizzah.abdullah2020@email.com</div>
<div class="terminal-line output">🐙 GitHub: github.com/fizzah09</div>
<div class="terminal-line output">💼 LinkedIn: linkedin.com/in/fizzahabdullah2006</div>
<div class="terminal-line output">🌐 Portfolio: https://fizzahabdullah.dev</div>
<div class="terminal-line output">📍 Location: Available for remote work</div>
        `;
    },
    
    ascii: () => {
        const randomArt = asciiPatterns[Math.floor(Math.random() * asciiPatterns.length)];
        return `<div class="terminal-line output" style="white-space: pre; font-size: 10px; color: #a22ea7;">${randomArt}</div>`;
    },
    
    clear: () => {
        // Remove all lines except the current input line
        const allLines = terminalBody.querySelectorAll('.terminal-line');
        allLines.forEach((line, index) => {
            if (index < allLines.length - 1) { // Keep the last line (current input)
                line.remove();
            }
        });
        return '';
    },
    
    date: () => {
        const now = new Date();
        return `<div class="terminal-line output" style="color: #ff00d4;">${now.toString()}</div>`;
    },
    
    whoami: () => {
        return `
<div class="terminal-line output" style="color: #a22ea7;">fizzahabdullah</div>
<div class="terminal-line output">User: Fizzah Abdullah</div>
<div class="terminal-line output">Role: Data Scientist</div>
<div class="terminal-line output">Shell: Portfolio Terminal v1.0</div>
<div class="terminal-line output">Status: ONLINE</div>
        `;
    }
};

// Create interactive input line
function createInputLine() {
    const inputLine = document.createElement('div');
    inputLine.className = 'terminal-line';
    inputLine.innerHTML = `
        <span class="prompt">user@fizzahabdullah(●'◡'●):~$</span>
        <input type="text" style="background: transparent; border: none; color: #ffffff; font-family: inherit; font-size: inherit; outline: none; margin-left: 10px;" autofocus>
        <span class="cursor">█</span>
    `;
    
    const input = inputLine.querySelector('input');
    
    // Handle command input
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim().toLowerCase();
            
            if (command) {
                commandHistory.unshift(command);
                historyIndex = -1;
                
                // Show the executed command
                const commandDisplay = document.createElement('div');
                commandDisplay.className = 'terminal-line';
                commandDisplay.innerHTML = `
                    <span class="prompt">user@fizzahabdullah(●'◡'●):~$</span>
                    <span class="command" style="margin-left: 10px;">${input.value}</span>
                `;
                
                // Remove current input line and add command display
                inputLine.remove();
                terminalBody.appendChild(commandDisplay);
                
                // Process command
                if (commands[command]) {
                    const output = commands[command]();
                    if (output) {
                        const outputDiv = document.createElement('div');
                        outputDiv.innerHTML = output;
                        terminalBody.appendChild(outputDiv);
                    }
                } else if (command) {
                    const outputDiv = document.createElement('div');
                    outputDiv.innerHTML = `<div class="terminal-line output" style="color: #ff5555;">Command not found: ${command}. Type 'help' for available commands.</div>`;
                    terminalBody.appendChild(outputDiv);
                }
                
                // Create new input line
                createInputLine();
                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                input.value = commandHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                input.value = commandHistory[historyIndex];
            } else if (historyIndex === 0) {
                historyIndex = -1;
                input.value = '';
            }
        }
    });
    
    // Keep input focused
    document.addEventListener('click', () => {
        input.focus();
    });
    
    terminalBody.appendChild(inputLine);
    input.focus();
    currentInputLine = inputLine;
}

// Initialize terminal
function initializeTerminal() {
    // Remove the existing cursor line
    const existingCursor = terminalBody.querySelector('.terminal-line:last-child');
    if (existingCursor && existingCursor.innerHTML.includes('cursor')) {
        existingCursor.remove();
    }
    
    // Add welcome message
    const welcomeMsg = document.createElement('div');
    welcomeMsg.innerHTML = `
        <div class="terminal-line output" style="color: #ff00d4;">Welcome to Fizzah Abdullah's Portfolio Terminal!</div>
        <div class="terminal-line output" style="color: #cccccc;">Type 'help' to see available commands</div>
        <div class="terminal-line output" style="color: #cccccc;">Press Enter to interact with the terminal</div>
    `;
    terminalBody.appendChild(welcomeMsg);
    
    // Create the first input line
    createInputLine();
}

// Initialize everything
createMatrixRain();
initializeTerminal();
