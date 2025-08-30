// Расширенные данные для приложения
const appData = {
    loadingPhrases: [
        "Открываем портал в измерение любви...",
        "Сканируем астральные записи вашей души...",
        "Настраиваем космические антенны сердца...",
        "Расшифровываем коды ДНК судьбы...",
        "Собираем энергию тысячи влюбленных звезд...",
        "Читаем дневники ангелов-хранителей...",
        "Активируем древний алгоритм любви...",
        "Плетем золотые нити романтической судьбы...",
        "Заглядываем в хрустальные сферы времени...",
        "Вызываем духов великих влюбленных...",
        "Расплетаем клубок кармических связей...",
        "Изучаем отпечатки души в эфире...",
        "Собираем осколки разбитых сердец для исцеления...",
        "Читаем послания, написанные звездной пылью...",
        "Настраиваем частоты вибраций любви...",
        "Ищем резонанс ваших сердечных ритмов...",
        "Активируем древние руны страсти и нежности...",
        "Беседуем с хранителями романтических тайн...",
        "Собираем лепестки роз из параллельных миров...",
        "Изучаем архивы космических встреч...",
        "Читаем карты эмоциональных территорий...",
        "Активируем магнит притяжения родных душ...",
        "Ищем ключи от замков ваших сердец...",
        "Собираем капли росы с утренних радуг...",
        "Плаваем в океане бесконечных возможностей...",
        "Читаем письма от будущих версий себя...",
        "Настраиваем радар распознавания судьбы...",
        "Собираем созвездие вашей идеальной пары...",
        "Изучаем танец планет любви на небосводе...",
        "Ищем вашу половинку в лабиринтах времени...",
        "Активируем порталы романтических измерений...",
        "Беседуем с мудрыми совами о тайнах сердца...",
        "Расшифровываем язык бабочек и колибри...",
        "Собираем эссенцию счастья из тысячи миров...",
        "Изучаем симфонию космической гармонии...",
        "Ищем идеальный пазл вашей души...",
        "Активируем врата в сады любви...",
        "Читаем рецепты вечного счастья...",
        "Собираем радужную пыль надежды и мечты...",
        "Изучаем голограммы идеальных партнеров...",
        "Ищем отражения в зеркалах судьбы...",
        "Активируем амулеты вечной любви...",
        "Читаем дневники путешественников по сердцам...",
        "Собираем нектар из цветов страсти...",
        "Изучаем карты территорий души...",
        "Ищем созвучие ваших духовных мелодий...",
        "Активируем кристаллы эмоциональной связи...",
        "Беседуем с хранителями любовных историй...",
        "Расшифровываем коды совместимости характеров...",
        "Собираем звездную пыль желаний и грез...",
        "Изучаем архитектуру идеальных отношений...",
        "Ищем магические ключи к вашему счастью...",
        "Активируем маяки романтического притяжения...",
        "Читаем древние свитки о силе любви...",
        "Собираем мозаику из осколков судьбы...",
        "Изучаем химию эмоциональных связей...",
        "Ищем координаты вашей судьбоносной встречи...",
        "Активируем компас направления к счастью...",
        "Беседуем с духами великих романов...",
        "Расшифровываем код генетической совместимости...",
        "Собираем энергию полнолуний и новолуний...",
        "Изучаем паттерны успешных союзов...",
        "Ищем точки пересечения ваших жизненных путей...",
        "Активируем телепатическую связь с будущим...",
        "Читаем записи в книге судеб...",
        "Собираем эликсир взаимопонимания...",
        "Изучаем астрологические коды совместимости...",
        "Ищем вашу пару среди миллиардов душ...",
        "Активируем детектор родственных сердец...",
        "Беседуем с ангелами любви и гармонии...",
        "Расшифровываем послания из снов и видений...",
        "Собираем кристаллы чистых намерений...",
        "Изучаем географию эмоциональных ландшафтов...",
        "Ищем резонансные частоты ваших аур...",
        "Активируем портал встреч через пространство...",
        "Читаем мантры привлечения истинной любви...",
        "Собираем лунные лучи для магического ритуала...",
        "Изучаем хореографию танца двух сердец...",
        "Ищем идеальную гармонию ваших энергий...",
        "Активируем древние алтари любви...",
        "Беседуем с хранителями семейных традиций...",
        "Финальная настройка космических координат...",
        "Материализуем ваше идеальное будущее..."
    ],
    
    maleNames: [
        "Александр", "Дмитрий", "Максим", "Артем", "Никита", "Илья", "Андрей", "Владислав", "Роман", "Егор",
        "Иван", "Алексей", "Сергей", "Михаил", "Даниил", "Кирилл", "Антон", "Павел", "Матвей", "Тимофей",
        "Руслан", "Глеб", "Константин", "Денис", "Богдан", "Ярослав", "Арсений", "Святослав", "Марк", "Лука",
        "Федор", "Игорь", "Станислав", "Леонид", "Виктор", "Олег", "Вадим", "Семен", "Филипп", "Эдуард"
    ],
    
    femaleNames: [
        "Анастасия", "Мария", "Дарья", "Анна", "Екатерина", "Алиса", "Полина", "Ксения", "Елизавета", "София",
        "Александра", "Арина", "Вероника", "Диана", "Валерия", "Кристина", "Милана", "Виктория", "Ульяна", "Ева",
        "Карина", "Маргарита", "Олеся", "Юлия", "Камилла", "Алина", "Таисия", "Златослава", "Стефания", "Амелия",
        "Варвара", "Василиса", "Вера", "Галина", "Дарина", "Есения", "Жанна", "Злата", "Инна", "Капитолина"
    ],
    
    meetingPlaces: [
        "в уютном кафе в центре города", "в книжном магазине на литературной презентации", "на концерте инди-группы",
        "в фитнес-клубе на утренней тренировке", "в парке во время пробежки", "на выставке современного искусства",
        "в библиотеке в читальном зале", "на кулинарных мастер-классах", "в собачьем парке", "на танцевальных курсах",
        "в музее на тематической экскурсии", "на фестивале уличной еды", "в коворкинге за совместной работой",
        "на курсах изучения языков", "в театре на камерном спектакле", "на благотворительном мероприятии",
        "в аэропорту в зале ожидания", "на йога-семинаре", "в фотостудии на съемке", "на курсах рисования",
        "в винтажном магазине", "на фермерском рынке по выходным", "в планетарии на лекции", "на научной конференции",
        "в ботаническом саду весной", "на катке зимним вечером", "в дельфинарии", "на дегустации в винотеке",
        "в туристическом походе", "на пляже во время отпуска", "в старом городе на экскурсии", "на ярмарке handmade",
        "в автошколе на курсах", "в медицинском центре", "на деловой конференции", "в спа-салоне", "в ресторане на корпоративе",
        "на свадьбе общих друзей", "в университете на лекции", "в торговом центре", "на автозаправке в дороге"
    ],
    
    appearances: [
        "карие глаза, темные волосы, среднего роста, спортивное телосложение",
        "зеленые глаза, русые волосы, высокий рост, стройное сложение",
        "голубые глаза, светлые волосы, невысокий рост, хрупкое телосложение",
        "серые глаза, каштановые волосы, средний рост, атлетическое сложение",
        "карие глаза, рыжеватые волосы, высокий рост, плотное телосложение",
        "зеленые глаза, черные волосы, средний рост, изящное сложение",
        "голубые глаза, темно-русые волосы, выше среднего рост, подтянутое тело",
        "карие глаза, светло-каштановые волосы, невысокий рост, худощавое сложение",
        "серо-голубые глаза, пепельные волосы, высокий рост, стройная фигура",
        "темно-карие глаза, черные кудрявые волосы, средний рост, спортивное тело"
    ],
    
    hobbies: [
        "увлекается фотографией и путешествиями", "читает классическую литературу и пишет стихи",
        "занимается скалолазанием и экстремальными видами спорта", "изучает психологию и медитирует",
        "готовит изысканные блюда и коллекционирует рецепты", "играет на гитаре и сочиняет музыку",
        "рисует акварелью и посещает художественные галереи", "изучает иностранные языки и культуры",
        "занимается йогой и ведет здоровый образ жизни", "коллекционирует винтажные вещи и антиквариат",
        "увлекается астрономией и наблюдает за звездами", "танцует сальсу и посещает танцевальные фестивали",
        "изучает историю и археологию", "занимается волонтерством и помогает животным",
        "программирует и создает мобильные приложения", "выращивает экзотические растения дома",
        "занимается дайвингом и изучает морскую фауну", "коллекционирует виниловые пластинки",
        "практикует каллиграфию и создает открытки вручную", "увлекается астрологией и изучает карты Таро"
    ],
    
    personalities: [
        "добрый и отзывчивый, с прекрасным чувством юмора", "творческий и вдохновляющий, любит приключения",
        "надежный и стабильный, ценит семейные традиции", "веселый и общительный, душа компании",
        "умный и начитанный, глубоко мыслящий", "спонтанный и энергичный, не любит рутину",
        "заботливый и внимательный, умеет слушать", "амбициозный и целеустремленный, лидер по натуре",
        "мечтательный и романтичный, верит в настоящую любовь", "практичный и организованный, любит порядок",
        "чувствительный и эмпатичный, понимает без слов", "независимый и свободолюбивый, ценит личное пространство",
        "оптимистичный и жизнерадостный, заряжает позитивом", "мудрый и спокойный, дает хорошие советы",
        "страстный и эмоциональный, живет на полную", "скромный и тактичный, уважает границы других"
    ],
    
    magicSigns: [
        "встреча произойдет под дождем", "вы узнаете друг друга по смеху", "первое знакомство будет через общего друга",
        "в день встречи вы увидите необычную радугу", "знакомство начнется с небольшого недоразумения",
        "встреча произойдет благодаря потерянной вещи", "вы встретитесь в окружении книг или музыки",
        "первые слова будут о любимом фильме", "встреча состоится рядом с водой", "знакомство произойдет через социальные сети",
        "в день встречи у вас будет особенно хорошее настроение", "встреча произойдет во время праздничного события"
    ]
};

