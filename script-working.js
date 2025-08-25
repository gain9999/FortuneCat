// Complete working Fortune Cat script

// Cat images using reliable emoji SVGs only
var catImages = [
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><text y="70" x="50" font-size="60" text-anchor="middle">🐱</text></svg>'),
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><text y="70" x="50" font-size="60" text-anchor="middle">😸</text></svg>'),
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><text y="70" x="50" font-size="60" text-anchor="middle">😺</text></svg>'),
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><text y="70" x="50" font-size="60" text-anchor="middle">🙀</text></svg>'),
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><text y="70" x="50" font-size="60" text-anchor="middle">😻</text></svg>'),
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><text y="70" x="50" font-size="60" text-anchor="middle">🐈</text></svg>')
];

console.log('catImages initialized:', catImages.length, 'items');

const fortunes = {
    love: [
        "Like a cat finding its favorite sunny spot, love will find you when you're most comfortable being yourself! 😻💕",
        "Your heart will purr with joy as your perfect match appears - just like cats know their favorite humans! 🐱❤️",
        "An old connection will return like a cat coming home, bringing warmth and affection! 🔥😺",
        "A chance encounter will make your heart skip like a playful kitten - keep your whiskers twitching! 💖🐾",
        "Your relationship will deepen like the trust between a cat and its beloved owner! 🌹🐱",
        "True love will find you through shared passions, just like cats bond over mutual chin scratches! ✨😸",
        "Someone will surprise you with affection as sweet as a cat bringing you a gift! 💐🐾",
        "Your soulmate is closer than you think - they might already be purring nearby! 🌟😻",
        "Distance means nothing when hearts connect like cats calling to each other across rooftops! 🌍🐱",
        "Self-love will bloom first, making you irresistible like a confident cat in a sunbeam! 💖☀️",
        "A message of love will arrive as unexpectedly as a cat appearing on your windowsill! 📝🪟",
        "Your past heartbreak was just preparing you for a love story as magical as a cat's nine lives! 🦋💫",
        "Someone is falling for your authentic self - no need to hide like a shy kitten! 🎭😺",
        "A celebration will spark new romance, like cats drawn together by the sound of treats! 💒🐾",
        "Your heart will open wide like a cat stretching in the morning sun, attracting pure love! 💚☀️",
        "Two paths will merge into one beautiful journey, like cats curling up together for warmth! 🛤️🐱",
        "A creative collaboration will blossom into something deeper, like cats bonding through play! 🎨😸"
    ],
    career: [
        "Like a cat landing on its feet, you'll gracefully leap into a new opportunity within 3 months! 🐾🚀",
        "Your talents will be recognized like a cat's purr - impossible to ignore and utterly charming! ✨😸",
        "A career change will bring happiness, just like a cat finding the perfect napping spot! 📈🐱",
        "Your hard work will pay off magnificently, like a cat finally catching that elusive red dot! 🏆🔴",
        "A mentor will appear to guide you, like a wise old cat teaching a kitten to hunt! 🌟🐱",
        "Your leadership will shine bright, commanding respect like a regal house cat! 👑😺",
        "Your side project will flourish like catnip in a sunny garden! 💡🌿",
        "International opportunities will call to you like cats responding to a can opener! 🌏🐾",
        "Your unique skills will solve problems with the precision of a cat's pounce! 🧩🐱",
        "A networking event will connect you with allies, like cats forming their perfect colony! 🤝😸",
        "Your passion project will gain attention like a kitten video going viral! 📢📱",
        "Technology will boost your career like a cat using its nine lives to succeed! 💻🐾",
        "Your expertise will be featured prominently, like a show cat winning best in breed! 📺🏆",
        "A competitor will become your ally, like former alley cats sharing territory! 🔄🐱",
        "Work-life balance will improve like a cat perfecting the art of strategic napping! ⚖️😴",
        "A fun skill will become invaluable, like a cat's ability to always land upright! 🎯🐾",
        "Your dream company will reach out like a cat choosing its favorite human! 🎪😻"
    ],
    wealth: [
        "Financial abundance will flow to you like treats falling from a shaken bag! 💰🐾",
        "Your investments will multiply like a litter of profitable kittens! 📊😸",
        "Your generosity will return tenfold, like karma from feeding every stray cat! 🎁🐱",
        "A forgotten asset will resurface like a cat appearing after hiding all day! 💎😺",
        "Your financial wisdom will grow like a cat's instinct for finding the coziest spots! 🏦☀️",
        "Multiple income streams will flow like cats gathering around dinner time! 🌊🍽️",
        "An unexpected windfall will surprise you like finding a twenty in your cat's toy box! 🍀💸",
        "Your money mindset will shift like a cat transitioning from stray to pampered house pet! 🧠🏠",
        "Property investments will be as rewarding as a cat claiming the perfect sunny windowsill! 🏠☀️",
        "Digital assets will benefit you like a cat video going viral and earning ad revenue! ₿📱",
        "A debt will disappear like a cat making a strategic exit when bath time is mentioned! ✅🛁",
        "Your budgeting skills will sharpen like a cat's hunting instincts! 📋🎯",
        "A business idea will flourish like a cat cafe in a neighborhood of cat lovers! 🚀☕",
        "Shared finances will multiply wealth like two cats sharing the perfect sunbeam! 👫☀️",
        "Your credit will improve like a cat's reputation after finally using the litter box! 📈😹",
        "Passive income will flow like a cat's purr - constant and soothing! 😴💤",
        "A financial mentor will guide you like a mama cat teaching her kitten to hunt! 💼🐱"
    ],
    health: [
        "Your energy will soar like a kitten discovering its first feather toy! 🌱😻",
        "Small routine changes will improve your health like switching to the premium cat food! 💪🍽️",
        "Your body will heal and strengthen like a cat's remarkable recovery abilities! 🌿😺",
        "You'll find perfect balance like a cat gracefully walking on a narrow fence! ⚖️🐈",
        "Health concerns will resolve naturally, like a cat's self-healing through rest! 🧘‍♀️😴",
        "Your metabolism will boost like a cat after discovering a new favorite treat! 🔥🍿",
        "Mental clarity will sharpen like a cat's focus before the perfect pounce! 🧠🎯",
        "Holistic healing will transform you like a rescued cat finding its forever home! 🌸🏠",
        "Sleep quality will improve like a cat perfecting the art of the ultimate nap! 😴💤",
        "New movement practices will bring joy like a cat discovering laser pointer games! 🏃‍♀️🔴",
        "Your immune system will strengthen like a street cat's survival instincts! 🛡️🐾",
        "Mindfulness will bring peace like a cat's meditative purring session! 🧘📦",
        "Your skin will glow with health like a well-groomed cat's lustrous fur! ✨😻",
        "Food sensitivities will be identified like a cat detecting the wrong brand of food! 🥗👃",
        "Flexibility will improve like a cat stretching after a long sunny nap! 🤸‍♀️🌅",
        "Alternative healing will help you like catnip soothes an anxious kitty! 🌿🌾",
        "Mental health will stabilize like a confident house cat in its favorite territory! 🤗🏠"
    ],
    adventure: [
        "An exciting journey awaits like a cat discovering a whole new house to explore! ✈️😻",
        "You'll discover hidden talents like a cat finding unexpected ways to open doors! 🎭🚪",
        "A spontaneous decision will lead to adventure like a cat following an interesting scent! 🗺️👃",
        "New friendships will form like cats bonding during shared midnight adventures! 🤝🌙",
        "Your adventurous spirit will inspire others like a brave cat leading the way! 🦋🐾",
        "A road trip will bring discoveries like a cat exploring every corner of a new neighborhood! 🚗🏠",
        "Travel will expand your mind like a cat discovering there's more than one type of treat! 🌍🍿",
        "Outdoor adventures will reconnect you with nature like a cat rediscovering its wild side! 🏔️🌿",
        "Learning experiences will combine perfectly like a cat mastering both hunting and cuddling! 🎓🥰",
        "Your bucket list dreams will manifest like a cat somehow reaching that impossible high shelf! ✅😺",
        "Cultural events will spark passions like catnip awakening a sleepy kitty! 🎪🌿",
        "Water adventures will bring joy like a curious cat finally understanding the faucet! 🏄‍♀️💧",
        "Challenging activities will teach perseverance like a cat determined to catch the red dot! ⛰️🔴",
        "Volunteer work will fulfill you like a therapy cat bringing comfort to others! 🌟🥰",
        "Your adventure documentation will gain attention like viral cat videos! 📸📱",
        "Culinary adventures will expand your joy like a cat discovering gourmet treats! 🍜🍽️",
        "Bold activities will boost confidence like a cat conquering its fear of the vacuum! 🪂💪"
    ],
    wisdom: [
        "Ancient wisdom will reveal itself like a cat's timeless knowledge of comfort and survival! 📚🐱",
        "You'll become a source of guidance like a wise old cat teaching younger ones! 🕯️😺",
        "Deep reflection will bring clarity like a cat's patient observation before action! 🤔🐈",
        "Your intuition will sharpen like a cat's sixth sense for hidden tuna cans! 🔮🥫",
        "Life's lessons will unfold perfectly like a cat learning to land on its feet! 📖🐾",
        "A wise guide will appear like an elder cat showing you the best sunny spots! 🙏☀️",
        "Your writing will unlock insights like a cat discovering the secret to opening doors! ✍️🚪",
        "Dreams will carry messages like a cat's mysterious nighttime adventures! 🌙🌃",
        "Challenges will reveal strength like a cat's incredible ability to survive and thrive! 💎💪",
        "Your empathy will deepen like a cat's ability to sense when you need comfort! 💝🥰",
        "Meditation will connect you to truth like a cat's connection to cosmic mysteries! 🧘‍♂️✨",
        "Philosophical breakthroughs will shift your perspective like a cat seeing the world from high places! 🌅🏔️",
        "Past experiences will make sense like finally understanding your cat's strange behaviors! ⏰😻",
        "New teachings will complete your puzzle like finding the missing piece of cat wisdom! 🧩🧩",
        "Your healing journey will inspire others like a rescue cat showing others love is possible! 🌱❤️",
        "Forgiveness will free you like a cat releasing the need to knock things off tables! 🕊️😹",
        "Your unique perspective will solve problems like a cat finding creative ways to get attention! 🌍🐱"
    ]
};

