// មុខងារសម្រាប់ទាញអេក្រង់ទៅកាន់ផ្នែក Activities
function scrollToActivities() {
    document.getElementById('activities-container').scrollIntoView({ 
        behavior: 'smooth' 
    });
    
}
// =========================================
// Activity 1: Virtual Candle Logic
// =========================================
const candle = document.getElementById('birthday-candle');
const instruction = document.getElementById('candle-instruction');

candle.addEventListener('click', () => {
    // ឆែកមើលបើសិនជាទៀនមិនទាន់រលត់
    if (!candle.classList.contains('blown-out')) {
        // បិទភ្លើងទៀន
        candle.classList.add('blown-out');
        
        // ប្តូរអក្សរ
        instruction.innerText = "🎉 បំណងប្រាថ្នាអូនបានសម្រេចហើយ! 🎉";
        instruction.style.transform = "scale(1.1)";
        
        // បាញ់ក្រដាសពណ៌ Confetti អបអរសាទរ
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            }));
            confetti(Object.assign({}, defaults, { particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            }));
        }, 250);
    }
});
// =========================================
// Activity 2: Surprise Gift Box Logic
// =========================================
const giftContainer = document.getElementById('surprise-gift');
const giftBox = giftContainer.querySelector('.gift-box');
const giftInst = document.getElementById('gift-instruction');
let giftClicks = 0;

giftContainer.addEventListener('click', () => {
    // បើប្រអប់បើករួចហើយ មិនបាច់ធ្វើអីទៀតទេ
    if (giftContainer.classList.contains('open')) return;

    giftClicks++;
    
    if (giftClicks === 1) {
        // ចុចលើកទី ១ ធ្វើឱ្យប្រអប់ញ័រ
        giftBox.classList.add('shake');
        giftInst.innerText = "អូ! វាញ័រតើ ចុចម្តងទៀតមើល៍! 🫣";
        
        // ដកចលនាញ័រចេញវិញដើម្បីអាចញ័រលើកក្រោយទៀតបាន
        setTimeout(() => {
            giftBox.classList.remove('shake');
        }, 400);
    } else if (giftClicks === 2) {
        // ចុចលើកទី ២ បើកប្រអប់តែម្តង
        giftContainer.classList.add('open');
        giftInst.innerText = "Surprise!!! 🎁💖";
        
        // បាញ់ Confetti ដោយប្រើពណ៌ស៊ីវិល័យ
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#800020', '#F4C2C2', '#FFD700'] // ពណ៌ក្រហមក្រម៉ៅ ផ្កាឈូក និងមាស
        });
    }
});
// =========================================
// Activity 3: Interactive Gallery Logic (For Touch Devices)
// =========================================
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // បិទឥទ្ធិពលពីរូបភាពផ្សេងទៀតសិន
        galleryItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active-tap');
            }
        });
        
        // បើក/បិទ ឥទ្ធិពលលើរូបភាពដែលកំពុងចុច
        item.classList.toggle('active-tap');
    });
});
// =========================================
// Activity 4: Love Map Logic
// =========================================
const mapPins = document.querySelectorAll('.map-pin');

mapPins.forEach(pin => {
    pin.addEventListener('click', function(e) {
        // ការពារកុំឱ្យចុចលើ Pin ហើយរលត់ទៅវិញភ្លាមៗ
        e.stopPropagation(); 
        
        // បិទសារចាស់ៗសិន មុននឹងបើកសារថ្មី
        mapPins.forEach(p => {
            if (p !== this) p.classList.remove('show-msg');
        });
        
        // បើក/បិទ សារនៃ Pin ដែលទើបនឹងចុច
        this.classList.toggle('show-msg');
    });
});

// ពេលចុចកន្លែងផ្សេងលើអេក្រង់ ឱ្យបិទសារទាំងអស់វិញ
document.addEventListener('click', () => {
    mapPins.forEach(p => p.classList.remove('show-msg'));
});
// =========================================
// Activity 5: Romantic Playlist Logic
// =========================================
const audio = document.getElementById('romantic-audio');
const playBtn = document.getElementById('play-pause-btn');
const vinylRecord = document.getElementById('vinyl');

