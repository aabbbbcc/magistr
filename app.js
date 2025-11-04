let subjectTopics = {
    mentiq: ['Bütün suallar', 'Riyazi məntiq', 'Məntiq tapşırıqları'],
    informatika: ['Bütün suallar', 'Əsaslar', 'Alqoritmlər'],
    ingilis: ['Bütün suallar', 'Grammar', 'Vocabulary']
};

const mockQuestions = [
    // Məntiq sualları
    {
        id: 1,
        subject: 'mentiq',
        topic: 'Riyazi məntiq',
        question: '2 + 2 × 2 = ?',
        type: 'multiple',
        options: ['6', '8', '4', '10', '12'],
        correct: 'A',
        image: null
    },
    {
        id: 2,
        subject: 'mentiq',
        topic: 'Riyazi məntiq',
        question: 'Əgər A > B və B > C olarsa, hansı düzgündür?',
        type: 'multiple',
        options: ['A < C', 'A > C', 'A = C', 'Müəyyən deyil', 'Heç biri'],
        correct: 'B',
        image: null
    },
    {
        id: 5,
        subject: 'mentiq',
        topic: 'Riyazi məntiq',
        question: '15, 20, 25, 30, 35, ? - Ardıcıllıqda növbəti ədəd hansıdır?',
        type: 'multiple',
        options: ['38', '40', '42', '45', '50'],
        correct: 'B',
        image: null
    },
    {
        id: 6,
        subject: 'mentiq',
        topic: 'Məntiq tapşırıqları',
        question: 'Əgər bütün A-lar B-dir və bütün B-lər C-dir, onda hansı nəticə düzgündür?',
        type: 'multiple',
        options: ['Bütün C-lər A-dır', 'Bütün A-lar C-dir', 'Heç bir A C deyil', 'A və C eynidir', 'Müəyyən deyil'],
        correct: 'B',
        image: null
    },
    {
        id: 7,
        subject: 'mentiq',
        topic: 'Məntiq tapşırıqları',
        question: '5, 10, 20, 40, ? - Növbəti ədəd nədir?',
        type: 'multiple',
        options: ['60', '70', '80', '90', '100'],
        correct: 'C',
        image: null
    },
    {
        id: 8,
        subject: 'mentiq',
        topic: 'Riyazi məntiq',
        question: 'Əgər 3 alma 6 manat olarsa, 7 alma neçə manatolar?',
        type: 'multiple',
        options: ['12 manat', '13 manat', '14 manat', '15 manat', '16 manat'],
        correct: 'C',
        image: null
    },
    {
        id: 9,
        subject: 'mentiq',
        topic: 'Məntiq tapşırıqları',
        question: 'DÖRDLÜK sözü TÖZDÜK kimi yazılırsa, ÜÇLÜK necə yazılar?',
        type: 'multiple',
        options: ['ÜSLÜK', 'ÜZLÜK', 'TÇLÜK', 'ÜÇLÖK', 'ÜSLÖK'],
        correct: 'B',
        image: null
    },
    {
        id: 10,
        subject: 'mentiq',
        topic: 'Riyazi məntiq',
        question: 'Əgər A = 1, B = 2, C = 3 olarsa, CAB = ?',
        type: 'multiple',
        options: ['123', '312', '321', '132', '213'],
        correct: 'B',
        image: null
    },
    {
        id: 11,
        subject: 'mentiq',
        topic: 'Məntiq tapşırıqları',
        question: '2, 4, 8, 16, 32, ? - Ardıcıllıq necə davam edir?',
        type: 'multiple',
        options: ['48', '56', '60', '64', '72'],
        correct: 'D',
        image: null
    },
    {
        id: 12,
        subject: 'mentiq',
        topic: 'Riyazi məntiq',
        question: '100-dən 7 çıxıb, nəticədən yenə 7 çıxsaq və bu prosesi 5 dəfə təkrar etsək, nə qalar?',
        type: 'multiple',
        options: ['60', '65', '70', '75', '80'],
        correct: 'B',
        image: null
    },
    
    // İnformatika sualları
    {
        id: 3,
        subject: 'informatika',
        topic: 'Əsaslar',
        question: 'HTML nədir?',
        type: 'open',
        correctAnswer: 'HyperText Markup Language',
        image: null
    },
    {
        id: 13,
        subject: 'informatika',
        topic: 'Əsaslar',
        question: 'CPU nədir?',
        type: 'multiple',
        options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Unit', 'Computer Processing Unit', 'Central Power Unit'],
        correct: 'A',
        image: null
    },
    {
        id: 14,
        subject: 'informatika',
        topic: 'Əsaslar',
        question: 'RAM hansı növ yaddaşdır?',
        type: 'multiple',
        options: ['Daimi yaddaş', 'Müvəqqəti yaddaş', 'Xarici yaddaş', 'Virtual yaddaş', 'Keş yaddaş'],
        correct: 'B',
        image: null
    },
    {
        id: 15,
        subject: 'informatika',
        topic: 'Alqoritmlər',
        question: 'Alqoritm nədir?',
        type: 'multiple',
        options: ['Proqramlaşdırma dili', 'Məsələnin həlli üçün addımlar ardıcıllığı', 'Kompüter proqramı', 'Verilənlər bazası', 'Şəbəkə protokolu'],
        correct: 'B',
        image: null
    },
    {
        id: 16,
        subject: 'informatika',
        topic: 'Əsaslar',
        question: '1 Bayt neçə bitdir?',
        type: 'multiple',
        options: ['4 bit', '6 bit', '8 bit', '10 bit', '16 bit'],
        correct: 'C',
        image: null
    },
    {
        id: 17,
        subject: 'informatika',
        topic: 'Alqoritmlər',
        question: 'Dövrün (loop) əsas məqsədi nədir?',
        type: 'multiple',
        options: ['Verilənləri saxlamaq', 'Əməliyyatları təkrarlamaq', 'Proqramı dayandırmaq', 'Fayl yaratmaq', 'Şəbəkəyə qoşulmaq'],
        correct: 'B',
        image: null
    },
    {
        id: 18,
        subject: 'informatika',
        topic: 'Əsaslar',
        question: 'WWW nəyi bildirir?',
        type: 'multiple',
        options: ['World Wide Web', 'World Web Window', 'Wide World Web', 'Web World Wide', 'Window Web World'],
        correct: 'A',
        image: null
    },
    {
        id: 19,
        subject: 'informatika',
        topic: 'Əsaslar',
        question: 'IP ünvanı nədir?',
        type: 'multiple',
        options: ['Fayl adı', 'Şəbəkədə cihazın ünvanı', 'Proqram adı', 'Parol', 'Verilənlər bazası'],
        correct: 'B',
        image: null
    },
    {
        id: 20,
        subject: 'informatika',
        topic: 'Alqoritmlər',
        question: 'Hansı proqramlaşdırma dili veb səhifələr üçün istifadə olunur?',
        type: 'multiple',
        options: ['Python', 'C++', 'Java', 'HTML', 'Assembly'],
        correct: 'D',
        image: null
    },
    {
        id: 21,
        subject: 'informatika',
        topic: 'Əsaslar',
        question: 'USB nəyin qısaltmasıdır?',
        type: 'multiple',
        options: ['Universal Serial Bus', 'United System Bus', 'Universal System Base', 'United Serial Base', 'Universal Service Bus'],
        correct: 'A',
        image: null
    },
    
    // İngilis dili sualları
    {
        id: 4,
        subject: 'ingilis',
        topic: 'Grammar',
        question: 'She ___ to school every day.',
        type: 'multiple',
        options: ['go', 'goes', 'going', 'gone', 'went'],
        correct: 'B',
        image: null
    },
    {
        id: 22,
        subject: 'ingilis',
        topic: 'Grammar',
        question: 'I ___ my homework yesterday.',
        type: 'multiple',
        options: ['do', 'does', 'did', 'doing', 'done'],
        correct: 'C',
        image: null
    },
    {
        id: 23,
        subject: 'ingilis',
        topic: 'Vocabulary',
        question: '"Book" sözünün mənası nədir?',
        type: 'multiple',
        options: ['Kitab', 'Dəftər', 'Qələm', 'Kağız', 'Çanta'],
        correct: 'A',
        image: null
    },
    {
        id: 24,
        subject: 'ingilis',
        topic: 'Grammar',
        question: 'They ___ playing football now.',
        type: 'multiple',
        options: ['is', 'am', 'are', 'was', 'were'],
        correct: 'C',
        image: null
    },
    {
        id: 25,
        subject: 'ingilis',
        topic: 'Grammar',
        question: 'He ___ live in Baku.',
        type: 'multiple',
        options: ["don't", "doesn't", "isn't", "aren't", "wasn't"],
        correct: 'B',
        image: null
    },
    {
        id: 26,
        subject: 'ingilis',
        topic: 'Vocabulary',
        question: '"Teacher" sözünün mənası nədir?',
        type: 'multiple',
        options: ['Şagird', 'Müəllim', 'Direktor', 'Sinif', 'Məktəb'],
        correct: 'B',
        image: null
    },
    {
        id: 27,
        subject: 'ingilis',
        topic: 'Grammar',
        question: 'My sister is ___ than me.',
        type: 'multiple',
        options: ['tall', 'taller', 'tallest', 'more tall', 'most tall'],
        correct: 'B',
        image: null
    },
    {
        id: 28,
        subject: 'ingilis',
        topic: 'Grammar',
        question: 'I have ___ apple.',
        type: 'multiple',
        options: ['a', 'an', 'the', 'some', '-'],
        correct: 'B',
        image: null
    },
    {
        id: 29,
        subject: 'ingilis',
        topic: 'Vocabulary',
        question: '"Water" sözünün mənası nədir?',
        type: 'multiple',
        options: ['Yemək', 'Su', 'Çay', 'Şərbət', 'Süd'],
        correct: 'B',
        image: null
    },
    {
        id: 30,
        subject: 'ingilis',
        topic: 'Grammar',
        question: 'We ___ to the cinema last week.',
        type: 'multiple',
        options: ['go', 'goes', 'went', 'going', 'gone'],
        correct: 'C',
        image: null
    }
];

