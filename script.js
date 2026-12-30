const themeToggle = document.getElementById("theme-toggle");
const title = document.getElementById("title");
const profession = document.getElementById("profession");
const terminalBody = document.getElementById("terminal-body");


const titles = ["MessyPrincy.dev", "MessyPrincy", "Messy", "Meßy", "3999"];
const professions = ["developer", "self-taught coder", "gamer", "writer"];
const responses = {
    help: `Commands:
    - <span class="command-link" data-command="about">about</span>
    - <span class="command-link" data-command="skills">skills</span>
    - <span class="command-link" data-command="courses">courses</span>
    - <span class="command-link" data-command="github">github</span>
    - <span class="command-link" data-command="organization">organization</span>
    - <span class="command-link" data-command="hermes">hermes</span>`,
    about: `Hi, I'm Messy; a self-taught developer. I build Minecraft plugins in Java and lead development for a community Minecraft server. I'm currently learning Rust and looking for a junior backend role.`,
    skills: `    [Frontend]: HTML, CSS, Bootstrap
    [Backend]: Java, Python, MariaDB, MySQL, SQLite
    [Other Skills]: C, Linux, Git, APIs, Kanban Boards
    [Learning]: Rust`,
    courses: `    - CS50x (Harvard), final project remaining
    - CS50 Python (Harvard), final project remaining
    - MOOC.fi Java Programming (University of Helsinki), in progress`,
    github: `Check out my work: <a class="terminal-a" href="https://github.com/MessyPrincy">https://github.com/MessyPrincy</a>`,
    organization: `Lead developer on a community Minecraft server, working with a small team: <a class="terminal-a" href="https://github.com/DougDougDevDev">https://github.com/DougDougDevDev</a>`,
    hermes: `Hermes, a kanban board that runs in your browser: <a class="terminal-a" href="https://hermes.messyprincy.dev">https://hermes.messyprincy.dev</a>`
};
let titleCurrentIndex = 0;
let professionCurrentIndex = 0;
let isTitleAnimating = false;
let isProfessionAnimating = false;

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});

function eraseText(element, speed = 30) {
    return new Promise((resolve) => {
        const text = element.textContent;
        let i = text.length;
        const interval = setInterval(() => {
            element.textContent = text.substring(0, i - 1);
            i--;
            if (i <= 0) {
                clearInterval(interval);
                resolve();
            }
        }, speed);
    });
}

function writeText(element, text, speed = 60) {
    return new Promise((resolve) => {
        element.textContent = "";
        let i = 0;
        const interval = setInterval(() => {
            element.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                resolve();
            }
        }, speed);
    });
}

function createInputLine() {
  const wrapper = document.createElement('div');
  wrapper.className = 'text-start p-2 terminal-text';
  wrapper.innerHTML = `
    <div class="d-flex align-items-center">
      <span class="me-2 text-nowrap">[~] $</span>
      <input type="text" class="terminal-input" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Terminal command">
    </div>
  `;
  terminalBody.appendChild(wrapper);

  const input = wrapper.querySelector('.terminal-input');
  input.addEventListener('keydown', handleKeydown);
  return input;
}

function runCommand(rawCommand) {
  const command = rawCommand.trim().toLowerCase();

  const liveInput = terminalBody.querySelector('.terminal-input:not([disabled])');
  if (liveInput) {
    liveInput.value = rawCommand;
    liveInput.disabled = true;
  }

  if (command === 'clear') {
    terminalBody.innerHTML = '';
  } else if (command !== '') {
    const outputWrapper = document.createElement('div');
    outputWrapper.className = 'text-start p-2 terminal-text';

    if (Object.hasOwn(responses, command)) {
      const pre = document.createElement('pre');
      pre.innerHTML = responses[command];
      outputWrapper.appendChild(pre);
    } else {
      const p = document.createElement('p');
      p.textContent = `Command not found: ${rawCommand}`;
      outputWrapper.appendChild(p);
    }

    terminalBody.appendChild(outputWrapper);
  }

  return createInputLine();
}

function handleKeydown(event) {
  if (event.key !== 'Enter') return;
  runCommand(event.target.value).focus();
}

document.addEventListener('click', function(event) {
  const link = event.target.closest('[data-command]');
  if (!link) return;
  const input = runCommand(link.dataset.command);
  // Skip on touch devices, where focusing would pop up the keyboard
  if (window.matchMedia('(hover: hover)').matches) input.focus();
});

async function cycleProfessions(pauseMs = 1500) {
    while (true) {
        await new Promise((resolve) => setTimeout(resolve, pauseMs));
        professionCurrentIndex = (professionCurrentIndex + 1) % professions.length;
        await eraseText(profession);
        await writeText(profession, professions[professionCurrentIndex]);
    }
}

title.addEventListener("click", async function() {
    if (isTitleAnimating) return;
    isTitleAnimating = true;

    titleCurrentIndex = (titleCurrentIndex + 1) % titles.length;

    await eraseText(title)
    await writeText(title, titles[titleCurrentIndex]);

    isTitleAnimating = false;
});

cycleProfessions();
createInputLine();