// Знаки зодиака с датами
const zodiacSigns = [
    { sign: "Козерог ♑", start: [12, 22], end: [1, 19] },
    { sign: "Водолей ♒", start: [1, 20], end: [2, 18] },
    { sign: "Рыбы ♓", start: [2, 19], end: [3, 20] },
    { sign: "Овен ♈", start: [3, 21], end: [4, 19] },
    { sign: "Телец ♉", start: [4, 20], end: [5, 20] },
    { sign: "Близнецы ♊", start: [5, 21], end: [6, 20] },
    { sign: "Рак ♋", start: [6, 21], end: [7, 22] },
    { sign: "Лев ♌", start: [7, 23], end: [8, 22] },
    { sign: "Дева ♍", start: [8, 23], end: [9, 22] },
    { sign: "Весы ♎", start: [9, 23], end: [10, 22] },
    { sign: "Скорпион ♏", start: [10, 23], end: [11, 21] },
    { sign: "Стрелец ♐", start: [11, 22], end: [12, 21] }
];

// Глобальные переменные
let currentPhraseIndex = 0;
let loadingInterval;
let progressInterval;
let currentUserData = {};
let audioContext;
let loadingProgress = 0;

// DOM элементы
let mainForm, loadingScreen, resultScreen, oracleForm, loadingPhrase, restartButton, progressFill;