const leaderboardData = [
    { name: 'Əli Məmmədov', points: 1250, avatar: '👨' },
    { name: 'Ayşə İsmayılova', points: 1180, avatar: '👩' },
    { name: 'Rəşad Həsənov', points: 1050, avatar: '👨' },
    { name: 'Nigar Əliyeva', points: 980, avatar: '👩' },
    { name: 'Elvin Quliyev', points: 920, avatar: '👨' },
    { name: 'Sən', points: 0, avatar: '👤' }
];

let currentSubject = null;
let currentTopic = null;
let currentQuestionIndex = 0;
let userAnswers = {};
let userStats = { attempted: 0, correct: 0, points: 0 };
let userProfile = { name: '', surname: '', username: '', avatar: null };
let editingQuestionId = null;
let editingTopicData = null;
let examCards = [];
let editingExamCardId = null;
let currentExam = null;
let examStartTime = null;
let examTimerInterval = null;

function init() {
    loadFromStorage();
    initializeExampleData();
    updateDashboard();
    loadQuestionsTable();
    loadTopicsTable();
    updateLeaderboard();
    updateTopicDropdown();
    setupDragDrop();
    checkWarningModal();
    initQuestionsPage();
    initExamPage();
}

function initializeExampleData() {
    // Add example exam cards if none exist
    if (examCards.length === 0) {
        examCards = [
            {
                id: Date.now(),
                title: '2025 Magistr İmtahanı',
                description: 'Real imtahan şəraiti - 3 fənn üzrə 30 sual'
            },
            {
                id: Date.now() + 1,
                title: 'Məşq İmtahanı',
                description: 'Bilik səviyyənizi yoxlayın'
            },
            {
                id: Date.now() + 2,
                title: 'Sınaq İmtahanı 2025',
                description: 'Magistr qəbulu üçün hazırlıq'
            }
        ];
        saveExamCardsToStorage();
    }
}

function loadFromStorage() {
    const saved = localStorage.getItem('magistrData');
    if (saved) {
        const data = JSON.parse(saved);
        userAnswers = data.userAnswers || {};
        userStats = data.userStats || { attempted: 0, correct: 0, points: 0 };
        userProfile = data.userProfile || { name: '', surname: '', username: '', avatar: null };
    }
    
    const savedQuestions = localStorage.getItem('customQuestions');
    if (savedQuestions) {
        const custom = JSON.parse(savedQuestions);
        mockQuestions.push(...custom);
    }

    const savedTopics = localStorage.getItem('subjectTopics');
    if (savedTopics) {
        subjectTopics = JSON.parse(savedTopics);
    }

    const savedExamCards = localStorage.getItem('examCards');
    if (savedExamCards) {
        examCards = JSON.parse(savedExamCards);
    }

    if (userProfile.name) {
        const nameInput = document.getElementById('profileName');
        const surnameInput = document.getElementById('profileSurname');
        const usernameInput = document.getElementById('profileUsername');
        const avatarDisplay = document.getElementById('profileAvatarDisplay');
        
        if (nameInput) nameInput.value = userProfile.name;
        if (surnameInput) surnameInput.value = userProfile.surname;
        if (usernameInput) usernameInput.value = userProfile.username;
        if (avatarDisplay && userProfile.avatar) {
            avatarDisplay.innerHTML = `<img src="${userProfile.avatar}" alt="Avatar">`;
        }
    }
}

function saveToStorage() {
    const data = { userAnswers, userStats, userProfile };
    localStorage.setItem('magistrData', JSON.stringify(data));
}

function saveTopicsToStorage() {
    localStorage.setItem('subjectTopics', JSON.stringify(subjectTopics));
}

function saveExamCardsToStorage() {
    localStorage.setItem('examCards', JSON.stringify(examCards));
}

function selectSubject(subject) {
    currentSubject = subject;
    currentTopic = null;
    localStorage.setItem('currentSubject', subject);
    window.location.href = 'topics.html';
}

function loadExamCards() {
    const examCardsContainer = document.getElementById('examCardsContainer');
    if (!examCardsContainer) return;
    
    examCardsContainer.innerHTML = '';
    
    if (examCards.length === 0) {
        examCardsContainer.innerHTML = '<p style="text-align: center; color: #777; padding: 1rem;">Hələ imtahan yoxdur</p>';
        return;
    }
    
    examCards.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'exam-card';
        cardDiv.onclick = () => openExamModeModal(card.id);
        
        cardDiv.innerHTML = `
            <div class="exam-card-icon">
                <img src="exam.gif" alt="Exam" style="width: 100%; height: 100%; object-fit: contain;">
            </div>
            <div class="exam-card-content">
                <h3>${card.title}</h3>
                <p>${card.description}</p>
            </div>
        `;
        
        examCardsContainer.appendChild(cardDiv);
    });
}

let selectedExamId = null;

function openExamModeModal(examId) {
    selectedExamId = examId;
    const modal = document.getElementById('examModeModal');
    if (modal) modal.classList.add('active');
}

function closeExamModeModal() {
    const modal = document.getElementById('examModeModal');
    if (modal) modal.classList.remove('active');
    selectedExamId = null;
}