const fortuneElements = {
    fire: ['love', 'career', 'adventure'],
    water: ['love', 'health', 'wisdom'],
    earth: ['wealth', 'health', 'career'],
    air: ['adventure', 'wisdom', 'career'],
    spirit: ['love', 'wisdom', 'adventure']
};

const moodModifiers = {
    excited: ['adventure', 'career'],
    calm: ['health', 'wisdom'],
    curious: ['wisdom', 'adventure'],
    hopeful: ['love', 'career'],
    adventurous: ['adventure', 'love']
};

const colorEnergy = {
    red: ['love', 'adventure'],
    blue: ['wisdom', 'health'],
    green: ['wealth', 'health'],
    purple: ['wisdom', 'love'],
    gold: ['wealth', 'career'],
    black: ['wisdom', 'adventure']
};

function generateFortune(answers) {
    const { color, number, element, time, mood } = answers;
    
    let categories = [];
    
    if (fortuneElements[element]) {
        categories.push(...fortuneElements[element]);
    }
    
    if (moodModifiers[mood]) {
        categories.push(...moodModifiers[mood]);
    }
    
    if (colorEnergy[color]) {
        categories.push(...colorEnergy[color]);
    }
    
    const categoryCount = {};
    categories.forEach(cat => {
        categoryCount[cat] = (categoryCount[cat] || 0) + 1;
    });
    
    const sortedCategories = Object.keys(categoryCount).sort((a, b) => categoryCount[b] - categoryCount[a]);
    const chosenCategory = sortedCategories[0] || 'love';
    
    const categoryFortunes = fortunes[chosenCategory];
    const fortuneIndex = (parseInt(number) - 1) % categoryFortunes.length;
    
    return categoryFortunes[fortuneIndex];
}