playBtn.addEventListener('click', () => {
    // បើសិនជាចម្រៀងកំពុងឈប់ (Paused)
    if (audio.paused) {
        audio.play();
        vinylRecord.classList.add('spinning');
        playBtn.innerHTML = '⏸ ផ្អាកចម្រៀង';
        playBtn.style.backgroundColor = '#600018'; // ដូរពណ៌ប៊ូតុងពេលកំពុងចាក់
    } 
    // បើសិនជាចម្រៀងកំពុងលេង
    else {
        audio.pause();
        vinylRecord.classList.remove('spinning');
        playBtn.innerHTML = '▶ ចាក់ចម្រៀង';
        playBtn.style.backgroundColor = 'var(--accent-color)'; // ត្រលប់មកពណ៌ដើមវិញ
    }
});
// =========================================
// Activity 6: Scratch-to-Reveal Logic
// =========================================
const canvas = document.getElementById('scratch-canvas');
const ctx = canvas.getContext('2d');
const container = document.getElementById('scratch-container');

// កំណត់ទំហំ Canvas ឱ្យប៉ុនគ្នាហ្នឹងប្រអប់
canvas.width = container.offsetWidth;
canvas.height = container.offsetHeight;

// ចាក់ពណ៌ផ្ទៃខាងលើ (ពណ៌ Soft Rose)
ctx.fillStyle = '#F4C2C2'; 
ctx.fillRect(0, 0, canvas.width, canvas.height);

// សរសេរអក្សរពីលើផ្ទៃកោស
ctx.font = '18px Montserrat, sans-serif';
ctx.fillStyle = '#800020';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('កោសទីនេះ 👇', canvas.width / 2, canvas.height / 2);

let isDrawing = false;

// មុខងារចាប់យកទីតាំងម្រាមដៃ (គាំទ្រទាំង Touch និង Mouse)
function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

function startPosition(e) {
    isDrawing = true;
    scratch(e);
}

function endPosition() {
    isDrawing = false;
    ctx.beginPath(); // កាត់ផ្តាច់ខ្សែបន្ទាត់ពេលដកដៃចេញ
}

function scratch(e) {
    if (!isDrawing) return;
    e.preventDefault(); // ការពារកុំឱ្យអេក្រង់រំកិលចុះឡើងពេលកំពុងអូសកោសនៅលើ iPad

    const pos = getMousePos(e);

    // បច្ចេកទេសលុបពណ៌ (Destination Out)
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 30; // ទំហំនៃស្នាមកោស (ម្រាមដៃ)
    ctx.lineCap = 'round';

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
}

// ភ្ជាប់ Event សម្រាប់ Mouse (កុំព្យូទ័រ)
canvas.addEventListener('mousedown', startPosition);
canvas.addEventListener('mouseup', endPosition);
canvas.addEventListener('mousemove', scratch);

// ភ្ជាប់ Event សម្រាប់ Touch (ទូរស័ព្ទ / iPad)
canvas.addEventListener('touchstart', startPosition, { passive: false });
canvas.addEventListener('touchend', endPosition);
canvas.addEventListener('touchmove', scratch, { passive: false });
// =========================================
// Activity 7: Falling Elements Logic
// =========================================
const magicBtn = document.getElementById('magic-btn');
const emojis = ['🌸', '💖', '✨', '🌹', '🦋'];

magicBtn.addEventListener('click', () => {
    // ដូរអក្សរប៊ូតុងពេលចុចរួច
    magicBtn.innerText = 'ឡូយអត់? ❤🎈🎉🥰';
    magicBtn.style.backgroundColor = '#600018';
    
    // បង្កើតរបស់ធ្លាក់ចំនួន ៥០ គ្រាប់
    createFallingElements(150);
});

function createFallingElements(amount) {
    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            const el = document.createElement('div');
            el.classList.add('falling-element');
            
            // រើសរូប Emoji ដោយចៃដន្យ
            el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            
            // ទម្លាក់នៅទីតាំងឆ្វេងស្តាំដោយចៃដន្យ
            el.style.left = Math.random() * 100 + 'vw';
            
            // កំណត់ទំហំ និងល្បឿនធ្លាក់ខុសៗគ្នាដើម្បីឱ្យមើលទៅធម្មជាតិ
            el.style.fontSize = (Math.random() * 20 + 15) + 'px';
            el.style.animationDuration = (Math.random() * 3 + 2) + 's'; // ធ្លាក់ចន្លោះពី ២ ទៅ ៥ វិនាទី
            
            document.body.appendChild(el);

            // លុបរូបនោះចេញវិញពេលវាធ្លាក់ផុតអេក្រង់ ដើម្បីកុំឱ្យធ្ងន់កុំព្យូទ័រ/iPad
            setTimeout(() => {
                el.remove();
            }, 5000);
            
        }, i * 100); // ទម្លាក់ម្តងមួយៗមិនឱ្យព្រមគ្នាពេក
    }
}
// =========================================
// Activity 8: Digital Love Letter Logic
// =========================================
const envelope = document.getElementById('love-envelope');