function selectExamMode(withTime) {
    if (!selectedExamId) return;
    
    localStorage.setItem('currentExamId', selectedExamId);
    localStorage.setItem('examWithTime', withTime);
    
    if (withTime) {
        localStorage.setItem('examStartTime', Date.now());
    }
    
    window.location.href = 'exam.html';
}

function startExamMode(examId) {
    const exam = examCards.find(e => e.id === examId);
    if (!exam) return;
    
    localStorage.setItem('currentExamId', examId);
    window.location.href = 'exam-mode.html';
}

function showTopicsPage() {
    const subject = localStorage.getItem('currentSubject') || 'mentiq';
    currentSubject = subject;
    
    const titles = {
        'mentiq': '🧠 Məntiq - Mövzular',
        'informatika': '💻 İnformatika - Mövzular',
        'ingilis': '📘 İngilis dili - Mövzular'
    };
    
    const titleElement = document.getElementById('topicsSubjectTitle');
    if (titleElement) {
        titleElement.textContent = titles[currentSubject];
    }
    
    loadTopics();
}

function loadTopics() {
    const topics = subjectTopics[currentSubject] || [];
    const topicsGrid = document.getElementById('topicsGrid');
    
    if (!topicsGrid) return;
    
    topicsGrid.innerHTML = '';
    
    const icons = ['🌟', '🎯', '⭐', '🚀', '💡', '🔥', '✨', '🎨', '📚', '🏆', '💪'];
    
    topics.forEach((topic, index) => {
        const topicQuestions = topic === 'Bütün suallar' 
            ? mockQuestions.filter(q => q.subject === currentSubject)
            : mockQuestions.filter(q => q.subject === currentSubject && q.topic === topic);
        
        const answered = topicQuestions.filter(q => userAnswers[q.id]).length;
        const progress = topicQuestions.length > 0 ? (answered / topicQuestions.length) * 100 : 0;
        
        const box = document.createElement('div');
        box.className = 'topic-box';
        box.onclick = () => selectTopic(topic);
        
        box.innerHTML = `
            <div class="topic-box-icon">${icons[index % icons.length]}</div>
            <div class="topic-box-title">${topic}</div>
            <div class="topic-box-count">${topicQuestions.length} sual</div>
            <div class="topic-progress-bar">
                <div class="topic-progress-fill" style="width: ${progress}%"></div>
            </div>
        `;
        
        topicsGrid.appendChild(box);
    });

    if (topics.length === 0) {
        topicsGrid.innerHTML = '<p style="text-align: center; color: #777; font-weight: 700;">Bu fənn üzrə hələ mövzu yoxdur</p>';
    }
}

function selectTopic(topic) {
    currentTopic = topic;
    currentQuestionIndex = 0;
    localStorage.setItem('currentTopic', topic);
    window.location.href = 'questions.html';
}

function getFilteredQuestions() {
    if (currentTopic === 'Bütün suallar') {
        return mockQuestions.filter(q => q.subject === currentSubject);
    }
    return mockQuestions.filter(q => 
        q.subject === currentSubject && q.topic === currentTopic
    );
}

function loadQuestion() {
    const questions = getFilteredQuestions();
    if (questions.length === 0) {
        const questionText = document.getElementById('questionText');
        const answerArea = document.getElementById('answerArea');
        if (questionText) questionText.textContent = 'Bu mövzu üzrə hələ sual yoxdur.';
        if (answerArea) answerArea.innerHTML = '';
        return;
    }

    const question = questions[currentQuestionIndex];
    
    const currentQ = document.getElementById('currentQ');
    const totalQ = document.getElementById('totalQ');
    if (currentQ) currentQ.textContent = currentQuestionIndex + 1;
    if (totalQ) totalQ.textContent = questions.length;
    
    const answered = questions.slice(0, currentQuestionIndex + 1).filter(q => userAnswers[q.id]).length;
    const progressPercent = ((answered) / questions.length) * 100;
    
    const progressNumber = document.getElementById('progressNumber');
    const progressCircle = document.getElementById('progressCircle');
    if (progressNumber) progressNumber.textContent = answered;
    if (progressCircle) {
        progressCircle.style.background = 
            `conic-gradient(var(--duolingo-green) ${progressPercent * 3.6}deg, var(--border-color) 0deg)`;
    }

    const questionImage = document.getElementById('questionImage');
    if (questionImage) {
        if (question.image) {
            questionImage.src = question.image;
            questionImage.classList.remove('hidden');
        } else {
            questionImage.classList.add('hidden');
        }
    }

    const questionText = document.getElementById('questionText');
    if (questionText) questionText.textContent = question.question;
    
    const resultMessage = document.getElementById('resultMessage');
    if (resultMessage) resultMessage.innerHTML = '';

    const answerArea = document.getElementById('answerArea');
    if (!answerArea) return;
    
    answerArea.innerHTML = '';

    if (question.type === 'multiple') {
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'options-grid';
        
        question.options.forEach((option, index) => {
            const letter = String.fromCharCode(65 + index);
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.innerHTML = `
                <input type="radio" name="answer" id="option${letter}" value="${letter}" style="display: none;">
                <div class="option-letter">${letter}</div>
                <label for="option${letter}" style="cursor: pointer; flex: 1;">${option}</label>
            `;
            optionDiv.onclick = () => {
                document.getElementById(`option${letter}`).checked = true;
                document.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
                optionDiv.classList.add('selected');
            };
            optionsDiv.appendChild(optionDiv);
        });
        
        answerArea.appendChild(optionsDiv);
    } else {
        const textarea = document.createElement('textarea');
        textarea.className = 'open-answer';
        textarea.id = 'openAnswerInput';
        textarea.placeholder = 'Cavabınızı bura yazın...';
        answerArea.appendChild(textarea);
    }

    const savedAnswer = userAnswers[question.id];
    if (savedAnswer) {
        if (question.type === 'multiple') {
            const radio = document.getElementById(`option${savedAnswer}`);
            if (radio) {
                radio.checked = true;
                radio.closest('.option').classList.add('selected');
            }
        } else {
            const openAnswer = document.getElementById('openAnswerInput');
            if (openAnswer) openAnswer.value = savedAnswer;
        }
    }
}

function submitAnswer() {
    const questions = getFilteredQuestions();
    const question = questions[currentQuestionIndex];
    let userAnswer = null;

    if (question.type === 'multiple') {
        const selected = document.querySelector('input[name="answer"]:checked');
        if (!selected) {
            alert('Zəhmət olmasa cavab seçin!');
            return;
        }
        userAnswer = selected.value;
    } else {
        const openAnswerInput = document.getElementById('openAnswerInput');
        userAnswer = openAnswerInput ? openAnswerInput.value.trim() : '';
        if (!userAnswer) {
            alert('Zəhmət olmasa cavabınızı yazın!');
            return;
        }
    }

    userAnswers[question.id] = userAnswer;
    userStats.attempted++;

    let isCorrect = false;
    
    if (question.type === 'multiple') {
        isCorrect = userAnswer === question.correct;
        
        // Highlight correct and incorrect answers
        document.querySelectorAll('.option').forEach((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            opt.style.pointerEvents = 'none';
            opt.style.cursor = 'default';
            
            if (letter === question.correct) {
                opt.classList.add('correct');
            } else if (letter === userAnswer && !isCorrect) {
                opt.classList.add('incorrect');
            }
        });
        
        if (isCorrect) {
            userStats.correct++;
            userStats.points += 10;
        }
    } else {
        isCorrect = userAnswer.toLowerCase().includes(question.correctAnswer.toLowerCase());
        
        if (isCorrect) {
            userStats.correct++;
            userStats.points += 10;
        }
    }

    saveToStorage();
    updateLeaderboard();
    
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Yoxlanıldı ✓';
        submitBtn.style.opacity = '0.6';
        
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Yoxla';
            submitBtn.style.opacity = '1';
            document.querySelectorAll('.option').forEach(opt => {
                opt.style.pointerEvents = 'auto';
                opt.style.cursor = 'pointer';
            });
        }, 3000);
    }
}