function formatDate() {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date().toLocaleDateString('en-US', options);
}

function showResult(fortuneText) {
    const questionnaireCard = document.getElementById('questionnaireCard');
    const resultCard = document.getElementById('resultCard');
    const fortuneTextEl = document.getElementById('fortuneText');
    const fortuneDateEl = document.getElementById('fortuneDate');
    
    if (questionnaireCard) questionnaireCard.style.display = 'none';
    if (resultCard) resultCard.style.display = 'block';
    if (fortuneTextEl) fortuneTextEl.textContent = fortuneText;
    if (fortuneDateEl) fortuneDateEl.innerHTML = `Fortune revealed on ${formatDate()}<br><small>🐾 Get your cat fortune at https://gain9999.github.io/fortunecat/ 🐾</small>`;
    
    if (resultCard) {
        setTimeout(() => {
            resultCard.style.opacity = '1';
            resultCard.style.transform = 'scale(1)';
        }, 100);
    }
}

function resetApp() {
    const questionnaireCard = document.getElementById('questionnaireCard');
    const resultCard = document.getElementById('resultCard');
    const form = document.getElementById('fortuneForm');
    
    if (resultCard) {
        resultCard.style.display = 'none';
        // Remove dynamic cat images
        const existingCats = resultCard.querySelectorAll('.dynamic-cat');
        existingCats.forEach(img => img.remove());
    }
    if (questionnaireCard) questionnaireCard.style.display = 'block';
    if (form) form.reset();
}

function getRandomCatImages() {
    console.log('getRandomCatImages called');
    console.log('catImages in function:', typeof catImages !== 'undefined' ? 'defined' : 'undefined');
    
    if (typeof catImages === 'undefined') {
        console.error('catImages is undefined in getRandomCatImages');
        return [];
    }
    
    const shuffled = [...catImages].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3); // Get 3 random cat images
}

