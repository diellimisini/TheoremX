//Login 
let txt1 = document.getElementById("txt");
let password1 = document.getElementById("password");
let btn1 = document.getElementById("btn");

if (btn1 && txt1 && password1) {
    btn1.addEventListener("click", () => {
        if (txt1.value === "admin" && password1.value === "admin123") {
            window.location.href = "tools.html";
        } else {
            alert("Invalid secret code or password. Access Denied.");
        }
    });
}


    
//Password Strength Checker
let passwordInput = document.getElementById("passwordInput");
let strengthBarFill = document.getElementById("strengthBarFill");
let strengthIndicator = document.getElementById("strengthIndicator");
let passwordCheckBtn = document.getElementById("passwordCheckBtn");

function updateStrengthDisplay(password) {
    let score = calculatePasswordStrength(password);
    let label = getStrengthLabel(score);

    if (strengthBarFill) {
        strengthBarFill.style.width = `${score}%`;
        if (score === 0) {
            strengthBarFill.className = `strength-bar-fill`;
        } else {
            strengthBarFill.className = `strength-bar-fill ${label.toLowerCase()}`;
        }
    }
    if (strengthIndicator) {
        strengthIndicator.textContent = `Password Strength: ${label}`;
    }
}

if (passwordInput && strengthBarFill && strengthIndicator) {
    passwordInput.addEventListener("input", () => {
        updateStrengthDisplay(passwordInput.value);
    });
}

if (passwordCheckBtn && passwordInput && strengthBarFill && strengthIndicator) {
    passwordCheckBtn.addEventListener("click", () => {
        updateStrengthDisplay(passwordInput.value);
    });
}

function calculatePasswordStrength(password) {
    if (!password) {
        return 0;
    }

    let score = 0;
    const lengthScore = Math.min(password.length * 4, 40);
    score += lengthScore;

    if (/[a-z]/.test(password)) score += 10;
    if (/[A-Z]/.test(password)) score += 10;
    if (/[0-9]/.test(password)) score += 10;
    if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(password)) score += 10;

    if (password.length >= 8) score += 10;
    if (password.length >= 12) score += 10;

    return Math.min(score, 100);
}

function getStrengthLabel(score) {
    if (score < 40) return "Weak";
    if (score < 70) return "Medium";
    return "Strong";
}

// CTF Challenges(Web Exploitation)
let ctfSubmitBtn = document.getElementById("ctfSubmitBtn");

if (ctfSubmitBtn) {
    ctfSubmitBtn.addEventListener("click", () => {
        const answer1 = document.getElementById("answer1").value.trim();
        const answer2 = document.getElementById("answer2").value.trim();
        const answer3 = document.getElementById("answer3").value.trim();
        
        let correct = 0;
        if (answer1 === "TheQuestionWeight") correct++;
        if (answer2 === "weakpassword123") correct++;
        if (answer3 === "THEOREMX{Web_Exploitation_SQL_Injection}") correct++;
        
        alert(`You got ${correct}/3 correct!`);
    });
}
// Hamburger menu thingy
let menuToggle = document.querySelector('.menu-toggle');
let navUl = document.querySelector('nav ul');

if (menuToggle && navUl) {
    menuToggle.addEventListener('click', () => {
        navUl.classList.toggle('active');
    });
}

//Terminali(Has fake commands)

let mainTerminal = document.getElementById("terminalBody");
let terminalInput = document.getElementById("terminalInput");
let ipLinkInput = document.getElementById("ipLinkInput");
let enterBtn = document.getElementById("enter");

enterBtn.addEventListener("click", () => {
    const command = terminalInput.value.trim();
    const ipLink = ipLinkInput.value.trim();
    if (command === "help"){
        mainTerminal.innerHTML += `<div class="terminal-output"><span class="prompt">root@theoremx:~$</span> ` + command + `</div>`;
        mainTerminal.innerHTML += `<div class="terminal-output">Available commands: help, about, infotools, netprobe, netstat, sshx, sudoify, tracenet.</div>`;
    }else if (command === "about"){
        mainTerminal.innerHTML += `<div class="terminal-output"><span class="prompt">root@theoremx:~$</span> ` + command + `</div>`;    
        mainTerminal.innerHTML += `<div class="terminal-output">This website was built by TheoremX team.</div>`;
    }else if (command === "infotools"){
        mainTerminal.innerHTML += `<div class="terminal-output"><span class="prompt">root@theoremx:~$</span> ` + command + `</div>`;
        mainTerminal.innerHTML += `<div class="terminal-output">netprobe(IP/URL deep scan: ports/services/vulns), netstat(local network connections & ports), sshx(user@IP/URL secure remote login), sudoify(local privilege escalation to root), tracenet(IP/URL hop-by-hop route & latency)</div>`;
    }else if (command === "netprobe"){
        mainTerminal.innerHTML += `<div class="terminal-output"><span class="prompt">root@theoremx:~$</span> ` + command + ` ` + ipLink + `</div>`;
        mainTerminal.innerHTML += `<div class="terminal-output"><pre>[NETPROBE] Initializing deep scan...
        Target: ${ipLink}
        Latency: 12ms

        PORT   STATE   SERVICE     VERSION
        22     OPEN    SSH         OpenSSH 8.2
        80     OPEN    HTTP        Apache 2.4.41
        443    OPEN    HTTPS       Nginx 1.18

        [!] Potential Weakness Detected:
        - Outdated SSH version
        - HTTP directory listing enabled

        Scan complete.</pre></div>`;
    }else if (command === "netstat"){
        mainTerminal.innerHTML += `<div class="terminal-output"><span class="prompt">root@theoremx:~$</span> ` + command + `</div>`;
        mainTerminal.innerHTML += `<div class="terminal-output"><pre>Active Connections
        ---------------------------
        PROTO   LOCAL              REMOTE             STATE
        TCP     192.168.1.5:50432  142.250.74.14:443  ESTABLISHED
        TCP     192.168.1.5:22     192.168.1.10:60321 ESTABLISHED
        TCP     0.0.0.0:80         LISTENING

        Connections: 3 active</pre></div>`;
    }else if (command === "sshx"){
        mainTerminal.innerHTML += `<div class="terminal-output"><span class="prompt">root@theoremx:~$</span> ` + command + ` ` + ipLink + `</div>`;
        mainTerminal.innerHTML += `<div class="terminal-output"><pre>[SSHX] Establishing secure connection...
        Encrypting tunnel... OK
        Spoofing fingerprint... OK

        Connected to ${ipLink} as user 'admin'.

        Welcome back, admin.
        Last login: 18 Apr 2026

        admin@remote:~$</pre></div>`;
    }else if (command === "sudoify"){
        mainTerminal.innerHTML += `<div class="terminal-output"><span class="prompt">root@theoremx:~$</span> ` + command + `</div>`;
        mainTerminal.innerHTML += `<div class="terminal-output"><pre>[AUTH] Requesting elevated privileges...
        Password: ********

        Access Granted.
        You are now operating as ROOT.

        WARNING: System integrity overrides enabled.</pre></div>`;
    }else if (command === "tracenet"){
        mainTerminal.innerHTML += `<div class="terminal-output"><span class="prompt">root@theoremx:~$</span> ` + command + ` ` + ipLink + `</div>`;
        mainTerminal.innerHTML += `<div class="terminal-output"><pre>Tracing route to ${ipLink}...

        1   192.168.1.1      1ms
        2   10.0.0.1         5ms
        3   172.16.0.1       12ms
        4   142.250.74.14    24ms

        Trace complete.
        Hops: 4</pre></div>`;
    }
});

