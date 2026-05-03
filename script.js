document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const form = document.getElementById('gratitude-form');
    const input = document.getElementById('gratitude-input');
    const submitBtn = document.getElementById('submit-btn');
    const statusMsg = document.getElementById('status-message');
    const gardenGrid = document.getElementById('garden-grid');
    const totalSeedsEl = document.getElementById('total-seeds');
    const resetBtn = document.getElementById('reset-btn');
    const downloadBtn = document.getElementById('download-btn');
    const memoryBtn = document.getElementById('memory-btn');
    
    // Zen Mode
    const zenToggle = document.getElementById('zen-toggle');
    const mainWrapper = document.getElementById('main-wrapper');

    // Modal
    const memoryModal = document.getElementById('memory-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const memoryDateEl = document.getElementById('memory-date');
    const memoryTextEl = document.getElementById('memory-text');
    const memoryImgEl = document.getElementById('memory-img');
    const deleteMemoryBtn = document.getElementById('delete-memory-btn');
    
    // Streak Elements
    const currentStreakEl = document.getElementById('current-streak');
    const longestStreakEl = document.getElementById('longest-streak');

    // Achievement Badges
    const badgeSeedling = document.getElementById('badge-seedling');
    const badgeStreak = document.getElementById('badge-streak');
    const badgeMaster = document.getElementById('badge-master');

    // Tab Elements
    const tabJournal = document.getElementById('tab-journal');
    const tabGarden = document.getElementById('tab-garden');
    const viewJournal = document.getElementById('view-journal');
    const viewGarden = document.getElementById('view-garden');
    
    // Breathing Elements
    const breathingContainer = document.getElementById('breathing-container');
    const breathingCircle = document.querySelector('.breathing-circle');
    const breathingText = document.getElementById('breathing-text');
    const skipBreathingBtn = document.getElementById('skip-breathing-btn');

    // Realistic Plant Assets
    const plantAssets = [
        'assets/fern_sprout.png',
        'assets/sunflower.png',
        'assets/oak_tree.png',
        'assets/cherry_blossom.png'
    ];

    // Seed Magic Keywords
    const keywordMap = {
        'love': 'assets/cherry_blossom.png',
        'family': 'assets/cherry_blossom.png',
        'friend': 'assets/cherry_blossom.png',
        'partner': 'assets/cherry_blossom.png',
        'work': 'assets/oak_tree.png',
        'goal': 'assets/oak_tree.png',
        'proud': 'assets/oak_tree.png',
        'achieve': 'assets/oak_tree.png',
        'peace': 'assets/fern_sprout.png',
        'rest': 'assets/fern_sprout.png',
        'health': 'assets/fern_sprout.png',
        'nature': 'assets/fern_sprout.png',
        'fun': 'assets/sunflower.png',
        'happy': 'assets/sunflower.png',
        'sun': 'assets/sunflower.png',
        'food': 'assets/sunflower.png',
        'beautiful': 'assets/cherry_blossom.png'
    };

    let entries = [];
    let currentMemoryId = null;
    let hasBreathed = false;

    function init() {
        applyTimeOfDayTheme();
        setupTabs();
        loadEntries();
        renderGarden();
        checkDailyLock();
        updateStreaks();
        checkAchievements();
        checkMemoryEligibility();
        
        setInterval(applyTimeOfDayTheme, 60000); // Check theme every minute
    }

    // Breathing Ritual Logic
    function startBreathingRitual() {
        if (hasBreathed || input.disabled) {
            breathingContainer.classList.add('hidden');
            form.classList.remove('hidden');
            return;
        }

        form.classList.add('hidden');
        breathingContainer.classList.remove('hidden');
        
        // Reset animation
        breathingCircle.style.animation = 'none';
        
        // Countdown phase
        breathingText.textContent = 'Get ready to center yourself...';
        
        setTimeout(() => { if (!hasBreathed) breathingText.textContent = '3'; }, 2000);
        setTimeout(() => { if (!hasBreathed) breathingText.textContent = '2'; }, 3000);
        setTimeout(() => { if (!hasBreathed) breathingText.textContent = '1'; }, 4000);
        
        // Breathing phase
        setTimeout(() => {
            if (hasBreathed) return;
            breathingCircle.style.animation = 'breatheInOut 8s ease-in-out forwards';
            breathingText.textContent = 'Inhale...';
        }, 5000);
        
        setTimeout(() => {
            if (hasBreathed) return;
            breathingText.textContent = 'Hold...';
        }, 9000);
        
        setTimeout(() => {
            if (hasBreathed) return;
            breathingText.textContent = 'Exhale...';
        }, 10000);
        
        setTimeout(() => {
            if (hasBreathed) return;
            finishBreathing();
        }, 13000);
    }

    function finishBreathing() {
        hasBreathed = true;
        breathingContainer.classList.add('hidden');
        form.classList.remove('hidden');
        form.classList.add('fade-in');
    }

    skipBreathingBtn.addEventListener('click', finishBreathing);

    // Zen Mode
    zenToggle.addEventListener('click', () => {
        mainWrapper.classList.toggle('zen-mode-active');
        if (mainWrapper.classList.contains('zen-mode-active') && !tabGarden.classList.contains('active')) {
            switchTab('garden');
        }
    });

    // Theme & Ambient Logic
    function applyTimeOfDayTheme() {
        const hour = new Date().getHours();
        let theme = 'theme-day';
        
        if (hour >= 5 && hour < 9) {
            theme = 'theme-dawn';
        } else if (hour >= 9 && hour < 17) {
            theme = 'theme-day';
        } else if (hour >= 17 && hour < 20) {
            theme = 'theme-dusk';
        } else {
            theme = 'theme-night';
        }
        
        document.body.className = theme;
        generateAmbientParticles(theme);
    }

    function generateAmbientParticles(theme) {
        const container = document.getElementById('ambient-particles');
        container.innerHTML = '';
        const count = theme.includes('night') || theme.includes('dusk') ? 40 : 20;
        
        for(let i=0; i<count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = `${Math.random() * 100}%`;
            p.style.top = `${Math.random() * 100}%`;
            p.style.animationDelay = `${Math.random() * 15}s`;
            p.style.animationDuration = `${15 + Math.random() * 20}s`;
            const size = Math.random() * 4 + 2;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            container.appendChild(p);
        }
    }

    // Tab Logic
    function setupTabs() {
        tabJournal.addEventListener('click', () => {
            switchTab('journal');
            if (!hasBreathed && !input.disabled) {
                startBreathingRitual();
            }
        });
        tabGarden.addEventListener('click', () => switchTab('garden'));
    }

    function switchTab(tabName) {
        if (tabName === 'journal') {
            tabJournal.classList.add('active');
            tabGarden.classList.remove('active');
            viewJournal.classList.add('active');
            viewJournal.classList.remove('hidden');
            viewGarden.classList.remove('active');
            viewGarden.classList.add('hidden');
        } else {
            tabGarden.classList.add('active');
            tabJournal.classList.remove('active');
            viewGarden.classList.add('active');
            viewGarden.classList.remove('hidden');
            viewJournal.classList.remove('active');
            viewJournal.classList.add('hidden');
        }
    }

    // Data Management
    function loadEntries() {
        const stored = localStorage.getItem('gratitudeEntries');
        if (stored) {
            try {
                entries = JSON.parse(stored);
            } catch (e) {
                console.error("Could not parse entries", e);
                entries = [];
            }
        }
    }

    function saveEntries() {
        localStorage.setItem('gratitudeEntries', JSON.stringify(entries));
    }

    function getTodayString() {
        const today = new Date();
        return today.toISOString().split('T')[0];
    }
    
    function getYesterdayString() {
        const date = new Date();
        date.setDate(date.getDate() - 1);
        return date.toISOString().split('T')[0];
    }

    // Seed Magic
    function analyzeTextForAsset(text) {
        const lowerText = text.toLowerCase();
        for (const [word, asset] of Object.entries(keywordMap)) {
            if (lowerText.includes(word)) {
                return asset;
            }
        }
        return plantAssets[Math.floor(Math.random() * plantAssets.length)];
    }

    // Memory Modal & Pruning
    function openMemoryModal(entry) {
        currentMemoryId = entry.id;
        
        const [year, month, day] = entry.date.split('-');
        const dateObj = new Date(year, month - 1, day);
        memoryDateEl.textContent = dateObj.toLocaleDateString(undefined, { 
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
        });
        memoryTextEl.textContent = `"${entry.text}"`;
        memoryImgEl.src = entry.asset;
        
        memoryModal.classList.remove('hidden');
    }

    closeModalBtn.addEventListener('click', () => {
        memoryModal.classList.add('hidden');
        const plantEls = document.querySelectorAll('.plant-container');
        plantEls.forEach(el => el.classList.remove('highlight'));
    });

    deleteMemoryBtn.addEventListener('click', () => {
        if (!currentMemoryId) return;
        
        if (confirm("Are you sure you want to prune this memory from your garden?")) {
            entries = entries.filter(e => e.id !== currentMemoryId);
            saveEntries();
            updateStreaks();
            checkAchievements();
            renderGarden();
            checkDailyLock();
            checkMemoryEligibility();
            
            memoryModal.classList.add('hidden');
        }
    });

    function checkMemoryEligibility() {
        const today = new Date();
        const eligibleEntries = entries.filter(e => {
            const entryDate = new Date(e.date + 'T00:00:00Z');
            const diffDays = Math.floor((today - entryDate) / (1000 * 60 * 60 * 24));
            return diffDays >= 2;
        });

        if (eligibleEntries.length > 0) {
            memoryBtn.classList.remove('hidden');
        } else {
            memoryBtn.classList.add('hidden');
        }
    }

    memoryBtn.addEventListener('click', () => {
        const today = new Date();
        const eligibleEntries = entries.filter(e => {
            const entryDate = new Date(e.date + 'T00:00:00Z');
            const diffDays = Math.floor((today - entryDate) / (1000 * 60 * 60 * 24));
            return diffDays >= 2;
        });

        if (eligibleEntries.length === 0) return;

        const memory = eligibleEntries[Math.floor(Math.random() * eligibleEntries.length)];
        
        const plantEls = document.querySelectorAll('.plant-container');
        plantEls.forEach(el => el.classList.remove('highlight'));
        
        const targetEl = Array.from(plantEls).find(el => el.dataset.id === memory.id);
        if (targetEl) {
            targetEl.classList.add('highlight');
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        setTimeout(() => {
            openMemoryModal(memory);
        }, 1000);
    });

    // Streaks & Achievements
    function updateStreaks() {
        if (entries.length === 0) {
            currentStreakEl.textContent = '0';
            longestStreakEl.textContent = '0';
            return;
        }

        const uniqueDates = [...new Set(entries.map(e => e.date))].sort();
        let current = 0;
        let longest = 0;
        let tempStreak = 1;
        
        for (let i = 1; i < uniqueDates.length; i++) {
            const d1 = new Date(uniqueDates[i-1] + 'T00:00:00Z');
            const d2 = new Date(uniqueDates[i] + 'T00:00:00Z');
            const diffDays = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
            
            if (diffDays === 1) {
                tempStreak++;
            } else if (diffDays > 1) {
                tempStreak = 1;
            }
            if (tempStreak > longest) longest = tempStreak;
        }
        if (tempStreak > longest) longest = tempStreak;
        if (uniqueDates.length === 1) longest = 1;

        const lastDate = uniqueDates[uniqueDates.length - 1];
        const todayStr = getTodayString();
        const yesterdayStr = getYesterdayString();
        
        if (lastDate === todayStr || lastDate === yesterdayStr) {
            current = 1;
            for (let i = uniqueDates.length - 1; i > 0; i--) {
                const d1 = new Date(uniqueDates[i-1] + 'T00:00:00Z');
                const d2 = new Date(uniqueDates[i] + 'T00:00:00Z');
                const diffDays = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
                if (diffDays === 1) {
                    current++;
                } else {
                    break;
                }
            }
        }

        currentStreakEl.textContent = current;
        longestStreakEl.textContent = longest;
    }

    function checkAchievements() {
        const total = entries.length;
        const longestStreak = parseInt(longestStreakEl.textContent) || 0;

        if (total >= 1) badgeSeedling.classList.remove('locked');
        else badgeSeedling.classList.add('locked');

        if (longestStreak >= 7) badgeStreak.classList.remove('locked');
        else badgeStreak.classList.add('locked');

        if (total >= 30) badgeMaster.classList.remove('locked');
        else badgeMaster.classList.add('locked');
    }

    // Form Logic
    function checkDailyLock() {
        const todayStr = getTodayString();
        const submittedToday = entries.some(entry => entry.date === todayStr);

        if (submittedToday) {
            lockInput("You already planted a seed today! See you tomorrow. ☀️");
            // If locked, we don't need breathing ritual
            breathingContainer.classList.add('hidden');
            form.classList.remove('hidden');
        } else {
            unlockInput();
            if (tabJournal.classList.contains('active')) {
                startBreathingRitual();
            }
        }
    }

    function lockInput(msg) {
        input.disabled = true;
        submitBtn.disabled = true;
        input.placeholder = "Great job today! Come back tomorrow to plant another seed.";
        statusMsg.textContent = msg;
        statusMsg.className = 'status-msg';
    }

    function unlockInput() {
        input.disabled = false;
        submitBtn.disabled = false;
        input.placeholder = "Write down one thing you are grateful for... (longer entries grow bigger plants!)";
        statusMsg.className = 'status-msg hidden';
    }

    function showMessage(msg, isError = false) {
        statusMsg.textContent = msg;
        statusMsg.className = isError ? 'status-msg error' : 'status-msg';
        
        setTimeout(() => {
            if (!input.disabled) {
                statusMsg.className = 'status-msg hidden';
            }
        }, 3000);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const text = input.value.trim();
        if (!text) return;

        const todayStr = getTodayString();
        
        if (entries.some(entry => entry.date === todayStr)) {
            showMessage("You already submitted an entry today.", true);
            return;
        }

        const chosenAsset = analyzeTextForAsset(text);
        
        const newEntry = {
            id: Date.now().toString(),
            date: todayStr,
            text: text,
            asset: chosenAsset
        };

        entries.push(newEntry);
        saveEntries();
        updateStreaks();
        checkAchievements();
        checkMemoryEligibility();

        input.value = '';
        renderNewPlant(newEntry);
        checkDailyLock();
        
        setTimeout(() => {
            switchTab('garden');
        }, 800);
    });

    // Rendering
    function createPlantElement(entry) {
        const container = document.createElement('div');
        container.className = 'plant-container';
        container.dataset.id = entry.id; 
        
        // Open modal on click
        container.addEventListener('click', () => openMemoryModal(entry));
        
        const charCount = entry.text.length;
        const scaleFactor = Math.min(1.3, 0.8 + (charCount / 200) * 0.5);
        container.style.setProperty('--plant-scale', scaleFactor.toFixed(2));
        
        const img = document.createElement('img');
        if (entry.asset) {
            img.src = entry.asset;
            img.alt = "Planted Tree";
        } else {
            const randomAsset = plantAssets[Math.floor(Math.random() * plantAssets.length)];
            img.src = randomAsset;
            img.alt = entry.plant || "Planted Tree";
            entry.asset = randomAsset;
            saveEntries();
        }
        
        container.appendChild(img);
        return container;
    }

    function renderNewPlant(entry) {
        const plantEl = createPlantElement(entry);
        plantEl.classList.add('new');
        gardenGrid.appendChild(plantEl);
        totalSeedsEl.textContent = entries.length;
        
        setTimeout(() => {
            plantEl.classList.remove('new');
        }, 600);
    }

    function renderGarden() {
        gardenGrid.innerHTML = '';
        entries.forEach(entry => {
            gardenGrid.appendChild(createPlantElement(entry));
        });
        totalSeedsEl.textContent = entries.length;
    }

    // Export Logic
    downloadBtn.addEventListener('click', () => {
        if (entries.length === 0) {
            alert("Your garden is empty! Plant some seeds first.");
            return;
        }
        
        let content = "My Gratitude Journal\n====================\n\n";
        entries.forEach(e => {
            content += `Date: ${e.date}\n`;
            content += `Gratitude: ${e.text}\n`;
            content += `--------------------\n\n`;
        });
        
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Gratitude_Journal_${getTodayString()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    resetBtn.addEventListener('click', () => {
        if(confirm("Are you sure you want to clear your entire garden? This cannot be undone.")) {
            localStorage.removeItem('gratitudeEntries');
            entries = [];
            renderGarden();
            checkDailyLock();
            updateStreaks();
            checkAchievements();
            checkMemoryEligibility();
        }
    });

    init();
});