function addDynamicCatImages() {
    const randomCats = getRandomCatImages();
    const resultCard = document.getElementById('resultCard');
    
    if (resultCard) {
        // Remove any existing cat images
        const existingCats = resultCard.querySelectorAll('.dynamic-cat');
        existingCats.forEach(img => img.remove());
        
        // Create actual img elements
        randomCats.forEach((catUrl, index) => {
            const catImg = document.createElement('img');
            catImg.src = catUrl;
            catImg.className = 'dynamic-cat';
            catImg.style.position = 'absolute';
            catImg.style.zIndex = '1';
            catImg.style.opacity = '0.8';
            catImg.style.pointerEvents = 'none';
            
            // Different positions and sizes for each cat
            if (index === 0) {
                catImg.style.bottom = '10px';
                catImg.style.left = '10px';
                catImg.style.width = '100px';
                catImg.style.height = 'auto';
            } else if (index === 1) {
                catImg.style.top = '10px';
                catImg.style.right = '10px';
                catImg.style.width = '70px';
                catImg.style.height = 'auto';
            } else if (index === 2) {
                catImg.style.bottom = '10px';
                catImg.style.right = '10px';
                catImg.style.width = '50px';
                catImg.style.height = 'auto';
            }
            
            // Add error handling
            catImg.onerror = function() {
                console.log('Failed to load cat image:', catUrl);
                this.style.display = 'none';
            };
            
            catImg.onload = function() {
                console.log('Successfully loaded cat image:', catUrl);
            };
            
            resultCard.appendChild(catImg);
        });
        
        console.log('Added cat images:', randomCats); // Debug log
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    console.log('handleFormSubmit called');
    console.log('catImages exists:', typeof catImages !== 'undefined');
    console.log('catImages value:', catImages);
    
    try {
        const form = document.getElementById('fortuneForm');
        
        const color = form.color.value;
        const number = form.number.value;
        const element = form.element.value;
        const time = form.time.value;
        const mood = form.mood.value;
        
        if (!color || !number || !element || !time || !mood) {
            alert('Please fill in all fields to get your cat fortune! 🐾');
            return false;
        }
        
        const answers = { color, number, element, time, mood };
        const fortune = generateFortune(answers);
        
        // Add dynamic cat images before showing result
        addDynamicCatImages();
        
        showResult(fortune);
        
        return false;
        
    } catch (error) {
        alert('Oops! Something went wrong. Please try again! 🐱\n' + error.message);
        return false;
    }
}

// Image save function with dynamic cats
async function saveAsImage() {
    try {
        const resultCard = document.getElementById('resultCard');
        
        // Get new random cats for the saved image
        const saveCats = getRandomCatImages();
        
        // Apply capture mode styling with dynamic cats
        resultCard.classList.add('capture-mode');
        
        // Override background for capture with new random cats
        const originalBackground = resultCard.style.backgroundImage;
        resultCard.style.backgroundImage = `
            url('${saveCats[0]}?width=150'),
            url('${saveCats[1]}?width=100'),
            url('${saveCats[2]}?width=80'),
            linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #ff6b6b 100%)
        `;
        resultCard.style.backgroundRepeat = 'no-repeat, no-repeat, no-repeat, no-repeat';
        resultCard.style.backgroundPosition = 'bottom left 15px, top right 15px, bottom right 15px, center';
        resultCard.style.backgroundSize = '120px auto, 80px auto, 60px auto, cover';
        
        await new Promise(resolve => setTimeout(resolve, 200));
        
        const canvas = await html2canvas(resultCard, {
            backgroundColor: null,
            scale: 2,
            useCORS: true,
            allowTaint: true,
            width: 414,
            height: 736
        });
        
        // Restore original styling
        resultCard.classList.remove('capture-mode');
        resultCard.style.backgroundImage = originalBackground;
        
        canvas.toBlob(async (blob) => {
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'my-cat-fortune.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
            
            alert('💾 Cat fortune image saved with unique cats! Share it to your Instagram story! 🐾');
        }, 'image/png', 0.9);
        
    } catch (error) {
        alert('Unable to save image. Please take a screenshot instead! 📸');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const saveBtn = document.getElementById('saveBtn');
    const retryBtn = document.getElementById('retryBtn');
    
    if (saveBtn) saveBtn.addEventListener('click', saveAsImage);
    if (retryBtn) retryBtn.addEventListener('click', resetApp);
    
    const resultCard = document.getElementById('resultCard');
    if (resultCard) {
        resultCard.style.opacity = '0';
        resultCard.style.transform = 'scale(0.8)';
        resultCard.style.transition = 'all 0.3s ease';
    }
});