function nextQuestion() {
    const questions = getFilteredQuestions();
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        alert('🎉 Bütün suallar bitdi!');
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function updateDashboard() {
    const subjects = ['mentiq', 'informatika', 'ingilis'];
    
    // Update solved questions count for each subject
    subjects.forEach(subject => {
        const subjectQuestions = mockQuestions.filter(q => q.subject === subject);
        const answered = subjectQuestions.filter(q => userAnswers[q.id]).length;
        
        const solvedEl = document.getElementById(subject + 'Solved');
        if (solvedEl) solvedEl.textContent = answered;
    });
    
    // Calculate and update leaderboard rank
    leaderboardData[5].points = userStats.points;
    const sortedLeaderboard = [...leaderboardData].sort((a, b) => b.points - a.points);
    const userRank = sortedLeaderboard.findIndex(user => user.name === 'Sən') + 1;
    
    const rankEl = document.getElementById('leaderboardRank');
    if (rankEl) {
        if (userRank === 1) rankEl.textContent = '🥇 1-ci';
        else if (userRank === 2) rankEl.textContent = '🥈 2-ci';
        else if (userRank === 3) rankEl.textContent = '🥉 3-cü';
        else rankEl.textContent = `#${userRank}`;
    }
}

function updateLeaderboard() {
    leaderboardData[5].points = userStats.points;
    leaderboardData.sort((a, b) => b.points - a.points);
    
    const leaderboardList = document.getElementById('leaderboardList');
    if (!leaderboardList) return;
    
    leaderboardList.innerHTML = '';
    
    leaderboardData.forEach((user, index) => {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';
        if (user.name === 'Sən') {
            item.classList.add('current-user');
        }
        
        let rankIcon = index + 1;
        let rankClass = '';
        if (index === 0) {
            rankIcon = '🥇';
            rankClass = 'gold';
        } else if (index === 1) {
            rankIcon = '🥈';
            rankClass = 'silver';
        } else if (index === 2) {
            rankIcon = '🥉';
            rankClass = 'bronze';
        }
        
        item.innerHTML = `
            <div class="leaderboard-rank ${rankClass}">${rankIcon}</div>
            <div class="leaderboard-avatar">${user.avatar}</div>
            <div class="leaderboard-info">
                <div class="leaderboard-name">${user.name}</div>
                <div class="leaderboard-score">${index === 0 ? 'Lider' : (index + 1) + '-ci yer'}</div>
            </div>
            <div class="leaderboard-points">${user.points}</div>
        `;
        
        leaderboardList.appendChild(item);
    });
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
        btn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    }
}

function uploadAvatar(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            userProfile.avatar = e.target.result;
            const avatarDisplay = document.getElementById('profileAvatarDisplay');
            if (avatarDisplay) {
                avatarDisplay.innerHTML = `<img src="${e.target.result}" alt="Avatar">`;
            }
            saveToStorage();
        };
        reader.readAsDataURL(file);
    }
}

function saveProfile(event) {
    event.preventDefault();
    userProfile.name = document.getElementById('profileName').value;
    userProfile.surname = document.getElementById('profileSurname').value;
    userProfile.username = document.getElementById('profileUsername').value;
    saveToStorage();
    alert('✅ Profil məlumatları yadda saxlanıldı!');
}

function logout() {
    if (confirm('Çıxış etmək istədiyinizdən əminsiniz?')) {
        // Clear all user data
        localStorage.clear();
        // Redirect to home page or login page
        window.location.href = 'index.html';
    }
}

function showAdminTab(tab) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    document.querySelectorAll('.admin-content').forEach(c => c.classList.add('hidden'));
    
    const tabMap = {
        'addQuestion': 'addQuestionTab',
        'questions': 'questionsTab',
        'addTopic': 'addTopicTab',
        'topics': 'topicsTab',
        'addExamCard': 'addExamCardTab',
        'examCards': 'examCardsTab'
    };
    
    const tabElement = document.getElementById(tabMap[tab]);
    if (tabElement) tabElement.classList.remove('hidden');
}

function setupDragDrop() {
    const uploadArea = document.getElementById('questionImageUpload');
    if (!uploadArea) return;
    
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.classList.add('dragover');
        });
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.classList.remove('dragover');
        });
    });
    
    uploadArea.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length) {
            document.getElementById('questionImageInput').files = files;
            previewQuestionImage({ target: { files: files } });
        }
    });
}

function previewQuestionImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('questionImagePreview');
            if (preview) {
                preview.src = e.target.result;
                preview.classList.remove('hidden');
            }
        };
        reader.readAsDataURL(file);
    }
}

function updateTopicDropdown() {
    const subjectSelect = document.getElementById('adminSubject');
    const topicSelect = document.getElementById('adminTopic');
    
    if (!subjectSelect || !topicSelect) return;
    
    const subject = subjectSelect.value;
    
    topicSelect.innerHTML = '<option value="">Mövzu seçin</option>';
    
    const topics = subjectTopics[subject] || [];
    topics.forEach(topic => {
        if (topic !== 'Bütün suallar') {
            const option = document.createElement('option');
            option.value = topic;
            option.textContent = topic;
            topicSelect.appendChild(option);
        }
    });
}

function toggleOptions() {
    const typeSelect = document.getElementById('adminType');
    const optionsArea = document.getElementById('optionsArea');
    const openArea = document.getElementById('openAnswerArea');
    
    if (!typeSelect || !optionsArea || !openArea) return;
    
    const type = typeSelect.value;
    
    if (type === 'multiple') {
        optionsArea.classList.remove('hidden');
        openArea.classList.add('hidden');
    } else {
        optionsArea.classList.add('hidden');
        openArea.classList.remove('hidden');
    }
}

function saveQuestion(event) {
    event.preventDefault();
    
    const imageFile = document.getElementById('questionImageInput').files[0];
    let imageData = null;
    
    if (imageFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
            imageData = e.target.result;
            saveQuestionWithImage(imageData);
        };
        reader.readAsDataURL(imageFile);
    } else {
        saveQuestionWithImage(null);
    }
}

function saveQuestionWithImage(imageData) {
    const question = {
        id: editingQuestionId || Date.now(),
        subject: document.getElementById('adminSubject').value,
        topic: document.getElementById('adminTopic').value,
        question: document.getElementById('adminQuestion').value,
        type: document.getElementById('adminType').value,
        image: imageData
    };

    if (!question.topic) {
        alert('⚠️ Zəhmət olmasa mövzu seçin!');
        return;
    }

    if (question.type === 'multiple') {
        question.options = [
            document.getElementById('optionA').value,
            document.getElementById('optionB').value,
            document.getElementById('optionC').value,
            document.getElementById('optionD').value,
            document.getElementById('optionE').value
        ];
        question.correct = document.getElementById('correctAnswer').value;
    } else {
        question.correctAnswer = document.getElementById('openCorrectAnswer').value;
    }

    if (editingQuestionId) {
        const index = mockQuestions.findIndex(q => q.id === editingQuestionId);
        if (index > -1) {
            mockQuestions[index] = question;
        }
        editingQuestionId = null;
    } else {
        mockQuestions.push(question);
    }
    
    const customQuestions = mockQuestions.filter(q => q.id > 1000);
    localStorage.setItem('customQuestions', JSON.stringify(customQuestions));
    
    alert('✅ Sual uğurla saxlanıldı!');
    document.getElementById('questionForm').reset();
    const preview = document.getElementById('questionImagePreview');
    if (preview) preview.classList.add('hidden');
    loadQuestionsTable();
}