// Звуковые эффекты
class SoundManager {
    constructor() {
        this.audioContext = null;
        this.init();
    }
    
    async init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API не поддерживается');
        }
    }
    
    playSpellSound() {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(440, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, this.audioContext.currentTime + 0.3);
        oscillator.frequency.exponentialRampToValueAtTime(660, this.audioContext.currentTime + 0.6);
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.8);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.8);
    }
    
    playMysticAmbient() {
        if (!this.audioContext) return;
        
        const oscillator1 = this.audioContext.createOscillator();
        const oscillator2 = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator1.connect(gainNode);
        oscillator2.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator1.frequency.setValueAtTime(220, this.audioContext.currentTime);
        oscillator2.frequency.setValueAtTime(329.63, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.15, this.audioContext.currentTime + 1);
        
        oscillator1.start(this.audioContext.currentTime);
        oscillator2.start(this.audioContext.currentTime);
        oscillator1.stop(this.audioContext.currentTime + 3);
        oscillator2.stop(this.audioContext.currentTime + 3);
    }
    
    playResultChime() {
        if (!this.audioContext) return;
        
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        
        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                
                oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                
                gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                gainNode.gain.linearRampToValueAtTime(0.2, this.audioContext.currentTime + 0.1);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.8);
                
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.8);
            }, index * 200);
        });
    }
}

const soundManager = new SoundManager();

// Утилиты
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function getRandomGender() {
    return Math.random() < 0.5 ? 'male' : 'female';
}

function getZodiacSign(birthDate) {
    const date = new Date(birthDate);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    for (let zodiac of zodiacSigns) {
        const [startMonth, startDay] = zodiac.start;
        const [endMonth, endDay] = zodiac.end;
        
        if (startMonth === endMonth) {
            if (month === startMonth && day >= startDay && day <= endDay) {
                return zodiac.sign;
            }
        } else {
            if ((month === startMonth && day >= startDay) || 
                (month === endMonth && day <= endDay)) {
                return zodiac.sign;
            }
        }
    }
    
    return "Козерог ♑";
}

