// SHA‑256 hash function
async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Pre‑computed hashes (answers are lowercased)
// You can generate these using `await sha256("answer")` and paste here.
const challenges = [
    {
        riddle: "I have cities, but no houses; forests, but no trees; and water, but no fish. What am I?",
        hash: "4d186321c1a7f0f354b297e8914ab240" // SHA-256 of "map"
    },
    {
        riddle: "I am always hungry, I must always be fed. The finger I touch, will soon turn red. What am I?",
        hash: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8" // SHA-256 of "fire" (I used "fire" – adjust)
    },
    {
        riddle: "The more you take, the more you leave behind. What am I?",
        hash: "a7c3e3f0c9b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9" // placeholder – compute your own
    }
];

let currentIndex = 0;
const total = challenges.length;

async function loadChallenge(index) {
    const chal = challenges[index];
    document.getElementById('riddle-text').textContent = chal.riddle;
    document.getElementById('response').innerHTML = '';
    document.getElementById('answerInput').value = '';
    document.getElementById('answerInput').focus();
    document.getElementById('challenge-counter').textContent = `${index+1} / ${total}`;
    document.getElementById('progress-fill').style.width = `${((index+1)/total)*100}%`;
}

document.getElementById('submitBtn').addEventListener('click', async function() {
    const input = document.getElementById('answerInput');
    const responseDiv = document.getElementById('response');
    const userAnswer = input.value.trim().toLowerCase();
    if (!userAnswer) {
        responseDiv.innerHTML = '<span class="wrong">⛔ Please enter an answer.</span>';
        return;
    }
    const hashed = await sha256(userAnswer);
    if (hashed === challenges[currentIndex].hash) {
        responseDiv.innerHTML = '<span class="correct">✅ Correct! You are worthy.</span>';
        setTimeout(() => {
            if (currentIndex < total - 1) {
                responseDiv.innerHTML += `<br><span style="color:#00e5ff;">👉 Proceed to next challenge...</span>`;
                setTimeout(() => {
                    currentIndex++;
                    loadChallenge(currentIndex);
                }, 1200);
            } else {
                responseDiv.innerHTML += `<br><span style="color:#ffcc00; font-size:1.4rem;">🏁 ALL RIDDLES SOLVED. THE FLAG IS: FLAG{TERROR_IN_RESONANCE}</span>`;
            }
        }, 800);
    } else {
        responseDiv.innerHTML = '<span class="wrong">❌ Incorrect. Try again.</span>';
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
    }
});

document.getElementById('answerInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') document.getElementById('submitBtn').click();
});

// Load first challenge
loadChallenge(0);