envelope.addEventListener('click', () => {
    // បិទ/បើក ស្រោមសំបុត្រពេលចុច
    envelope.classList.toggle('open');
});
// =========================================
// Activity 9: Voucher Collection Logic
// =========================================
const claimBtns = document.querySelectorAll('.claim-btn');

claimBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const voucherCard = this.closest('.voucher-card');
        
        // ប្តូរស្ថានភាពទៅជា "បានប្រើហើយ"
        voucherCard.classList.add('claimed');
        this.innerText = 'បានប្រើហើយ ✔️';
        
        // លោតសារបញ្ជាក់ផ្អែមល្ហែម
        setTimeout(() => {
            alert("💖 ប័ណ្ណត្រូវបានកត់ត្រា! កុំភ្លេច Screenshot ផ្ញើមកបងដើម្បីទូទាត់ណា៎ទីស្រឡាញ់!");
        }, 300); // រង់ចាំ 0.3 វិនាទីសិនមុនលោតសារ ដើម្បីឱ្យដូរពណ៌ប័ណ្ណទាន់
    });
});
// =========================================
// Activity 10: Typing Story Logic
// =========================================
const typingBtn = document.getElementById('start-typing-btn');
const typingTextElement = document.getElementById('typing-text');

// សារដែលត្រូវបង្ហាញ (បងអាចកែប្រែវាបានតាមចិត្ត)
const storyText = "ទោះបីជាបងមិនទាន់មានអ្វីមួយអោយស្ថិតស្ថេរសម្រាប់យើងឥលូវ ប៉ុន្តែយ៉ាងណាបេះដូងបងហាអូន គឺខំដើម្បីតែអូនតែម្នាក់ហ្នឹងឯងគិតមើល កាដូមួយនេះប្រហែលជាមិនមានតម្លៃជាទឹកប្រាក់រាប់ពាន់ដុល្លារ តែវាជាញើសឈាម និងពេលវេលាដែលបងខិតខំតស៊ូរៀនសរសេរកូដដើម្បីបង្កើតវាអោយអូនឯង រីករាយថ្ងៃកំណើតណា៎ ក្មេងតូច! 💖 បងស្រឡាញ់អូនខ្លាំងបំផុត!បំផុត! 🎂🎉";

let index = 0;
let isTyping = false;

typingBtn.addEventListener('click', () => {
    if (isTyping) return; // បើកំពុងវាយអក្សរហើយ មិនឱ្យចុចត្រួតគ្នាទេ
    
    isTyping = true;
    typingBtn.style.display = 'none'; // លាក់ប៊ូតុងពេលចាប់ផ្តើមអាន
    typingTextElement.innerHTML = ''; // លុបអក្សរចាស់ចោល (បើសិនមាន)
    index = 0;
    
    typeWriter();
});

function typeWriter() {
    if (index < storyText.length) {
        typingTextElement.innerHTML += storyText.charAt(index);
        index++;
        // ល្បឿនវាយអក្សរ (៥០ មីលីវិនាទី ក្នុងមួយតួអក្សរ)
        setTimeout(typeWriter, 50); 
    } else {
        // ពេលវាយចប់ អាចបាញ់ក្រដាសពណ៌អបអរម្តងទៀតក៏បាន
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#800020', '#F4C2C2']
        });
    }
}
// =========================================
// Activity 4: Love Counter Logic
// =========================================
// ថ្ងៃចាប់ផ្តើមនៃក្តីស្រឡាញ់៖ ១៧ តុលា ២០១៨
const anniversaryDate = new Date("2018-10-17T00:00:00").getTime();

function updateLoveTimer() {
    const now = new Date().getTime();
    const difference = now - anniversaryDate;

    // គណនាពេលវេលា
    const daysTotal = Math.floor(difference / (1000 * 60 * 60 * 24));
    const years = Math.floor(daysTotal / 365);
    const months = Math.floor((daysTotal % 365) / 30);
    const days = Math.floor((daysTotal % 365) % 30);
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // បញ្ជូនទៅបង្ហាញលើអេក្រង់
    document.getElementById("c-years").innerText = years;
    document.getElementById("c-months").innerText = months;
    document.getElementById("c-days").innerText = days;
    document.getElementById("c-hours").innerText = hours;
    document.getElementById("c-minutes").innerText = minutes;
    document.getElementById("c-seconds").innerText = seconds;
}

// ឱ្យនាឡិការត់រៀងរាល់ ១ វិនាទី
if (document.getElementById("love-timer")) {
    setInterval(updateLoveTimer, 1000);
    updateLoveTimer(); 
}