function saveTopic(event) {
    event.preventDefault();
    
    const subject = document.getElementById('topicSubject').value;
    const topicName = document.getElementById('topicName').value.trim();
    
    if (editingTopicData) {
        const oldSubject = editingTopicData.subject;
        const oldTopic = editingTopicData.topic;
        
        const index = subjectTopics[oldSubject].indexOf(oldTopic);
        if (index > -1) {
            subjectTopics[oldSubject].splice(index, 1);
        }
        
        if (oldSubject !== subject) {
            mockQuestions.forEach(q => {
                if (q.subject === oldSubject && q.topic === oldTopic) {
                    q.subject = subject;
                    q.topic = topicName;
                }
            });
        } else {
            mockQuestions.forEach(q => {
                if (q.subject === oldSubject && q.topic === oldTopic) {
                    q.topic = topicName;
                }
            });
        }
        
        editingTopicData = null;
    }
    
    if (!subjectTopics[subject].includes(topicName)) {
        subjectTopics[subject].push(topicName);
        saveTopicsToStorage();
        alert('✅ Mövzu uğurla əlavə edildi!');
        document.getElementById('topicForm').reset();
        updateTopicDropdown();
        loadTopicsTable();
    } else {
        alert('⚠️ Bu mövzu artıq mövcuddur!');
    }
}

function loadQuestionsTable() {
    const tbody = document.getElementById('questionsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    mockQuestions.forEach(q => {
        const row = document.createElement('tr');
        const subjectNames = {
            'mentiq': 'Məntiq',
            'informatika': 'İnformatika',
            'ingilis': 'İngilis dili'
        };
        
        row.innerHTML = `
            <td>${subjectNames[q.subject]}</td>
            <td>${q.topic}</td>
            <td>${q.question.substring(0, 50)}...</td>
            <td>${q.type === 'multiple' ? 'Variantlı' : 'Açıq'}</td>
            <td>${q.image ? '🖼️ Var' : '❌ Yox'}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-warning" onclick="editQuestion(${q.id})" style="padding: 0.5rem 1rem; margin: 0; font-size: 0.85rem;">Redaktə</button>
                    <button class="btn btn-danger" onclick="deleteQuestion(${q.id})" style="padding: 0.5rem 1rem; margin: 0; font-size: 0.85rem;">Sil</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function editQuestion(id) {
    const question = mockQuestions.find(q => q.id === id);
    if (!question) return;
    
    editingQuestionId = id;
    
    document.getElementById('adminSubject').value = question.subject;
    updateTopicDropdown();
    document.getElementById('adminTopic').value = question.topic;
    document.getElementById('adminQuestion').value = question.question;
    document.getElementById('adminType').value = question.type;
    toggleOptions();
    
    if (question.type === 'multiple') {
        document.getElementById('optionA').value = question.options[0] || '';
        document.getElementById('optionB').value = question.options[1] || '';
        document.getElementById('optionC').value = question.options[2] || '';
        document.getElementById('optionD').value = question.options[3] || '';
        document.getElementById('optionE').value = question.options[4] || '';
        document.getElementById('correctAnswer').value = question.correct;
    } else {
        document.getElementById('openCorrectAnswer').value = question.correctAnswer;
    }
    
    if (question.image) {
        document.getElementById('questionImagePreview').src = question.image;
        document.getElementById('questionImagePreview').classList.remove('hidden');
    }
    
    showAdminTab('addQuestion');
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.admin-tab')[0].classList.add('active');
    
    alert('📝 Sual redaktə rejiminə yükləndi. Dəyişiklikləri edin və "Sual Saxla" düyməsini basın.');
}

function deleteQuestion(id) {
    if (confirm('Sualı silmək istədiyinizdən əminsiniz?')) {
        const index = mockQuestions.findIndex(q => q.id === id);
        if (index > -1) {
            mockQuestions.splice(index, 1);
            
            const customQuestions = mockQuestions.filter(q => q.id > 1000);
            localStorage.setItem('customQuestions', JSON.stringify(customQuestions));
            
            loadQuestionsTable();
            alert('✅ Sual silindi!');
        }
    }
}

function loadTopicsTable() {
    const tbody = document.getElementById('topicsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    const subjectNames = {
        'mentiq': 'Məntiq',
        'informatika': 'İnformatika',
        'ingilis': 'İngilis dili'
    };
    
    Object.keys(subjectTopics).forEach(subject => {
        subjectTopics[subject].forEach(topic => {
            if (topic !== 'Bütün suallar') {
                const questionCount = mockQuestions.filter(q => 
                    q.subject === subject && q.topic === topic
                ).length;
                
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${subjectNames[subject]}</td>
                    <td>${topic}</td>
                    <td>${questionCount}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-warning" onclick="editTopic('${subject}', '${topic}')" style="padding: 0.5rem 1rem; margin: 0; font-size: 0.85rem;">Redaktə</button>
                            <button class="btn btn-danger" onclick="deleteTopic('${subject}', '${topic}')" style="padding: 0.5rem 1rem; margin: 0; font-size: 0.85rem;">Sil</button>
                        </div>
                    </td>
                `;
                tbody.appendChild(row);
            }
        });
    });
}

function editTopic(subject, topic) {
    editingTopicData = { subject, topic };
    
    document.getElementById('topicSubject').value = subject;
    document.getElementById('topicName').value = topic;
    
    showAdminTab('addTopic');
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.admin-tab')[2].classList.add('active');
    
    alert('📝 Mövzu redaktə rejiminə yükləndi. Dəyişiklikləri edin və "Mövzu Əlavə Et" düyməsini basın.');
}

function deleteTopic(subject, topic) {
    const questionCount = mockQuestions.filter(q => 
        q.subject === subject && q.topic === topic
    ).length;
    
    if (questionCount > 0) {
        if (!confirm(`Bu mövzuda ${questionCount} sual var. Mövzunu silsəniz, suallar da silinəcək. Davam etmək istəyirsiniz?`)) {
            return;
        }
        
        for (let i = mockQuestions.length - 1; i >= 0; i--) {
            if (mockQuestions[i].subject === subject && mockQuestions[i].topic === topic) {
                mockQuestions.splice(i, 1);
            }
        }
    } else {
        if (!confirm('Mövzunu silmək istədiyinizdən əminsiniz?')) {
            return;
        }
    }
    
    const index = subjectTopics[subject].indexOf(topic);
    if (index > -1) {
        subjectTopics[subject].splice(index, 1);
        saveTopicsToStorage();
        
        const customQuestions = mockQuestions.filter(q => q.id > 1000);
        localStorage.setItem('customQuestions', JSON.stringify(customQuestions));
        
        loadTopicsTable();
        loadQuestionsTable();
        updateTopicDropdown();
        alert('✅ Mövzu silindi!');
    }
}

function initQuestionsPage() {
    // Check if we're on the questions page
    const questionText = document.getElementById('questionText');
    const answerArea = document.getElementById('answerArea');
    if (!questionText || !answerArea) return;
    
    const subject = localStorage.getItem('currentSubject');
    const topic = localStorage.getItem('currentTopic');
    
    if (subject && topic) {
        currentSubject = subject;
        currentTopic = topic;
        
        const topicTitle = document.getElementById('questionTopicTitle');
        if (topicTitle) topicTitle.textContent = `${getSubjectName(subject)} - ${topic}`;
        
        updateSubjectDropdown();
        loadTopicsForSubject(subject);
        loadQuestion();
    } else {
        // Set default values if none are saved
        currentSubject = 'mentiq';
        currentTopic = 'Bütün suallar';
        localStorage.setItem('currentSubject', currentSubject);
        localStorage.setItem('currentTopic', currentTopic);
        
        const topicTitle = document.getElementById('questionTopicTitle');
        if (topicTitle) topicTitle.textContent = `${getSubjectName(currentSubject)} - ${currentTopic}`;
        
        updateSubjectDropdown();
        loadTopicsForSubject(currentSubject);
        loadQuestion();
    }
}

