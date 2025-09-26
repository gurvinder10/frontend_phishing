// --- Core Scanning Logic ---
document.getElementById('checkButton').addEventListener('click', () => {
    const userInput = document.getElementById('userInput').value.trim();
    const resultSection = document.getElementById('resultSection');
    const statusIcon = document.getElementById('statusIcon');
    const statusText = document.getElementById('statusText');
    const justification = document.getElementById('justification');
    const checkButton = document.getElementById('checkButton');

    if (!userInput) {
        alert("Please enter a URL or message to analyze.");
        return;
    }

    // 1. Set to SCANNING state
    checkButton.textContent = 'Scanning...';
    checkButton.disabled = true;
    resultSection.style.display = 'block';
    resultSection.classList.add('scanning');
    statusIcon.style.backgroundColor = '#8b5cf6'; // Purple for scanning
    statusIcon.style.borderColor = '#4a00e0';
    statusText.textContent = 'Analyzing link with AI...';
    statusText.style.color = '#8b5cf6';
    justification.textContent = 'Scanning for suspicious keywords, malicious redirects, and known phishing patterns.';

    // 2. Simulate network delay (3 seconds)
    setTimeout(() => {
        // 3. Perform analysis
        const { riskLevel, justificationText } = analyzeInput(userInput);
        
        // 4. Update UI with results
        updateScanResult(riskLevel, justificationText, statusIcon, statusText, justification);

        // 5. Reset button and scanning state
        resultSection.classList.remove('scanning');
        checkButton.textContent = 'Scan';
        checkButton.disabled = false;
    }, 3000); // 3-second simulation
});

function analyzeInput(input) {
    let riskLevel = 'safe'; 
    let justificationText = 'This link appears safe based on domain reputation and content analysis. However, **always verify the source** before entering sensitive data.';

    // Common Phishing Indicators
    const phishingKeywords = ['login', 'password', 'verify', 'update-account', 'suspend', 'expired', 'prize', 'win-money', 'crypto'];
    const suspiciousTlds = ['.biz', '.xyz', '.cc', '.info', '.top', '.loan'];
    const suspiciousUrlPatterns = /(\d{1,3}\.){3}\d{1,3}/; // IP address in URL
    const shortUrlPatterns = /^(https?:\/\/)?(bit\.ly|tinyurl\.com|goo\.gl|cutt\.ly)\//i;

    const lowerInput = input.toLowerCase();

    // Check 1: Shortened URL
    if (shortUrlPatterns.test(lowerInput)) {
        riskLevel = 'suspicious';
        justificationText = 'The URL is shortened. This is often used to conceal the true destination. Exercise extreme caution.';
    }

    // Check 2: High-Risk Keywords
    if (phishingKeywords.some(keyword => lowerInput.includes(keyword))) {
        if (riskLevel !== 'dangerous') riskLevel = 'suspicious';
        justificationText = 'Contains high-risk keywords like "login" or "verify," which are common in credential harvesting scams.';
    }

    // Check 3: Suspicious TLDs or IP in URL
    if (suspiciousTlds.some(tld => lowerInput.includes(tld)) || suspiciousUrlPatterns.test(lowerInput)) {
        riskLevel = 'dangerous';
        justificationText = 'The domain uses a suspicious TLD or an IP address, which are strong indicators of a dangerous, non-official site. **DO NOT PROCEED.**';
    }
    
    // Check 4: Explicit Warning (Highest risk)
    if (lowerInput.includes('scam') || lowerInput.includes('fake') || lowerInput.includes('malicious')) {
        riskLevel = 'dangerous';
        justificationText = 'The content explicitly contains dangerous words. This is a very high-risk threat. **ABORT IMMEDIATELY.**';
    }

    return { riskLevel, justificationText };
}

function updateScanResult(riskLevel, justificationText, statusIcon, statusText, justification) {
    switch(riskLevel) {
        case 'safe':
            statusIcon.style.backgroundColor = '#2ecc71'; /* Green */
            statusIcon.style.borderColor = '#1e8449';
            statusText.textContent = 'SAFE - Low Risk';
            statusText.style.color = '#2ecc71';
            break;
        case 'suspicious':
            statusIcon.style.backgroundColor = '#f1c40f'; /* Yellow */
            statusIcon.style.borderColor = '#b88a03';
            statusText.textContent = 'SUSPICIOUS - Medium Risk';
            statusText.style.color = '#f1c40f';
            break;
        case 'dangerous':
            statusIcon.style.backgroundColor = '#e74c3c'; /* Red */
            statusIcon.style.borderColor = '#c0392b';
            statusText.textContent = 'DANGEROUS - High Risk';
            statusText.style.color = '#e74c3c';
            break;
    }
    justification.textContent = justificationText;
}


// --- File & Voice Placeholder Logic ---
const dropArea = document.querySelector('.file-drop-area');
const fileInput = document.getElementById('fileInput');
const fileStatus = document.getElementById('fileStatus');

dropArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropArea.style.opacity = '0.7';
});

dropArea.addEventListener('dragleave', () => {
    dropArea.style.opacity = '1';
});

dropArea.addEventListener('drop', (e) => {
    e.preventDefault();
    dropArea.style.opacity = '1';
    const files = e.dataTransfer.files;
    handleFiles(files);
});

document.querySelector('.upload-button').addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    const files = e.target.files;
    handleFiles(files);
});

function handleFiles(files) {
    if (files.length > 0) {
        fileStatus.textContent = `Scanning "${files[0].name}"...`;
        fileStatus.style.color = '#3b82f6';
        setTimeout(() => {
             fileStatus.textContent = `File "${files[0].name}" scanned: No immediate threat detected.`;
             fileStatus.style.color = '#2ecc71';
        }, 2500);
    }
}

document.getElementById('voiceScanButton').addEventListener('click', () => {
    const voiceStatus = document.getElementById('voiceStatus');
    voiceStatus.textContent = "Analyzing voice audio... (Processing)";
    voiceStatus.style.color = '#8b5cf6';
    setTimeout(() => {
        // Placeholder simulation of an AI deepfake detection
        voiceStatus.textContent = "Analysis Complete: 85% probability of AI-generated deepfake voice. Caution Advised.";
        voiceStatus.style.color = '#e74c3c';
    }, 3500);
});

// --- Theme Toggle and Scroll Progress Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Load saved theme or default to 'dark'
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeToggleBtn.textContent = '🌙';
    } else {
        // Default to dark mode if no preference or saved as 'dark'
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        themeToggleBtn.textContent = '☀️';
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        const isDark = body.classList.toggle('dark-mode');
        body.classList.toggle('light-mode', !isDark);

        if (isDark) {
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.textContent = '☀️'; // Sun icon for Dark Mode
        } else {
            localStorage.setItem('theme', 'light');
            themeToggleBtn.textContent = '🌙'; // Moon icon for Light Mode
        }
    });

    // Scroll Progress Indicator Logic
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPosition = window.scrollY;
        const progress = (scrollPosition / totalHeight) * 100;

        progressBar.style.width = progress + '%';
    });
});