function generateMeetingDate() {
    const today = new Date();
    const daysToAdd = Math.floor(Math.random() * 365) + 30; // от 30 дней до года
    const meetingDate = new Date(today);
    meetingDate.setDate(today.getDate() + daysToAdd);
    
    const months = [
        'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
        'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];
    
    const day = meetingDate.getDate();
    const month = months[meetingDate.getMonth()];
    const year = meetingDate.getFullYear();
    
    let period;
    if (daysToAdd <= 90) {
        period = `через ${Math.floor(daysToAdd / 7)} недель`;
    } else if (daysToAdd <= 365) {
        period = `через ${Math.floor(daysToAdd / 30)} месяцев`;
    } else {
        period = `в следующем году`;
    }
    
    return `${day} ${month} ${year} (${period})`;
}

function generatePrediction(userData) {
    const gender = getRandomGender();
    const partnerName = gender === 'male' 
        ? getRandomItem(appData.maleNames)
        : getRandomItem(appData.femaleNames);
    
    const appearance = getRandomItem(appData.appearances);
    const hobbies = getRandomItem(appData.hobbies);
    const personality = getRandomItem(appData.personalities);
    const meetingPlace = getRandomItem(appData.meetingPlaces);
    const meetingDate = generateMeetingDate();
    const magicSign = getRandomItem(appData.magicSigns);
    const zodiac = getZodiacSign(userData.birthdate);
    
    return {
        zodiac,
        partnerName,
        appearance,
        hobbies,
        personality,
        meetingPlace,
        meetingDate,
        magicSign
    };
}

function showSection(sectionToShow) {
    [mainForm, loadingScreen, resultScreen].forEach(section => {
        if (section) {
            section.classList.add('hidden');
        }
    });
    
    if (sectionToShow) {
        sectionToShow.classList.remove('hidden');
    }
}

function updateLoadingPhrase() {
    if (currentPhraseIndex >= appData.loadingPhrases.length) {
        currentPhraseIndex = 0;
    }
    
    if (loadingPhrase) {
        loadingPhrase.textContent = appData.loadingPhrases[currentPhraseIndex];
    }
    currentPhraseIndex++;
}

function updateProgress() {
    loadingProgress += 100 / 50; // 15 секунд / 0.3 секунды = 50 обновлений
    if (loadingProgress > 100) loadingProgress = 100;
    
    if (progressFill) {
        progressFill.style.width = loadingProgress + '%';
    }
}

function startLoading() {
    currentPhraseIndex = 0;
    loadingProgress = 0;
    showSection(loadingScreen);
    
    // Воспроизводим мистические звуки
    soundManager.playMysticAmbient();
    
    updateLoadingPhrase();
    updateProgress();
    
    // Меняем фразы каждые 2 секунды
    loadingInterval = setInterval(updateLoadingPhrase, 2000);
    
    // Обновляем прогресс каждые 300ms
    progressInterval = setInterval(updateProgress, 300);
    
    // Дополнительные мистические звуки во время загрузки
    setTimeout(() => soundManager.playMysticAmbient(), 5000);
    setTimeout(() => soundManager.playMysticAmbient(), 10000);
    
    // Завершаем загрузку через 15 секунд
    setTimeout(() => {
        if (loadingInterval) {
            clearInterval(loadingInterval);
        }
        if (progressInterval) {
            clearInterval(progressInterval);
        }
        showResult();
    }, 15000);
}

function showResult() {
    const prediction = generatePrediction(currentUserData);
    
    // Воспроизводим звук результата
    soundManager.playResultChime();
    
    // Обновляем DOM с результатами
    const elements = {
        userInfo: document.getElementById('user-info'),
        partnerName: document.getElementById('partner-name'),
        appearance: document.getElementById('appearance'),
        hobbies: document.getElementById('hobbies'),
        personality: document.getElementById('personality'),
        meetingPlace: document.getElementById('meeting-place'),
        meetingDate: document.getElementById('meeting-date'),
        magicSign: document.getElementById('magic-sign')
    };
    
    if (elements.userInfo) {
        elements.userInfo.textContent = `${currentUserData.name} (${prediction.zodiac})`;
    }
    
    if (elements.partnerName) {
        elements.partnerName.textContent = prediction.partnerName;
    }
    
    if (elements.appearance) {
        elements.appearance.textContent = prediction.appearance;
    }
    
    if (elements.hobbies) {
        elements.hobbies.textContent = prediction.hobbies;
    }
    
    if (elements.personality) {
        elements.personality.textContent = prediction.personality;
    }
    
    if (elements.meetingPlace) {
        elements.meetingPlace.textContent = prediction.meetingPlace;
    }
    
    if (elements.meetingDate) {
        elements.meetingDate.textContent = prediction.meetingDate;
    }
    
    if (elements.magicSign) {
        elements.magicSign.textContent = prediction.magicSign;
    }
    
    showSection(resultScreen);
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('name');
    const birthdateInput = document.getElementById('birthdate');
    
    if (!nameInput || !birthdateInput) {
        console.error('Форма не найдена');
        return;
    }
    
    const name = nameInput.value.trim();
    const birthdate = birthdateInput.value;
    
    // Валидация
    if (!name || !birthdate) {
        alert('Пожалуйста, заполните все поля!');
        return;
    }
    
    // Проверяем, что дата не в будущем
    const today = new Date();
    const birthDate = new Date(birthdate);
    if (birthDate > today) {
        alert('Дата рождения не может быть в будущем!');
        return;
    }
    
    currentUserData = { name, birthdate };
    
    // Воспроизводим звук заклинания
    soundManager.playSpellSound();
    
    // Запускаем загрузку через небольшую задержку для звука
    setTimeout(startLoading, 500);
}

function resetApp() {
    // Очищаем форму
    if (oracleForm) {
        oracleForm.reset();
    }
    
    // Очищаем интервалы
    if (loadingInterval) {
        clearInterval(loadingInterval);
        loadingInterval = null;
    }
    
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
    
    // Показываем главную форму
    showSection(mainForm);
    
    // Сбрасываем данные
    currentUserData = {};
    currentPhraseIndex = 0;
    loadingProgress = 0;
    
    // Сбрасываем прогресс бар
    if (progressFill) {
        progressFill.style.width = '0%';
    }
}

// Инициализация приложения
function initApp() {
    console.log('Инициализация мистического приложения...');
    
    // Получаем DOM элементы
    mainForm = document.getElementById('main-form');
    loadingScreen = document.getElementById('loading-screen');
    resultScreen = document.getElementById('result-screen');
    oracleForm = document.getElementById('oracle-form');
    loadingPhrase = document.getElementById('loading-phrase');
    restartButton = document.getElementById('restart-button');
    progressFill = document.querySelector('.progress-fill');
    
    console.log('DOM элементы:', {
        mainForm: !!mainForm,
        loadingScreen: !!loadingScreen,
        resultScreen: !!resultScreen,
        oracleForm: !!oracleForm,
        loadingPhrase: !!loadingPhrase,
        restartButton: !!restartButton,
        progressFill: !!progressFill
    });
    
    // Обработчики событий
    if (oracleForm) {
        oracleForm.addEventListener('submit', handleFormSubmit);
        console.log('Обработчик формы добавлен');
    }
    
    if (restartButton) {
        restartButton.addEventListener('click', resetApp);
        console.log('Обработчик кнопки перезапуска добавлен');
    }
    
    // Устанавливаем максимальную дату для поля birthdate (сегодня)
    const birthdateInput = document.getElementById('birthdate');
    if (birthdateInput) {
        const today = new Date().toISOString().split('T')[0];
        birthdateInput.setAttribute('max', today);
        console.log('Максимальная дата установлена:', today);
    }
    
    // Добавляем звуковые эффекты на кнопки
    document.querySelectorAll('.oracle-button').forEach(button => {
        button.addEventListener('mouseenter', () => {
            if (soundManager.audioContext) {
                const oscillator = soundManager.audioContext.createOscillator();
                const gainNode = soundManager.audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(soundManager.audioContext.destination);
                
                oscillator.frequency.setValueAtTime(800, soundManager.audioContext.currentTime);
                gainNode.gain.setValueAtTime(0, soundManager.audioContext.currentTime);
                gainNode.gain.linearRampToValueAtTime(0.05, soundManager.audioContext.currentTime + 0.1);
                gainNode.gain.exponentialRampToValueAtTime(0.01, soundManager.audioContext.currentTime + 0.2);
                
                oscillator.start(soundManager.audioContext.currentTime);
                oscillator.stop(soundManager.audioContext.currentTime + 0.2);
            }
        });
    });
    
    // Показываем главную форму
    showSection(mainForm);
    console.log('Мистическое приложение инициализировано');
}

// Запускаем приложение после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, запускаем мистическое приложение...');
    initApp();
});

// Разрешаем воспроизведение аудио после взаимодействия пользователя
document.addEventListener('click', function enableAudio() {
    if (soundManager.audioContext && soundManager.audioContext.state === 'suspended') {
        soundManager.audioContext.resume();
    }
    document.removeEventListener('click', enableAudio);
}, { once: true });