function changeSubjectDropdown(subject) {
    currentSubject = subject;
    currentTopic = 'Bütün suallar';
    currentQuestionIndex = 0;
    
    localStorage.setItem('currentSubject', subject);
    localStorage.setItem('currentTopic', currentTopic);
    
    const topicTitle = document.getElementById('questionTopicTitle');
    if (topicTitle) topicTitle.textContent = `${getSubjectName(subject)} - ${currentTopic}`;
    
    loadTopicsForSubject(subject);
    loadQuestion();
}

function changeTopicDropdown(topic) {
    currentTopic = topic;
    currentQuestionIndex = 0;
    
    localStorage.setItem('currentTopic', topic);
    
    const topicTitle = document.getElementById('questionTopicTitle');
    if (topicTitle) topicTitle.textContent = `${getSubjectName(currentSubject)} - ${topic}`;
    
    loadQuestion();
}

function updateSubjectDropdown() {
    const subjectDropdown = document.getElementById('subjectDropdown');
    if (subjectDropdown) {
        subjectDropdown.value = currentSubject;
    }
}

function loadTopicsForSubject(subject) {
    const topicDropdown = document.getElementById('topicDropdown');
    if (!topicDropdown) return;
    
    const topics = subjectTopics[subject] || ['Bütün suallar'];
    
    topicDropdown.innerHTML = '';
    topics.forEach(topic => {
        const option = document.createElement('option');
        option.value = topic;
        option.textContent = topic;
        
        if (topic === currentTopic) {
            option.selected = true;
        }
        
        topicDropdown.appendChild(option);
    });
}

function getSubjectName(subject) {
    const names = {
        'mentiq': 'Məntiq',
        'informatika': 'İnformatika',
        'ingilis': 'İngilis dili'
    };
    return names[subject] || subject;
}

function explainWithAI() {
    const questions = getFilteredQuestions();
    if (questions.length === 0) return;
    
    const question = questions[currentQuestionIndex];
    
    let explanation = `📚 AI İzahı:\n\n`;
    explanation += `Sual: ${question.question}\n\n`;
    
    if (question.type === 'multiple') {
        explanation += `Düzgün cavab: ${question.correct}) ${question.options[question.correct.charCodeAt(0) - 65]}\n\n`;
        explanation += `İzah: Bu sual üçün ən düzgün cavab ${question.correct} variantıdır. `;
        explanation += `Digər variantlar ya düzgün deyil, ya da sualın şərtlərinə uyğun gəlmir.`;
    } else {
        explanation += `Düzgün cavab: ${question.correctAnswer}\n\n`;
        explanation += `İzah: Bu açıq tipli sual üçün cavab yuxarıda göstərilən şəkildə olmalıdır.`;
    }
    
    alert(explanation);
}

// Exam Card Management
function saveExamCard(event) {
    event.preventDefault();
    
    const examCard = {
        id: editingExamCardId || Date.now(),
        title: document.getElementById('examCardTitle').value,
        description: document.getElementById('examCardDescription').value
    };
    
    if (editingExamCardId) {
        const index = examCards.findIndex(e => e.id === editingExamCardId);
        if (index > -1) {
            examCards[index] = examCard;
        }
        editingExamCardId = null;
    } else {
        examCards.push(examCard);
    }
    
    saveExamCardsToStorage();
    alert('✅ İmtahan kartı uğurla saxlanıldı!');
    document.getElementById('examCardForm').reset();
    loadExamCardsTable();
}

function loadExamCardsTable() {
    const tbody = document.getElementById('examCardsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    examCards.forEach(card => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${card.title}</td>
            <td>${card.description}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-warning" onclick="editExamCard(${card.id})" style="padding: 0.5rem 1rem; margin: 0; font-size: 0.85rem;">Redaktə</button>
                    <button class="btn btn-danger" onclick="deleteExamCard(${card.id})" style="padding: 0.5rem 1rem; margin: 0; font-size: 0.85rem;">Sil</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function editExamCard(id) {
    const card = examCards.find(e => e.id === id);
    if (!card) return;
    
    editingExamCardId = id;
    document.getElementById('examCardTitle').value = card.title;
    document.getElementById('examCardDescription').value = card.description;
    
    showAdminTab('addExamCard');
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.admin-tab')[4].classList.add('active');
    
    alert('📝 İmtahan kartı redaktə rejiminə yükləndi.');
}

function deleteExamCard(id) {
    if (confirm('İmtahan kartını silmək istədiyinizdən əminsiniz?')) {
        const index = examCards.findIndex(e => e.id === id);
        if (index > -1) {
            examCards.splice(index, 1);
            saveExamCardsToStorage();
            loadExamCardsTable();
            alert('✅ İmtahan kartı silindi!');
        }
    }
}

// Exam Mode Functions
function initExamMode() {
    const examId = localStorage.getItem('currentExamId');
    if (!examId) {
        window.location.href = 'home.html';
        return;
    }
    
    const exam = examCards.find(e => e.id === parseInt(examId));
    if (!exam) {
        window.location.href = 'home.html';
        return;
    }
    
    currentExam = exam;
    
    const examTitle = document.getElementById('examTitle');
    if (examTitle) examTitle.textContent = exam.title;
}

function startExam(withTime) {
    const examId = localStorage.getItem('currentExamId');
    if (!examId) return;
    
    localStorage.setItem('examWithTime', withTime ? 'true' : 'false');
    localStorage.setItem('examStartTime', Date.now().toString());
    localStorage.setItem('examAnswers', JSON.stringify({}));
    
    window.location.href = 'exam.html';
}

let currentExamCategory = 'mentiq';

function initExamPage() {
    // Only initialize if we're on the exam page
    const examHeader = document.getElementById('examHeaderTimed');
    const timedLayout = document.getElementById('examTimedLayout');
    if (!examHeader && !timedLayout) {
        return; // Not on exam page
    }
    
    const examId = localStorage.getItem('currentExamId');
    if (!examId) {
        window.location.href = 'home.html';
        return;
    }
    
    const exam = examCards.find(e => e.id === parseInt(examId));
    if (!exam) {
        window.location.href = 'home.html';
        return;
    }
    
    const withTime = localStorage.getItem('examWithTime') === 'true';
    const startTime = parseInt(localStorage.getItem('examStartTime'));
    
    // Show/hide appropriate layout
    if (withTime) {
        // Timed exam - show header and timed layout
        const header = document.getElementById('examHeaderTimed');
        const timedLayout = document.getElementById('examTimedLayout');
        const timelessLayout = document.getElementById('examTimelessLayout');
        
        if (header) header.style.display = 'flex';
        if (timedLayout) timedLayout.style.display = 'flex';
        if (timelessLayout) timelessLayout.style.display = 'none';
        
        const examTitle = document.getElementById('examPageTitle');
        if (examTitle) examTitle.textContent = exam.title;
        
        startExamTimer(startTime);
    } else {
        // Timeless exam - show timeless layout only
        const header = document.getElementById('examHeaderTimed');
        const timedLayout = document.getElementById('examTimedLayout');
        const timelessLayout = document.getElementById('examTimelessLayout');
        
        if (header) header.style.display = 'none';
        if (timedLayout) timedLayout.style.display = 'none';
        if (timelessLayout) timelessLayout.style.display = 'flex';
    }
    
    // Load questions for all three subjects
    const mentiqQuestions = mockQuestions.filter(q => q.subject === 'mentiq').slice(0, 10);
    const informatikaQuestions = mockQuestions.filter(q => q.subject === 'informatika').slice(0, 10);
    const ingilisQuestions = mockQuestions.filter(q => q.subject === 'ingilis').slice(0, 10);
    
    const allExamQuestions = [...mentiqQuestions, ...informatikaQuestions, ...ingilisQuestions];
    localStorage.setItem('allExamQuestions', JSON.stringify(allExamQuestions));
    
    if (withTime) {
        // For timed exam, use all questions
        localStorage.setItem('currentExamQuestions', JSON.stringify(allExamQuestions));
        loadExamQuestion(0);
    } else {
        // For timeless exam, start with mentiq category
        currentExamCategory = 'mentiq';
        filterExamByCategory('mentiq');
    }
}

function filterExamByCategory(category) {
    const withTime = localStorage.getItem('examWithTime') === 'true';
    if (withTime) return; // Don't filter in timed mode
    
    currentExamCategory = category;
    
    const allQuestionsStr = localStorage.getItem('allExamQuestions');
    if (!allQuestionsStr) return;
    
    const allQuestions = JSON.parse(allQuestionsStr);
    const filteredQuestions = allQuestions.filter(q => q.subject === category);
    
    localStorage.setItem('currentExamQuestions', JSON.stringify(filteredQuestions));
    
    // Update active category
    document.querySelectorAll('.exam-category').forEach(cat => {
        cat.classList.remove('active');
        if (cat.getAttribute('data-subject') === category) {
            cat.classList.add('active');
        }
    });
    
    // Update subject title for timeless mode
    const subjectNames = {
        'mentiq': '🧠 Məntiq',
        'informatika': '💻 İnformatika',
        'ingilis': '📘 İngilis dili'
    };
    const subjectTitle = document.getElementById('examSubjectTitle');
    if (subjectTitle) subjectTitle.textContent = subjectNames[category];
    
    loadExamQuestion(0);
}

function startExamTimer(startTime) {
    const duration = 3 * 60 * 60 * 1000; // 3 hours in milliseconds
    
    examTimerInterval = setInterval(() => {
        const now = Date.now();
        const elapsed = now - startTime;
        const remaining = duration - elapsed;
        
        if (remaining <= 0) {
            clearInterval(examTimerInterval);
            finishExam();
            return;
        }
        
        const hours = Math.floor(remaining / (60 * 60 * 1000));
        const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
        const seconds = Math.floor((remaining % (60 * 1000)) / 1000);
        
        const timerDisplay = document.getElementById('examTimer');
        if (timerDisplay) {
            timerDisplay.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }, 1000);
}

function loadExamQuestion(index) {
    const questionsStr = localStorage.getItem('currentExamQuestions');
    if (!questionsStr) return;
    
    const questions = JSON.parse(questionsStr);
    if (index >= questions.length) {
        finishExam();
        return;
    }
    
    const question = questions[index];
    currentQuestionIndex = index;
    
    const withTime = localStorage.getItem('examWithTime') === 'true';
    const subjectNames = {
        'mentiq': '🧠 Məntiq',
        'informatika': '💻 İnformatika',
        'ingilis': '📘 İngilis dili'
    };
    
    // Update question numbers and content based on layout
    if (withTime) {
        // Timed layout
        const questionNumber = document.getElementById('examQuestionNumber');
        const totalQuestions = document.getElementById('examTotalQuestions');
        if (questionNumber) questionNumber.textContent = index + 1;
        if (totalQuestions) totalQuestions.textContent = questions.length;
        
        const subjectLabel = document.getElementById('examSubjectLabel');
        if (subjectLabel) subjectLabel.textContent = subjectNames[question.subject];
        
        // Highlight current question's subject
        document.querySelectorAll('.exam-category').forEach(cat => {
            cat.classList.remove('active');
            if (cat.getAttribute('data-subject') === question.subject) {
                cat.classList.add('active');
            }
        });
        
        const questionImage = document.getElementById('examQuestionImage');
        if (questionImage) {
            if (question.image) {
                questionImage.src = question.image;
                questionImage.classList.remove('hidden');
            } else {
                questionImage.classList.add('hidden');
            }
        }
        
        const questionText = document.getElementById('examQuestionText');
        if (questionText) questionText.textContent = question.question;
        
        const answerArea = document.getElementById('examAnswerArea');
        if (!answerArea) return;
        answerArea.innerHTML = '';
        
        renderExamAnswerArea(question, answerArea, 'exam');
    } else {
        // Timeless layout (like questions page)
        const currentQ = document.getElementById('examCurrentQ');
        const totalQ = document.getElementById('examTotalQ');
        if (currentQ) currentQ.textContent = index + 1;
        if (totalQ) totalQ.textContent = questions.length;
        
        // Keep selected category highlighted
        document.querySelectorAll('.exam-category').forEach(cat => {
            cat.classList.remove('active');
            if (cat.getAttribute('data-subject') === currentExamCategory) {
                cat.classList.add('active');
            }
        });
        
        const questionImage = document.getElementById('examQuestionImageTimeless');
        if (questionImage) {
            if (question.image) {
                questionImage.src = question.image;
                questionImage.classList.remove('hidden');
            } else {
                questionImage.classList.add('hidden');
            }
        }
        
        const questionText = document.getElementById('examQuestionTextTimeless');
        if (questionText) questionText.textContent = question.question;
        
        const answerArea = document.getElementById('examAnswerAreaTimeless');
        if (!answerArea) return;
        answerArea.innerHTML = '';
        
        renderExamAnswerArea(question, answerArea, 'examTimeless');
    }
}

function renderExamAnswerArea(question, answerArea, prefix) {
    if (question.type === 'multiple') {
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'options-grid';
        
        question.options.forEach((option, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.innerHTML = `
                <input type="radio" name="${prefix}Answer" id="${prefix}Option${letter}" value="${letter}" style="display: none;">
                <div class="option-letter">${letter}</div>
                <label for="${prefix}Option${letter}" style="cursor: pointer; flex: 1;">${option}</label>
            `;
            optionDiv.onclick = () => {
                document.getElementById(`${prefix}Option${letter}`).checked = true;
                document.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
                optionDiv.classList.add('selected');
            };
            optionsDiv.appendChild(optionDiv);
        });
        
        answerArea.appendChild(optionsDiv);
    } else {
        const textarea = document.createElement('textarea');
        textarea.className = 'open-answer';
        textarea.id = `${prefix}OpenAnswer`;
        textarea.placeholder = 'Cavabınızı bura yazın...';
        answerArea.appendChild(textarea);
    }
    
    // Load saved answer
    const savedAnswersStr = localStorage.getItem('examAnswers');
    if (savedAnswersStr) {
        const savedAnswers = JSON.parse(savedAnswersStr);
        const savedAnswer = savedAnswers[question.id];
        if (savedAnswer) {
            if (question.type === 'multiple') {
                const radio = document.getElementById(`${prefix}Option${savedAnswer}`);
                if (radio) {
                    radio.checked = true;
                    radio.closest('.option').classList.add('selected');
                }
            } else {
                const textarea = document.getElementById(`${prefix}OpenAnswer`);
                if (textarea) textarea.value = savedAnswer;
            }
        }
    }
}

function saveExamAnswer() {
    const questionsStr = localStorage.getItem('currentExamQuestions');
    if (!questionsStr) return;
    
    const questions = JSON.parse(questionsStr);
    const question = questions[currentQuestionIndex];
    
    const withTime = localStorage.getItem('examWithTime') === 'true';
    const prefix = withTime ? 'exam' : 'examTimeless';
    
    let answer = null;
    if (question.type === 'multiple') {
        const selected = document.querySelector(`input[name="${prefix}Answer"]:checked`);
        if (selected) answer = selected.value;
    } else {
        const textarea = document.getElementById(`${prefix}OpenAnswer`);
        if (textarea) answer = textarea.value.trim();
    }
    
    if (answer) {
        const savedAnswersStr = localStorage.getItem('examAnswers');
        const savedAnswers = savedAnswersStr ? JSON.parse(savedAnswersStr) : {};
        savedAnswers[question.id] = answer;
        localStorage.setItem('examAnswers', JSON.stringify(savedAnswers));
    }
}

function nextExamQuestion() {
    saveExamAnswer();
    loadExamQuestion(currentQuestionIndex + 1);
}

function previousExamQuestion() {
    saveExamAnswer();
    if (currentQuestionIndex > 0) {
        loadExamQuestion(currentQuestionIndex - 1);
    }
}

function finishExam() {
    if (examTimerInterval) {
        clearInterval(examTimerInterval);
    }
    
    saveExamAnswer();
    
    const questionsStr = localStorage.getItem('currentExamQuestions');
    const savedAnswersStr = localStorage.getItem('examAnswers');
    
    if (!questionsStr || !savedAnswersStr) return;
    
    const questions = JSON.parse(questionsStr);
    const savedAnswers = JSON.parse(savedAnswersStr);
    
    let correct = 0;
    let total = questions.length;
    
    questions.forEach(q => {
        const userAnswer = savedAnswers[q.id];
        if (!userAnswer) return;
        
        if (q.type === 'multiple') {
            if (userAnswer === q.correct) correct++;
        } else {
            if (userAnswer.toLowerCase().includes(q.correctAnswer.toLowerCase())) correct++;
        }
    });
    
    localStorage.setItem('examResult', JSON.stringify({
        correct: correct,
        total: total,
        percentage: ((correct / total) * 100).toFixed(1)
    }));
    
    window.location.href = 'exam-result.html';
}

function explainExamQuestionWithAI() {
    const questionsStr = localStorage.getItem('currentExamQuestions');
    if (!questionsStr) return;
    
    const questions = JSON.parse(questionsStr);
    const question = questions[currentQuestionIndex];
    
    let explanation = `📚 AI İzahı:\n\n`;
    explanation += `Sual: ${question.question}\n\n`;
    
    if (question.type === 'multiple') {
        explanation += `Düzgün cavab: ${question.correct}) ${question.options[question.correct.charCodeAt(0) - 65]}\n\n`;
        explanation += `İzah: Bu sual üçün ən düzgün cavab ${question.correct} variantıdır. `;
        explanation += `Digər variantlar ya düzgün deyil, ya da sualın şərtlərinə uyğun gəlmir.`;
    } else {
        explanation += `Düzgün cavab: ${question.correctAnswer}\n\n`;
        explanation += `İzah: Bu açıq tipli sual üçün cavab yuxarıda göstərilən şəkildə olmalıdır.`;
    }
    
    alert(explanation);
}

// AI Chatbot Functions
function toggleChatbot() {
    const modal = document.getElementById('chatbotModal');
    if (modal) {
        modal.classList.toggle('active');
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const messagesContainer = document.getElementById('chatMessages');
    
    if (!input || !messagesContainer) return;
    
    const message = input.value.trim();
    if (!message) return;
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'user-message';
    userMsg.textContent = message;
    messagesContainer.appendChild(userMsg);
    
    // Clear input
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'bot-message';
        
        // Simple AI responses based on keywords
        let response = generateAIResponse(message.toLowerCase());
        
        botMsg.textContent = response;
        messagesContainer.appendChild(botMsg);
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAIResponse(message) {
    // Simple keyword-based responses
    if (message.includes('məntiq') || message.includes('mentiq')) {
        return 'Məntiq fənni üzrə suallar riyazi məntiq və məntiq tapşırıqları mövzularını əhatə edir. Ardıcıllıqlar, müqayisələr və məntiqi əməliyyatlar üzrə çalışmaq faydalıdır.';
    } else if (message.includes('informatika')) {
        return 'İnformatika fənni əsaslar və alqoritmlər mövzularını əhatə edir. Kompüter əsasları, proqramlaşdırma və şəbəkə texnologiyaları haqqında suallar olacaq.';
    } else if (message.includes('ingilis') || message.includes('english')) {
        return 'İngilis dili fənni qrammatika və lüğət mövzularını əhatə edir. Zaman formalarını, sözləri və cümlə quruluşunu yaxşı öyrənin.';
    } else if (message.includes('imtahan')) {
        return 'İmtahan 3 saatlıq və ya vaxt limiti olmadan ola bilər. 3 fənn üzrə (Məntiq, İnformatika, İngilis dili) 30 sual olacaq.';
    } else if (message.includes('nece') || message.includes('necə')) {
        return 'Hazırlıq üçün hər fənn üzrə mövzuları ardıcıl şəkildə öyrənin. Sualları cavablandırın və AI İzah funksiyasından istifadə edərək düzgün cavabları anlayın.';
    } else if (message.includes('salam') || message.includes('hello')) {
        return 'Salam! Sizə necə kömək edə bilərəm? Fənnlər, imtahan və ya hazırlıq haqqında suallarınız varsa, çəkinmədən soruşun!';
    } else if (message.includes('kömək') || message.includes('help')) {
        return 'Mən sizə magistr hazırlığında kömək edə bilərəm. Məntiq, İnformatika və İngilis dili fənnləri haqqında məlumat verə bilərəm.';
    } else {
        return 'Sualınızı daha aydın şəkildə yazın. Məntiq, İnformatika, İngilis dili və ya imtahan haqqında soruşa bilərsiniz.';
    }
}

function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

// Contact Modal Functions
function openContactModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeContactModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.classList.remove('active');
    }
    // Reset form
    const form = modal.querySelector('.contact-form');
    if (form) {
        form.reset();
    }
}

function submitFeedback(event) {
    event.preventDefault();
    
    // Get current user from localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser || !currentUser.email) {
        alert('Mesaj göndərmək üçün giriş etməlisiniz!');
        closeContactModal();
        window.location.href = 'index.html';
        return;
    }
    
    const message = document.getElementById('contactMessage').value;
    
    // Get existing feedback from localStorage
    let feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    
    // Add new feedback with user info
    feedbacks.push({
        name: currentUser.name,
        email: currentUser.email,
        message: message,
        date: new Date().toISOString()
    });
    
    // Save to localStorage
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    
    // Show success message
    alert('Təşəkkür edirik! Mesajınız uğurla göndərildi.');
    
    // Close modal
    closeContactModal();
}

// Warning Modal Functions
function closeWarningModal() {
    const modal = document.getElementById('warningModal');
    if (modal) {
        modal.classList.remove('active');
    }
    // Store in session storage so it doesn't show again during this session
    sessionStorage.setItem('warningShown', 'true');
}

// Check if warning should be shown on questions page
function checkWarningModal() {
    const modal = document.getElementById('warningModal');
    const warningShown = sessionStorage.getItem('warningShown');
    
    if (modal && !warningShown) {
        modal.classList.add('active');
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const contactModal = document.getElementById('contactModal');
    if (contactModal && event.target === contactModal) {
        closeContactModal();
    }
    
    const warningModal = document.getElementById('warningModal');
    if (warningModal && event.target === warningModal) {
        closeWarningModal();
    }
});

// Initialize on page load
window.onload = init;
