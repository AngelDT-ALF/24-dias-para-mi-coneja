/*
 * CALENDARIO DE ADVIENTO - MI CONEJA 💜
 * Organización del archivo:
 * 1. Referencias del HTML y datos de cada sorpresa.
 * 2. Estados y funciones interactivas de los días 1 al 24.
 * 3. Animaciones y control de fechas.
 * 4. Persistencia del progreso y creación del calendario.
 * 5. Apertura/cierre de sorpresas e inicio de la aplicación.
 *
 * Nota: se conservan las configuraciones temporales de prueba;
 * revisarlas antes de publicar la página.
 */


// ======================================
// CALENDARIO DE ADVIENTO - MI CONEJA
// ======================================

// Elementos principales
const starsContainer = document.getElementById("stars");
const welcomeScreen = document.getElementById("welcomeScreen");
const calendarScreen = document.getElementById("calendarScreen");
const startButton = document.getElementById("startButton");
const backToWelcome = document.getElementById("backToWelcome");
// Regresar del calendario a la portada inicial
backToWelcome.addEventListener("click", () => {

    calendarScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
const calendarGrid = document.getElementById("calendarGrid");

const surpriseModal = document.getElementById("surpriseModal");
const closeModal = document.getElementById("closeModal");

// Elementos de la sorpresa
const modalDay = document.getElementById("modalDay");
const modalTitle = document.getElementById("modalTitle");
const modalIcon = document.getElementById("modalIcon");
const modalDescription = document.getElementById("modalDescription");
// Elementos de la carta romántica
const letterContainer = document.getElementById("letterContainer");
const letterText = document.getElementById("letterText");
// Elementos de la fotografía del día 2
const photoContainer = document.getElementById("photoContainer");
// Elementos musicales del día 3
const musicContainer = document.getElementById("musicContainer");
// Elementos del cupón romántico del día 4
const couponContainer = document.getElementById("couponContainer");
const claimCouponButton = document.getElementById("claimCouponButton");
const couponMessage = document.getElementById("couponMessage");
// Elementos del juego del día 5
const quizContainer = document.getElementById("quizContainer");
const quizProgress = document.getElementById("quizProgress");
const quizQuestion = document.getElementById("quizQuestion");
const quizAnswers = document.getElementById("quizAnswers");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionButton = document.getElementById("nextQuestionButton");
const quizResult = document.getElementById("quizResult");
const quizScoreText = document.getElementById("quizScore");
const restartQuizButton = document.getElementById("restartQuizButton");
// ======================================
// JUEGO DE MEMORIA - DÍA 6
// ======================================

const memoryContainer = document.getElementById("memoryContainer");
const memoryBoard = document.getElementById("memoryBoard");
const memoryMoves = document.getElementById("memoryMoves");
const memoryPairs = document.getElementById("memoryPairs");
const memoryResult = document.getElementById("memoryResult");
const memoryFinalMoves = document.getElementById("memoryFinalMoves");
const restartMemoryButton = document.getElementById("restartMemoryButton");
// ======================================
// 7 RAZONES POR LAS QUE TE AMO - DÍA 7
// ======================================

const reasonsContainer = document.getElementById("reasonsContainer");
const reasonsGrid = document.getElementById("reasonsGrid");
const reasonsProgress = document.getElementById("reasonsProgress");
const reasonsFinal = document.getElementById("reasonsFinal");

let discoveredReasons = 0;
// Las 7 razones para mi coneja
const loveReasons = [
    "Porque tu sonrisa tiene el poder de alegrar mis días. 💜",
    "Porque contigo hasta los momentos más sencillos son especiales. ♡",
    "Porque me encanta la forma en que eres y todo lo que te hace única. 🥰",
    "Porque tus abrazos son mi lugar favorito. 🐮",
    "Porque me inspiras a ser una mejor persona cada día. ✨",
    "Porque quiero cumplir muchos sueños y construir un hogar contigo. 🌻",
    "Porque, entre tantas personas en el mundo, mi corazón te elige a ti. 😽"
];

// ======================================
// JUEGO DEL DIA 8: ¿CUANTO SABES DEL AMOR?
// ======================================

const loveQuizQuestions = [
    {
        question: "¿Qué es lo más bonito de nuestra relación?",
        options: [
            "Compartir cada momento contigo",
            "Nunca tener diferencias",
            "Ayudarnos mutuamente a crecer"
        ],
        correct: 0
    },
    {
        question: "¿Qué demuestra nuestro amor?",
        options: [
            "Decirnos palabras bonitas solamente",
            "Demostrarlo con amor, respeto y apoyo mutuo",
            "Regalarnos cosas costosas"
        ],
        correct: 1
    },
    {
        question: "¿Cuál es el mejor plan en pareja?",
        options: [
            "Estar juntos y disfrutar cualquier momento juntos",
            "No hablar durante horas",
            "Hacer siempre lo mismo"
        ],
        correct: 0
    },
    {
        question: "¿Qué hace especial nuestra relación?",
        options: [
            "Los regalos",
            "La confianza, el respeto, la comunicación y el amor",
            "Nunca tener diferencias"
        ],
        correct: 1
    },
    {
        question: "¿Qué significa elegir a alguien cada día?",
        options: [
            "Estar solamente cuando todo va bien",
            "Compartir únicamente los momentos felices",
            "Amar, apoyar y construir juntos 💍"
        ],
        correct: 2
    }
];

// ======================================
// DIA 9: EL JARDIN DE MI AMOR
// ======================================

const gardenMessages = [
    "Tu sonrisa es una de mis cosas favoritas en este mundo. 💜",

    "Si pudiera elegir nuevamente, volvería a elegirte a ti. 🌻",

    "Quiero ser parte de tus días felices y también acompañarte en los difíciles. 😽",

    "Contigo aprendí que los pequeños momentos pueden convertirse en grandes recuerdos. 🥰",

    "No necesito un lugar perfecto, porque mi lugar favorito es a tu lado. 🐮",

    "Mi deseo es seguir viendo florecer nuestro amor cada día. 🧸"
];

// ======================================
// DIA 10: UNA CITA CONTIGO
// ======================================

const dateQuestions = [
    {
        question: "Primero, mi coneja... ¿dónde sería nuestra cita perfecta? 🌙",
        options: [
            { text: "🛝 En un parque", value: "Un parque" },
            { text: "🏘️ En casita, la tuya o la mia", value: "Una cita en casa" },
            { text: "🧭 En algún lugar especial", value: "En algún lugar especial" }
        ]
    },
    {
        question: "Ahora elijamos algo rico para compartir. 😋",
        options: [
            { text: "🍿 Snacks o palomitas", value: "Snacks o palomitas" },
            { text: "🍕 Una pizza para los dos", value: "Una pizza para compartir" },
            { text: "🍦 Un helado gigante", value: "Un helado gigante" }
        ]
    },
    {
        question: "Y por último... ¿qué hacemos juntos? 💕",
        options: [
            { text: "🎬 Ver una película abrazaditos y arrunchaditos", value: "Ver una película abrazaditos y arrunchaditos" },
            { text: "🍳 Cocinar juntos", value: "Cocinar juntos" },
            { text: "💜 Salir a caminar juntos", value: "Salir a caminar juntos" }
        ]
    }
]; 

// ======================================
// DIA 11: ADIVINA LO QUE PIENSO DE TI
// ======================================

const guessQuestions = [
    {
        question: "¿Qué es lo que más me gusta de ti? 💜",
        options: [
            "Tu sonrisa 🥰",
            "Tu inteligencia y forma de ser ❤️",
            "Tus abrazos y besos 🤗"
        ],
        correct: 1
    },
    {
        question: "¿Qué plan prefiero hacer contigo? 🌻",
        options: [
            "Salir a caminar juntos",
            "Quedarnos viendo películas arrunchaditos",
            "Cualquier plan si estoy contigo 💕"
        ],
        correct: 1
    },
    {
        question: "¿Qué me gustaría hacer contigo en el futuro? ✨",
        options: [
            "Viajar y conocer muchos lugares",
            "Construir un hogar juntos y tener una familia",
            "Todas las anteriores 💜"
        ],
        correct: 2
    },
    {
        question: "¿Qué siento cuando me abrazas? 🥰",
        options: [
            "Tranquilidad, felicidad y amor",
            "Que estoy en mi lugar seguro",
            "Las dos cosas ❤️"
        ],
        correct: 2
    },
    {
        question: "¿Qué elegiría si tuviera que elegir de nuevo? 💍",
        options: [
            "Conocerte otra vez",
            "Volver a enamorarme de ti",
            "Elegirte una y mil veces 💜"
        ],
        correct: 2
    }
];

// ======================================
// DIA 12: NUESTRO PEQUEÑO UNIVERSO
// ======================================

const universeMessages = [
    "Eres mi casualidad más bonita y mi destino favorito. 💜",
    "Tu sonrisa tiene una luz que ilumina hasta mis días más difíciles. ✨",
    "Si pudiera elegir un lugar en el universo, elegiría estar a tu lado. 🌙",
    "No necesito millones de estrellas cuando tengo tus ojitos para mirar. 🥰",
    "Quiero descubrir contigo todos los rincones de este mundo. 🌎",
    "Eres esa persona con la que quiero compartir mis mejores recuerdos. 💕",
    "Aunque el universo sea infinito, mi amor por ti siempre encontrará cómo crecer. 🌌",
    "De todas las historias posibles, mi favorita es la que estamos escribiendo juntos. ❤️"
];

 // ======================================
// DIA 13: LA MAQUINA DEL TIEMPO
// ======================================

const timeMoments = [
    {
        title: "🌱 Cuando todo comenzó",
        message: "Desde que llegaste a mi vida, algo cambió. No sabía que tu y yo podríamos crear una historia tan hermosa. Me alegra muchísimo que nuestras historias se hayan cruzado. 💜"
    },
    {
        title: "💜 Nuestro presente",
        message: "Hoy tengo la fortuna de compartir momentos contigo, reír a tu lado y seguir conociéndote. Desde hace 5 años conozco tu corazón y a esa niña especial que me ha convertido en la persona que soy. 👩‍❤️‍💋‍👨"
    },
    {
        title: "✨ Nuestro futuro",
        message: "Sueño con todos los lugares que conoceremos y esa familia hermosa que construiremos, las aventuras que viviremos y los recuerdos que todavía nos esperan. Seguire eligiéndote en cada capítulo de nuestra historia. ❤️"
    }
];

 // ======================================
// DIA 14: EL COFRE DE LOS TESOROS
// ======================================

const treasureGifts = [
    {
        icon: "💌",
        title: "Una cartita para ti",
        message: "Mi niña bonita, quiero que sepas que eres lo más bonitas que me ha regalado la vida. Cada día encuentro una razón nueva para enamorarme de ti."
    },
    {
        icon: "🥰",
        title: "Un cumplido especial",
        message: "Tienes una forma de ser que hace que todo sea más bonito. Tu caracter, tus ocurrencias, tu valentia, tu inteligencia y hasta tus locuras me encantan."
    },
    {
        icon: "🌻",
        title: "Una promesa",
        message: "Prometo seguir cuidando lo nuestro, escucharte, apoyarte y hacer todo lo posible para que nunca olvides lo importante que eres para mí."
    },
    {
        icon: "🎁",
        title: "Una sorpresa",
        message: "Este regalo no viene envuelto en papel, pero tiene algo que quiero darte siempre: mi tiempo, mi compañía, muchos momentos felices juntos y una vejez llena de amor."
    },
    {
        icon: "💜",
        title: "Una razón para amarte",
        message: "Porque eres tú. Porque contigo puedo ser yo mismo, reír, soñar y sentir que estoy exactamente donde quiero estar."
    },
    {
        icon: "✨",
        title: "Mi deseo para nosotros",
        message: "Que nunca nos falten motivos para sonreír, abrazos para compartir y ganas de seguir construyendo esta historia tan bonita."
    }
];

 // Elementos del dia 14
const treasureContainer = document.getElementById("treasureContainer");
const treasureItems = document.getElementById("treasureItems");
const treasureProgress = document.getElementById("treasureProgress");
const treasureFinal = document.getElementById("treasureFinal");

// Estado del cofre
let discoveredTreasures = [];
// ======================================
// DIA 15: NUESTRA VAQUITA 🐮
// ======================================

const cowContainer = document.getElementById("cowContainer");

const cowCharacter = document.getElementById("cowCharacter");
const cowMessage = document.getElementById("cowMessage");

const cowHungerBar = document.getElementById("cowHungerBar");
const cowHappinessBar = document.getElementById("cowHappinessBar");
const cowEnergyBar = document.getElementById("cowEnergyBar");

let cowHunger = 100;
let cowHappiness = 100;
let cowEnergy = 100;

// ======================================
// DIA 16: SOPA DE LETRAS 💜
// ======================================

const wordSearchContainer = document.getElementById("wordSearchContainer");
const wordSearchGrid = document.getElementById("wordSearchGrid");
const wordSearchCounter = document.getElementById("wordSearchCounter");
const wordSearchMessage = document.getElementById("wordSearchMessage");
const wordSearchWords = document.getElementById("wordSearchWords");
const wordSearchFinal = document.getElementById("wordSearchFinal");
const wordSearchRestart = document.getElementById("wordSearchRestart");

// ======================================
// DIA 17: LA QUIMICA DE NUESTRO AMOR
// ======================================

const chemistryContainer = document.getElementById("chemistryContainer");
const chemistryStart = document.getElementById("chemistryStart");
const chemistryElements = document.getElementById("chemistryElements");
const chemistryInfo = document.getElementById("chemistryInfo");
const chemistryElementName = document.getElementById("chemistryElementName");
const chemistryElementDetails = document.getElementById("chemistryElementDetails");
const chemistryMix = document.getElementById("chemistryMix");
const chemistryResult = document.getElementById("chemistryResult");

let discoveredElements = [];

// ======================================
// DIA 18: SORPRESAS PARA MI CONEJA
// ======================================

const scratchContainer = document.getElementById("scratchContainer");
const scratchGrid = document.getElementById("scratchGrid");
const scratchCounter = document.getElementById("scratchCounter");
const scratchFinal = document.getElementById("scratchFinal");

let scratchRevealed = [];

const scratchSurprises = [
    {
        icon: "💌",
        title: "Un mensajito",
        message: "Quiero que sepas que, incluso en mis días más difíciles, tenerte a mi lado hace que todo sea mucho más bonito."
    },
    {
        icon: "🥰",
        title: "Una razón",
        message: "Me encanta tu forma de ser, esa manera tan tuya y tan unica que me vuelve loco dia tras dia."
    },
    {
        icon: "📸",
        title: "Un recuerdo",
        message: "Si pudiera volver a vivir un momento de nuestra historia, elegiría cuando estuviste en mi primer cumpleaños y me decoraste mi cuarto."
    },
    {
        icon: "💋",
        title: "Un premio",
        message: "¡Vale por una lluvia de besitos y abrazitos! Y no acepto devoluciones. JAJAJA. 💜"
    },
    {
        icon: "🎁",
        title: "Una promesa",
        message: "Prometo seguir creando recuerdos contigo, apoyarte y elegirte en cada nueva aventura que nos espere."
    },
    {
        icon: "❤️",
        title: "Mi verdad",
        message: "No necesito una fecha especial para recordarte cuánto te amo. Me encanta pensar que te convertiste en mi mujer y que nuestra historia siga creciendo."
    }
];

// ======================================
// DIA 19: LA MISION DE NUESTRO AMOR
// ======================================

const missionContainer = document.getElementById("missionContainer");
const missionChallenges = document.getElementById("missionChallenges");
const missionProgress = document.getElementById("missionProgress");
const missionProgressFill = document.getElementById("missionProgressFill");
const missionTreasure = document.getElementById("missionTreasure");
const treasureChest = document.getElementById("treasureChest");

let completedMissions = [];

const missionQuestions = [

    {
        title: "PRUEBA 1: NUESTRA CANCION 🎶",
        question: "¿Cual fue la primera cancion te dedique?",
        options: [
            "AMDV Maluma",
            "Casa en el aire Arevalo",
            "1+1=1 Nampa Basico"
        ],
        answer: 1,
        feedback: "¡Correcto! Mi primera dedicatoria fue Casa en el aire Arevalo. 💜"
    },

    {
        title: "PRUEBA 2: LA CLAVE SECRETA 🧩",
        question: "¿Qué apodo tan especial uso para llamarte?",
        options: [
            "Mi princesa",
            "Mi coneja",
            "Mi vida"
        ],
        answer: 1,
        feedback: "¡Esa es mi coneja hermosa! 🐰"
    },

    {
        title: "PRUEBA 3: NUESTRO ANIVERSARIO 😽",
        question: "¿Que dia, mes y año nos volvimos novios inicialmente?",
        options: [
            "04 de diciembre de 2023",
            "17 de julio de 2026",
            "25 de enero de 2022"
        ],
        answer: 0,
        feedback: "¡Exactamente! 04 de diciembre de 2023. 💜"
    }

];

// ======================================
// DIA 20: NUESTRA HISTORIA
// ======================================

const storyContainer = document.getElementById("storyContainer");
const storyChapterTitle = document.getElementById("storyChapterTitle");
const storyChapterText = document.getElementById("storyChapterText");
const storyOptions = document.getElementById("storyOptions");
const storyFeedback = document.getElementById("storyFeedback");
const storyEnding = document.getElementById("storyEnding");
const storyEndingText = document.getElementById("storyEndingText");


// ======================================
// DIA 21: RULETA DE NUESTROS PLANES
// ======================================

const rouletteContainer = document.getElementById("rouletteContainer");
const rouletteWheel = document.getElementById("rouletteWheel");
const spinRoulette = document.getElementById("spinRoulette");

const rouletteResult = document.getElementById("rouletteResult");
const rouletteResultIcon = document.getElementById("rouletteResultIcon");
const rouletteResultTitle = document.getElementById("rouletteResultTitle");
const rouletteResultText = document.getElementById("rouletteResultText");

// ======================================
// DIA 22: CARTAS PARA CADA MOMENTO
// ======================================

const lettersContainer = document.getElementById("lettersContainer");
const lettersGrid = document.getElementById("lettersGrid");

const letterMessage = document.getElementById("letterMessage");
const letterMessageIcon = document.getElementById("letterMessageIcon");
const letterMessageTitle = document.getElementById("letterMessageTitle");
const letterMessageText = document.getElementById("letterMessageText");

const closeLetterMessage = document.getElementById("closeLetterMessage");

const lettersCounter = document.getElementById("lettersCounter");
const lettersFinal = document.getElementById("lettersFinal");


// ======================================
// DIA 23: NUESTRO MUSEO DE RECUERDOS
// ======================================

const museumContainer = document.getElementById("museumContainer");
const museumGallery = document.getElementById("museumGallery");

const museumMemory = document.getElementById("museumMemory");
const museumMemoryIcon = document.getElementById("museumMemoryIcon");
const museumMemoryTitle = document.getElementById("museumMemoryTitle");
const museumMemoryText = document.getElementById("museumMemoryText");

const closeMuseumMemory = document.getElementById("closeMuseumMemory");

const museumCounter = document.getElementById("museumCounter");
const museumFinal = document.getElementById("museumFinal");


// ======================================
// DIA 24: MI REGALO MAS BONITO ERES TU
// ======================================

const finalDayContainer = document.getElementById("finalDayContainer");

const finalGiftBox = document.getElementById("finalGiftBox");
const openFinalGift = document.getElementById("openFinalGift");

const finalMemories = document.getElementById("finalMemories");

const openFinalLetter = document.getElementById("openFinalLetter");
const finalLetter = document.getElementById("finalLetter");
const finalLetterContent = document.getElementById("finalLetterContent");

const finalQuestionButton = document.getElementById("finalQuestionButton");
const finalQuestion = document.getElementById("finalQuestion");

const yesFinalButton = document.getElementById("yesFinalButton");
const finalEnding = document.getElementById("finalEnding");

const replayFinalLetter = document.getElementById("replayFinalLetter");

let visitedMemories = [];

const museumMemories = [

    {
        icon: "💜",
        title: "Nuestro comienzo",
        subtitle: "Donde empezó todo",
        message: "¿Sabes algo, mi vida? A veces pienso en cómo comenzó nuestra historia y me parece increíble que algo tan bonito haya nacido desde el 2023 que nos volvimos novios. Recuerdo esa emoción de empezar a conocernos y todas las cosas que poco a poco nos fueron uniendo. Si pudiera volver a ese instante, volvería a dar ese primer paso contigo."
    },

    {
        icon: "📸",
        title: "Un momento inolvidable",
        subtitle: "Un recuerdo para siempre",
        message: "Hay momentos que quisiera guardar en una cajita para poder revivirlos cuando quiera. Esos instantes en los que estamos juntos, nos reímos por cualquier cosa y todo parece estar bien. Quizás pasaran cosas pero cada momento a tu lado fueron tn unicos y magicos que lo unico que pienso es en construir nuestro hogar."
    },

    {
        icon: "🥰",
        title: "Lo que amo de ti",
        subtitle: "Tu forma de ser",
        message: "Me encanta tu sonrisa, tu manera de hablar, tu sonrisa, tu meloseria, tu amor y cariño, tu forma de ser tan caliente, tu esfuerzo, tu valentia y tu forma de amar. Me gusta descubrir cada día algo nuevo de ti. No tienes que hacer nada extraordinario para ser especial se que me faltarn mas cosas que amo de ti pero; simplemente siendo tú haces que mi mundo sea mucho más bonito."
    },

    {
        icon: "😂",
        title: "Nuestras locuras",
        subtitle: "Las risas que no faltan",
        message: "Si algo me encanta de nosotros es que podemos convertir cualquier momento en una aventura o en una risa interminable. Quiero seguir acumulando anécdotas, bromas que solo nosotros entendamos y recuerdos que algún día nos hagan decir: ¿te acuerdas de eso amor? JAJAJA. Nunca perdamos esa parte tan bonita de nosotros."
    },

    {
        icon: "💌",
        title: "Lo que hemos construido",
        subtitle: "Nuestra pequeña historia",
        message: "Hemos compartido momentos, aprendizajes, emociones y muchas experiencias. Sé que ninguna historia es perfecta, pero me encanta que la nuestra siga creciendo. Gracias por cada instante, por tu compañía y por permitirme formar parte de tu vida. Valoro muchísimo todo lo que hemos construido juntos gracias y mil veces gracias amor."
    },

    {
        icon: "🌻",
        title: "Todo lo que falta vivir",
        subtitle: "Nuestros próximos capítulos",
        message: "Todavía nos esperan muchísimos lugares por conocer, abrazos por compartir, fotografías por tomar, sueños por cumplir y aventuras por vivir. No sé exactamente cómo será el futuro, pero hay algo que sí tengo claro: me encantaría seguir llenando mi museo de recuerdos contigo. ¡Esto apenas comienza, mi niña bonita!"
    }

];

// ======================================
// CREAR GALERÍA DE RECUERDOS
// ======================================

function createMuseumGallery() {

    museumGallery.innerHTML = "";

    museumMemories.forEach((memory, index) => {

        const frame = document.createElement("button");

        frame.className = "museum-frame";

        frame.innerHTML = `
            <div class="museum-frame-art">
                ${memory.icon}
            </div>

            <h4>${memory.title}</h4>

            <p>${memory.subtitle}</p>
        `;

        if (visitedMemories.includes(index)) {
            frame.classList.add("visited");
        }

        frame.addEventListener("click", () => {
            openMuseumMemory(index);
        });

        museumGallery.appendChild(frame);

    });

    updateMuseumProgress();

}

// ======================================
// ABRIR UN RECUERDO DEL MUSEO
// ======================================

function openMuseumMemory(index) {

    const memory = museumMemories[index];

    // Guardar el recuerdo como visitado
    if (!visitedMemories.includes(index)) {
        visitedMemories.push(index);
    }

    // Mostrar el recuerdo seleccionado
    museumMemoryIcon.textContent = memory.icon;
    museumMemoryTitle.textContent = memory.title;
    museumMemoryText.textContent = memory.message;

    // Mostrar el contenido y ocultar la galería
    museumGallery.classList.add("hidden");
    museumMemory.classList.remove("hidden");

    // Actualizar el progreso
    updateMuseumProgress();

    // Marcar el cuadro como visitado
    createMuseumGallery();

}
// ======================================
// VOLVER A LA GALERÍA
// ======================================

closeMuseumMemory.addEventListener("click", () => {

    museumMemory.classList.add("hidden");
    museumGallery.classList.remove("hidden");

    createMuseumGallery();

});
// ======================================
// ACTUALIZAR PROGRESO DEL MUSEO
// ======================================

function updateMuseumProgress() {

    museumCounter.textContent =
        `${visitedMemories.length} de 6 recuerdos descubiertos 📸`;

    if (visitedMemories.length === museumMemories.length) {
        museumFinal.classList.remove("hidden");
    } else {
        museumFinal.classList.add("hidden");
    }

}

// ======================================
// REINICIAR NUESTRO MUSEO
// ======================================

function resetMuseum() {

    visitedMemories = [];

    // Mostrar nuevamente la galería
    museumGallery.classList.remove("hidden");

    // Ocultar el recuerdo y la dedicatoria
    museumMemory.classList.add("hidden");
    museumFinal.classList.add("hidden");

    // Limpiar el recuerdo anterior
    museumMemoryIcon.textContent = "💜";
    museumMemoryTitle.textContent = "";
    museumMemoryText.textContent = "";

    // Crear nuevamente los seis cuadros
    createMuseumGallery();

}


// ======================================
// CARTA FINAL PARA MI CONEJA 💜
// ======================================

function writeFinalLetter() {

    finalLetterContent.textContent = `Mi mujer hermosa...

Si llegaste hasta aquí, significa que has recorrido estos 24 días que preparé especialmente para ti.

Quiero que sepas que cada sorpresa, cada palabra, cada juego y cada pequeño detalle fueron hechos pensando en ti. Quería regalarte algo diferente, algo que no solamente pudieras abrir, sino que pudieras sentir.

Quizás no siempre sere el mejor hombre de este mundo pero algo tengo claro esque siempre te llenare de tranquilidad amor y compañia, quiero que nunca olvides lo importante que eres en mi vida.

Gracias por llegar a mi mundo, por compartir tus días conmigo, por tus sonrisas, tus locuras, tus abrazos y por todos esos pequeños momentos que terminan convirtiéndose en recuerdos enormes.

No sé cuántas páginas tendrá nuestra historia, ni qué aventuras nos esperan, pero sí sé algo: quiero seguir escribiéndola contigo.

Quiero seguir conociéndote, apoyándote, consintiendote, amarte, respetarte, celebrando tus logros, acompañándote en los días difíciles quiero siempre ser tu apoyo y seguir luchando quiero esta vida solo contigo porque eres gradiosa mujer mia.

Y si algún día vuelves a este calendario, quiero que recuerdes que hubo alguien que dedicó tiempo, imaginación y muchísimo amor para crear estos 24 días solamente para ti.

Porque entre tantas personas en el mundo, mi favorita siempre serás tú.

Con todo mi amor y respeto ¡🎄Feliz Navidad mi vida🎄!,

Atentamente: El hombre que mas te ama. 💜

TE AMO, MI CONEJA. 🐰 A y V por siempre`;

}


// ======================================
// FUNCIONES DEL REGALO FINAL
// ======================================

function startFinalDay() {

    finalGiftBox.classList.remove("hidden");
    finalMemories.classList.add("hidden");
    finalLetter.classList.add("hidden");
    finalQuestion.classList.add("hidden");
    finalEnding.classList.add("hidden");

    finalLetterContent.textContent = "";

}

function revealFinalMemories() {

    finalGiftBox.classList.add("hidden");
    finalMemories.classList.remove("hidden");

}

function revealFinalLetter() {

    finalMemories.classList.add("hidden");
    finalLetter.classList.remove("hidden");

    writeFinalLetter();

}

function revealFinalQuestion() {

    finalLetter.classList.add("hidden");
    finalQuestion.classList.remove("hidden");

}

function finishFinalDay() {

    finalQuestion.classList.add("hidden");
    finalEnding.classList.remove("hidden");

}

function showFinalLetterAgain() {

    finalEnding.classList.add("hidden");
    finalLetter.classList.remove("hidden");

    writeFinalLetter();

}


// ======================================
// EVENTOS DE LOS BOTONES DEL DIA 24
// ======================================

openFinalGift.addEventListener("click", revealFinalMemories);

openFinalLetter.addEventListener("click", revealFinalLetter);

finalQuestionButton.addEventListener("click", revealFinalQuestion);

yesFinalButton.addEventListener("click", finishFinalDay);

replayFinalLetter.addEventListener("click", showFinalLetterAgain);


let openedLetters = [];

const loveLetters = [

    {
        icon: "🥺",
        title: "Cuando estés triste",
        subtitle: "Un abrazo para tu corazón",
        message: "Mi niña bonita, si hoy no ha sido un buen día, quiero que recuerdes que no tienes que ser fuerte todo el tiempo. Está bien sentirse triste, está bien llorar y está bien necesitar un abrazo. Quisiera estar ahí para abrazarte muy fuerte y recordarte que no estás sola. Estoy contigo desde aca en todo momento no lo olvides. Te amo muchísimo."
    },

    {
        icon: "🥰",
        title: "Cuando estés feliz",
        subtitle: "Quiero celebrar contigo",
        message: "Mi amor, no sabes lo feliz que me hace saber que estás sonriendo. Tu felicidad también alegra mis días. Nunca dejes de disfrutar esas pequeñas cosas que hacen bonita tu vida. Quiero estar a tu lado en muchísimos momentos felices y celebrar cada logro contigo. ¡Me encanta tu sonrisa hermosa!"
    },

    {
        icon: "🫂",
        title: "Cuando me extrañes",
        subtitle: "Un abrazo a la distancia",
        message: "Mi coneja hermosa, si estás leyendo esto porque me extrañas, imagina que estoy abrazándote muy fuerte. Aunque a veces no podamos estar juntitos, quiero que sepas que pienso en ti y que siempre encuentro una razón para sonreír cuando te recuerdo. Ya llegará el momento de volver a abrazarnos. Te extraño y te amo. 💜"
    },

    {
        icon: "❤️",
        title: "Cuando dudes de mi amor",
        subtitle: "Quiero que tengas esto presente",
        message: "Nunca dudes de lo importante que eres para mí. No eres una persona más en mi vida; eres alguien con quien quiero seguir construyendo recuerdos, aprendiendo, creciendo y compartiendo mis días. No prometo ser perfecto, pero sí quiero seguir demostrando con mis acciones lo mucho que te amo. Te elijo a ti y solo a ti, mi niña bonita."
    },

    {
        icon: "🌙",
        title: "Antes de dormir",
        subtitle: "Un besito de buenas noches",
        message: "Buenas noches, mi coneja preciosa. Espero que descanses, que tengas sueños bonitos y que mañana despiertes con una sonrisa. Gracias por existir, por compartir tu vida conmigo y por hacer que mis días tengan algo tan especial. Si pudiera pedir un deseo antes de dormir, sería seguir escribiendo nuestra historia contigo y tambien irme a arrunchar contigo jeje. Te amo muchísimo. 💜"
    }

];

// ======================================
// CREAR LOS SOBRES DE AMOR
// ======================================

function createLoveLetters() {

    lettersGrid.innerHTML = "";

    loveLetters.forEach((letter, index) => {

        const envelope = document.createElement("button");

        envelope.className = "letter-envelope";

        envelope.innerHTML = `
            <div class="letter-envelope-icon">✉️</div>
            <h4>${letter.title}</h4>
            <p>${letter.subtitle}</p>
        `;

        if (openedLetters.includes(index)) {
            envelope.classList.add("opened");
            envelope.querySelector(".letter-envelope-icon").textContent = "💜";
        }

        envelope.addEventListener("click", () => {
            openLoveLetter(index);
        });

        lettersGrid.appendChild(envelope);

    });

    updateLettersProgress();

}

// ======================================
// ABRIR UNA CARTA DE AMOR
// ======================================

function openLoveLetter(index) {

    const letter = loveLetters[index];

    // Guardar la carta como descubierta
    if (!openedLetters.includes(index)) {
        openedLetters.push(index);
    }

    // Mostrar el contenido de la carta
    letterMessageIcon.textContent = letter.icon;
    letterMessageTitle.textContent = letter.title;
    letterMessageText.textContent = letter.message;

    // Ocultar los sobres y mostrar el mensaje
    lettersGrid.classList.add("hidden");
    letterMessage.classList.remove("hidden");

    // Actualizar contador
    updateLettersProgress();

    // Marcar el sobre como abierto
    createLoveLetters();

}
// ======================================
// VOLVER A LOS SOBRES
// ======================================

closeLetterMessage.addEventListener("click", () => {

    letterMessage.classList.add("hidden");
    lettersGrid.classList.remove("hidden");

    createLoveLetters();

});
// ======================================
// ACTUALIZAR PROGRESO DE LAS CARTAS
// ======================================

function updateLettersProgress() {

    lettersCounter.textContent =
        `${openedLetters.length} de 5 cartitas descubiertas 💌`;

    if (openedLetters.length === loveLetters.length) {
        lettersFinal.classList.remove("hidden");
    } else {
        lettersFinal.classList.add("hidden");
    }

}
// ======================================
// REINICIAR LAS CARTAS DE AMOR
// ======================================

function resetLoveLetters() {

    openedLetters = [];

    lettersGrid.classList.remove("hidden");
    letterMessage.classList.add("hidden");
    lettersFinal.classList.add("hidden");

    letterMessageIcon.textContent = "💌";
    letterMessageTitle.textContent = "";
    letterMessageText.textContent = "";

    createLoveLetters();

}
let rouletteSpinning = false;
let rouletteRotation = 0;

const roulettePlans = [

    {
        icon: "🍿",
        title: "¡Noche de películas!",
        text: "Hoy tendremos una noche de películas, cobijita, abrazos y muchos besitos. ¡Tú eliges qué vemos!"
    },

    {
        icon: "🍦",
        title: "¡Vamos por un heladito!",
        text: "Una salida por algo delicioso, muchas risas y un paseo contigo. No necesito más para ser feliz."
    },

    {
        icon: "🌅",
        title: "¡Un atardecer juntos!",
        text: "Buscaremos un lugar bonito para ver el atardecer, abrazarnos y disfrutar de estar juntitos."
    },

    {
        icon: "💋",
        title: "¡Lluvia de besitos!",
        text: "Este premio vale por un montón de besitos, abrazos y todo el amor que tengo guardado para ti."
    },

    {
        icon: "🎮",
        title: "¡Tarde de juegos!",
        text: "Hoy toca jugar, reírnos, competir y descubrir quién es el mejor. Aunque contigo siempre gano porque te tengo a ti."
    },

    {
        icon: "🍳",
        title: "¡Cocinar juntos!",
        text: "Este plan consiste en cocinar juntos una deliciosa comida y compartir momentos especiales."
    }

];

// ======================================
// GIRAR LA RULETA
// ======================================

function spinLoveRoulette() {

    if (rouletteSpinning) return;

    rouletteSpinning = true;

    spinRoulette.disabled = true;
    spinRoulette.textContent = "¡BUSCANDO NUESTRO PLAN! 💜";

    rouletteResult.classList.add("hidden");

    // Elegir un plan al azar
    const winningIndex = Math.floor(
        Math.random() * roulettePlans.length
    );

    const selectedPlan = roulettePlans[winningIndex];

    // Cada sección ocupa 60 grados
    const sectionAngle = 360 / roulettePlans.length;

    // Calcular el centro de la sección ganadora
    const targetAngle = 360 - (
        winningIndex * sectionAngle + sectionAngle / 2
    );

    // Dar varias vueltas antes de detenerse
    const extraSpins = 360 * 5;

    rouletteRotation += extraSpins + targetAngle;

    rouletteWheel.style.transform =
        `rotate(${rouletteRotation}deg)`;

    // Mostrar el resultado cuando termine la animación
    setTimeout(() => {

        rouletteResultIcon.textContent = selectedPlan.icon;
        rouletteResultTitle.textContent = selectedPlan.title;
        rouletteResultText.textContent = selectedPlan.text;

        rouletteResult.classList.remove("hidden");

        spinRoulette.disabled = false;
        spinRoulette.textContent = "GIRAR OTRA VEZ 💜";

        rouletteSpinning = false;

    }, 5200);

}
// ======================================
// EVENTO DEL BOTÓN DE LA RULETA
// ======================================

spinRoulette.addEventListener("click", spinLoveRoulette);

let currentStoryChapter = 0;
let storyChoices = [];

const storyChapters = [

    {
        title: "Capítulo 1: Una nueva aventura 🌅",

        text: "Después de tantos momentos juntos, llegó el día de elegir una nueva aventura. ¿Qué te gustaría vivir conmigo?",

        options: [
            {
                text: "🏖️ Escaparnos a conocer un lugar mágico.",
                result: "Nuestra aventura comienza con maletas, sonrisas y muchos recuerdos por crear."
            },
            {
                text: "🍿 Una tarde de películas y abrazos.",
                result: "Nuestra aventura comienza en un lugar sencillo, pero perfecto porque estamos juntos."
            }
        ]
    },

    {
        title: "Capítulo 2: Un momento especial 💕",

        text: "La aventura continúa y llega un momento en el que solo importa demostrar cuánto nos queremos. ¿Qué eliges?",

        options: [
            {
                text: "🤗 Un abrazo que nunca termine.",
                result: "Nos abrazamos tan fuerte que por un instante parece que el mundo se detiene."
            },
            {
                text: "💋 Una lluvia de besitos.",
                result: "Entre risas y besitos, descubrimos que el cariño también se demuestra en los pequeños detalles."
            }
        ]
    },

    {
        title: "Capítulo 3: Nuestro futuro 🌙",

        text: "El tiempo pasa, pero seguimos eligiéndonos. Ahora debemos imaginar nuestro próximo capítulo. ¿Cuál sueñas conmigo?",

        options: [
            {
                text: "🏡 Una casita llena de recuerdos.",
                result: "Construimos un hogar donde cada rincón guarda una parte de nuestra historia con una familia unida."
            },
            {
                text: "✈️ Viajar juntos por el mundo.",
                result: "Recorremos lugares increíbles y descubrimos que nuestro mejor destino siempre es estar juntos."
            }
        ]
    }

];
// ======================================
// MOSTRAR CAPÍTULO DE LA HISTORIA
// ======================================

function renderStoryChapter() {

    const chapter = storyChapters[currentStoryChapter];

    storyChapterTitle.textContent = chapter.title;
    storyChapterText.textContent = chapter.text;

    storyFeedback.textContent = "";
    storyOptions.innerHTML = "";

    chapter.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "story-option";
        button.textContent = option.text;

        button.addEventListener("click", () => {
            selectStoryOption(index);
        });

        storyOptions.appendChild(button);

    });

}
// ======================================
// SELECCIONAR OPCIÓN DE LA HISTORIA
// ======================================

function selectStoryOption(index) {

    const chapter = storyChapters[currentStoryChapter];
    const selectedOption = chapter.options[index];

    // Guardar la decisión
    storyChoices.push(selectedOption.result);

    // Mostrar el resultado de la elección
    storyFeedback.textContent = selectedOption.result;

    // Desactivar los botones para evitar repetir la elección
    const buttons = storyOptions.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    // Pasar al siguiente capítulo
    setTimeout(() => {

        currentStoryChapter++;

        if (currentStoryChapter < storyChapters.length) {
            renderStoryChapter();
        } else {
            showStoryEnding();
        }

    }, 1800);

}
// ======================================
// FINAL DE NUESTRA HISTORIA
// ======================================

function showStoryEnding() {

    // Ocultar el libro de capítulos
    storyOptions.parentElement.classList.add("hidden");

    // Construir la historia con sus decisiones
    storyEndingText.innerHTML = storyChoices
        .map((choice, index) => {
            return `<p>${index + 1}. ${choice}</p>`;
        })
        .join("");

    // Mostrar el final
    storyEnding.classList.remove("hidden");

}
// ======================================
// REINICIAR NUESTRA HISTORIA
// ======================================

function resetStory() {

    currentStoryChapter = 0;
    storyChoices = [];

    // Mostrar nuevamente el libro
    storyOptions.parentElement.classList.remove("hidden");

    // Ocultar el desenlace anterior
    storyEnding.classList.add("hidden");

    // Limpiar el contenido anterior
    storyEndingText.innerHTML = "";

    // Mostrar el primer capítulo
    renderStoryChapter();

}
// ======================================
// MOSTRAR LAS PRUEBAS DE LA MISION
// ======================================

let missionCodeCompleted = false;

function renderMissionChallenge() {

    missionChallenges.innerHTML = "";

    // Si ya superó las tres primeras pruebas
    if (completedMissions.length === 3) {

        missionChallenges.innerHTML = `
            <div class="mission-question">

                <h4>PRUEBA 4: EL CODIGO FINAL 🔐</h4>

                <p>
                    Has llegado hasta aquí, mi coneja.
                    Ahora escribe la pelicula que nos representa.
                </p>

                <p><strong>PISTA: Azul y Rosa</strong></p>

                <input
                    type="text"
                    id="missionSecretCode"
                    placeholder="Escribe el código secreto..."
                    autocomplete="off"
                >

                <button class="mission-option" id="missionCodeButton">
                    ABRIR EL COFRE 💜
                </button>

                <p id="missionCodeFeedback" class="mission-feedback"></p>

            </div>
        `;

        document.getElementById("missionCodeButton")
            .addEventListener("click", checkMissionCode);

        return;
    }

    const index = completedMissions.length;
    const question = missionQuestions[index];

    const questionCard = document.createElement("div");

    questionCard.className = "mission-question";

    questionCard.innerHTML = `
        <h4>${question.title}</h4>

        <p>${question.question}</p>

        <div class="mission-options">
            ${question.options.map((option, optionIndex) => `
                <button
                    class="mission-option"
                    data-option="${optionIndex}">
                    ${option}
                </button>
            `).join("")}
        </div>

        <p class="mission-feedback" id="missionFeedback"></p>
    `;

    missionChallenges.appendChild(questionCard);

    questionCard.querySelectorAll(".mission-option").forEach(button => {

        button.addEventListener("click", () => {

            checkMissionAnswer(Number(button.dataset.option));

        });

    });

}

// ======================================
// COMPROBAR RESPUESTAS DE LAS PRUEBAS
// ======================================

function checkMissionAnswer(selectedAnswer) {

    const index = completedMissions.length;
    const question = missionQuestions[index];

    const feedback = document.getElementById("missionFeedback");

    const buttons = missionChallenges.querySelectorAll(".mission-option");

    // Evitar responder varias veces la misma pregunta
    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === question.answer) {

        completedMissions.push(index);

        feedback.textContent = question.feedback;
        feedback.style.color = "#39834b";

        buttons[selectedAnswer].classList.add("correct");

        updateMissionProgress();

        setTimeout(() => {
            renderMissionChallenge();
        }, 1400);

    } else {

        feedback.textContent = "¡Uy! Esa no era. Inténtalo otra vez, mi coneja. 💜";
        feedback.style.color = "#c05b75";

        buttons[selectedAnswer].classList.add("incorrect");

        setTimeout(() => {

            buttons.forEach(button => {
                button.disabled = false;
                button.classList.remove("incorrect");
            });

            feedback.textContent = "";

        }, 1200);

    }

}

// ======================================
// CODIGO SECRETO DEL TESORO
// ======================================

function checkMissionCode() {

    const input = document.getElementById("missionSecretCode");
    const feedback = document.getElementById("missionCodeFeedback");

    const secretCode = input.value
        .trim()
        .toUpperCase()
        .replace(/\s+/g, "");

    if (secretCode === "MONSTERINC") {

        missionCodeCompleted = true;

        feedback.textContent = "¡CÓDIGO CORRECTO! EL TESORO ES TUYO. 💜";
        feedback.style.color = "#39834b";

        input.disabled = true;

        document.getElementById("missionCodeButton").disabled = true;

        updateMissionProgress();

        setTimeout(() => {

            missionChallenges.classList.add("hidden");
            missionTreasure.classList.remove("hidden");

            treasureChest.textContent = "💝";

        }, 1200);

    } else {

        feedback.textContent = "Código incorrecto. ¡Tú puedes, mi coneja! 🐰";
        feedback.style.color = "#c05b75";

        input.value = "";
        input.focus();

    }

}

// ======================================
// ACTUALIZAR PROGRESO DE LA MISION
// ======================================

function updateMissionProgress() {

    let completed = completedMissions.length;

    if (missionCodeCompleted) {
        completed = 4;
    }

    missionProgress.textContent =
        `${completed} de 4 pruebas completadas`;

    missionProgressFill.style.width =
        `${(completed / 4) * 100}%`;

}

// ======================================
// REINICIAR LA MISION
// ======================================

function resetMission() {

    completedMissions = [];
    missionCodeCompleted = false;

    missionChallenges.classList.remove("hidden");
    missionTreasure.classList.add("hidden");

    treasureChest.textContent = "🎁";

    updateMissionProgress();

    renderMissionChallenge();

}

// ======================================
// INFORMACION DE LOS ELEMENTOS
// ======================================

const chemistryData = {
    Te: {
        name: "Teluro",
        number: "52",
        configuration: "(Kr) 4d¹⁰ 5s² 5p⁴",
        meaning: "Puede llegar a afectar el sistema nervioso.",
        message: "Así como este elemento tiene un efecto especial, tú llegaste a mi vida y la cambiaste de una manera que nunca imaginé. 💜"
    },

    Am: {
        name: "Americio",
        number: "95",
        configuration: "(Rn) 5f⁷ 6d⁰ 7s²",
        meaning: "Es MUY raro de encontrar.",
        message: "Y así eres tú para mí: alguien única, difícil de encontrar y que jamás quisiera perder. 🥰"
    },

    O: {
        name: "Oxígeno",
        number: "8",
        configuration: "1s² 2s² 2p⁴",
        meaning: "Es lo que nos mantiene con vida.",
        message: "Porque tú eres parte de mi felicidad, de mis días y de todas esas razones que tengo para sonreír. ❤️"
    }
};

let foundWords = [];
let selectedLetters = [];
let wordSearchMatrix = [];
let wordSearchTargets = [];

// ======================================
// PALABRAS ESCONDIDAS
// ======================================

const wordSearchList = [
    { word: "AMOR", display: "AMOR" },
    { word: "PRINCESA", display: "PRINCESA" },
    { word: "HELADO", display: "HELADO" },
    { word: "CONEJA", display: "CONEJA" },
    { word: "ADMV", display: "ADMV" },
    { word: "BOMBON", display: "BOMBON" },
    { word: "CARINO", display: "CARIÑO" },
    { word: "BESITOS", display: "BESITOS" },
    { word: "CORAZON", display: "CORAZÓN" },
    { word: "MININA", display: "MININA" }
];

// ======================================
// GENERAR SOPA DE LETRAS
// ======================================

function generateWordSearch() {
    const size = 10;

    wordSearchMatrix = Array.from(
        { length: size },
        () => Array(size).fill("")
    );

    wordSearchTargets = [];

    const directions = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
        [1, 1],
        [-1, -1],
        [1, -1],
        [-1, 1]
    ];

    wordSearchList.forEach(item => {
        let placed = false;

        for (let attempt = 0; attempt < 500 && !placed; attempt++) {
            const direction = directions[
                Math.floor(Math.random() * directions.length)
            ];

            const row = Math.floor(Math.random() * size);
            const col = Math.floor(Math.random() * size);

            const endRow = row + direction[0] * (item.word.length - 1);
            const endCol = col + direction[1] * (item.word.length - 1);

            if (
                endRow < 0 || endRow >= size ||
                endCol < 0 || endCol >= size
            ) {
                continue;
            }

            let canPlace = true;

            for (let i = 0; i < item.word.length; i++) {
                const r = row + direction[0] * i;
                const c = col + direction[1] * i;
                const current = wordSearchMatrix[r][c];

                if (current !== "" && current !== item.word[i]) {
                    canPlace = false;
                    break;
                }
            }

            if (canPlace) {
                const positions = [];

                for (let i = 0; i < item.word.length; i++) {
                    const r = row + direction[0] * i;
                    const c = col + direction[1] * i;

                    wordSearchMatrix[r][c] = item.word[i];
                    positions.push({ row: r, col: c });
                }

                wordSearchTargets.push({
                    word: item.word,
                    display: item.display,
                    positions
                });

                placed = true;
            }
        }
    });

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            if (wordSearchMatrix[row][col] === "") {
                wordSearchMatrix[row][col] =
                    "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[
                        Math.floor(Math.random() * 26)
                    ];
            }
        }
    }
}

// ======================================
// MOSTRAR CUADRICULA
// ======================================

function renderWordSearch() {
    wordSearchGrid.innerHTML = "";

    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 10; col++) {
            const button = document.createElement("button");

            button.className = "word-search-letter";
            button.textContent = wordSearchMatrix[row][col];
            button.dataset.row = row;
            button.dataset.col = col;
            button.type = "button";

            button.addEventListener("click", () => {
                selectWordLetter(row, col);
            });

            wordSearchGrid.appendChild(button);
        }
    }
}

// ======================================
// SELECCIONAR LETRAS
// ======================================

function selectWordLetter(row, col) {
    const position = { row, col };

    if (selectedLetters.length === 0) {
        selectedLetters.push(position);
        updateWordSelection();
        wordSearchMessage.textContent = "¡Ahora selecciona la última letra! 💜";
        return;
    }

    const first = selectedLetters[0];

    if (first.row === row && first.col === col) {
        selectedLetters = [];
        updateWordSelection();
        wordSearchMessage.textContent = "Selecciona la primera letra de una palabra.";
        return;
    }

    const rowDifference = row - first.row;
    const colDifference = col - first.col;

    const isStraight =
        rowDifference === 0 ||
        colDifference === 0 ||
        Math.abs(rowDifference) === Math.abs(colDifference);

    if (!isStraight) {
        selectedLetters = [position];
        updateWordSelection();
        wordSearchMessage.textContent = "¡Intenta formar una línea recta! 💕";
        return;
    }

    const rowStep = Math.sign(rowDifference);
    const colStep = Math.sign(colDifference);
    const distance = Math.max(
        Math.abs(rowDifference),
        Math.abs(colDifference)
    );

    selectedLetters = [];

    for (let i = 0; i <= distance; i++) {
        selectedLetters.push({
            row: first.row + rowStep * i,
            col: first.col + colStep * i
        });
    }

    checkSelectedWord();
}

// ======================================
// ACTUALIZAR SELECCION
// ======================================

function updateWordSelection() {
    document.querySelectorAll(".word-search-letter").forEach(button => {
        button.classList.remove("selected");

        const row = Number(button.dataset.row);
        const col = Number(button.dataset.col);

        if (
            selectedLetters.some(
                position => position.row === row && position.col === col
            ) &&
            !button.classList.contains("found")
        ) {
            button.classList.add("selected");
        }
    });
}

// ======================================
// COMPROBAR PALABRA ENCONTRADA
// ======================================

function checkSelectedWord() {
    const selectedWord = selectedLetters
        .map(position => wordSearchMatrix[position.row][position.col])
        .join("");

    const reversedWord = selectedWord.split("").reverse().join("");

    const matchedWord = wordSearchTargets.find(target =>
        target.word === selectedWord ||
        target.word === reversedWord
    );

    if (!matchedWord) {
        wordSearchMessage.textContent =
            "¡Esa no era! Sigue buscando, mi coneja. 💕";

        selectedLetters = [];
        updateWordSelection();
        return;
    }

    if (foundWords.includes(matchedWord.word)) {
        wordSearchMessage.textContent =
            "¡Esa palabra ya la habías encontrado! 💜";

        selectedLetters = [];
        updateWordSelection();
        return;
    }

    foundWords.push(matchedWord.word);

    matchedWord.positions.forEach(position => {
        const button = document.querySelector(
            `.word-search-letter[data-row="${position.row}"][data-col="${position.col}"]`
        );

        if (button) {
            button.classList.add("found");
        }
    });

    wordSearchMessage.textContent =
        `¡Encontraste ${matchedWord.display}! ¡Muy bien, mi coneja! 🥰`;

    selectedLetters = [];
    updateWordSelection();

    updateWordSearchProgress();
}

// ======================================
// ACTUALIZAR PROGRESO
// ======================================

function updateWordSearchProgress() {
    wordSearchCounter.textContent =
        `${foundWords.length} de ${wordSearchList.length} palabras encontradas`;

    wordSearchWords.innerHTML = "";

    wordSearchList.forEach(item => {
        const wordElement = document.createElement("span");

        wordElement.className = "word-search-word";
        wordElement.textContent = item.display;

        if (foundWords.includes(item.word)) {
            wordElement.classList.add("found");
        }

        wordSearchWords.appendChild(wordElement);
    });

    if (foundWords.length === wordSearchList.length) {
        wordSearchFinal.classList.remove("hidden");

        wordSearchMessage.textContent =
            "¡Lo lograste! Encontraste todas las palabras. 💜";

        wordSearchRestart.textContent = "🔄 Jugar otra vez";
    }
}

// ======================================
// INICIAR SOPA DE LETRAS
// ======================================

function startWordSearch() {
    foundWords = [];
    selectedLetters = [];

    wordSearchFinal.classList.add("hidden");

    wordSearchMessage.textContent =
        "¡Busca las palabras y selecciónalas! 💕";

    wordSearchRestart.textContent = "🔄 Jugar otra vez";

    generateWordSearch();
    renderWordSearch();
    updateWordSearchProgress();
}

wordSearchRestart.addEventListener("click", startWordSearch);

function startTreasureChest() {
    discoveredTreasures = [];

    treasureItems.innerHTML = "";
    treasureFinal.classList.add("hidden");

    treasureProgress.textContent =
        "Has descubierto 0 de 6 tesoros 💎";

    treasureGifts.forEach((gift, index) => {
        const giftBox = document.createElement("button");

        giftBox.className = "treasure-gift";
        giftBox.innerHTML = `
            <span class="treasure-icon">🪎</span>
            <span class="treasure-gift-title">Tesoro ${index + 1}</span>
        `;

        giftBox.addEventListener("click", () => {
            revealTreasure(index, giftBox);
        });

        treasureItems.appendChild(giftBox);
    });
}

function revealTreasure(index, giftBox) {
    if (discoveredTreasures.includes(index)) return;

    discoveredTreasures.push(index);

    const gift = treasureGifts[index];

    giftBox.classList.add("treasure-opened");
    giftBox.disabled = true;

    giftBox.innerHTML = `
        <span class="treasure-icon">${gift.icon}</span>
        <span class="treasure-gift-title">${gift.title}</span>
    `;

    const message = document.createElement("div");
    message.className = "treasure-message";

    message.innerHTML = `
        <h4>${gift.icon} ${gift.title}</h4>
        <p>${gift.message}</p>
    `;

    treasureItems.appendChild(message);

    treasureProgress.textContent =
        `Has descubierto ${discoveredTreasures.length} de 6 tesoros 💎`;

    if (discoveredTreasures.length === treasureGifts.length) {
        treasureFinal.classList.remove("hidden");
        treasureProgress.textContent =
            "¡Descubriste todos nuestros tesoros! 💜";
    }
}

 // Elementos del dia 13
const timeContainer = document.getElementById("timeContainer");
const timeChoices = document.getElementById("timeChoices");
const timeMessage = document.getElementById("timeMessage");
const timeFinal = document.getElementById("timeFinal");

// Estado de la maquina del tiempo
let currentTimeMoment = 0;
let discoveredMoments = [];

function startTimeMachine() {
    currentTimeMoment = 0;
    discoveredMoments = [];

    timeChoices.innerHTML = "";
    timeMessage.innerHTML = "";
    timeMessage.classList.add("hidden");
    timeFinal.classList.add("hidden");

    showTimeMoments();
}

function showTimeMoments() {
    timeChoices.innerHTML = "";

    timeMoments.forEach((moment, index) => {
        const button = document.createElement("button");

        button.className = "time-choice";
        button.textContent = moment.title;

        if (discoveredMoments.includes(index)) {
            button.classList.add("time-choice-opened");
            button.disabled = true;
            button.textContent += " ✓";
        }

        button.addEventListener("click", () => {
            revealTimeMoment(index);
        });

        timeChoices.appendChild(button);
    });
}

function revealTimeMoment(index) {
    if (discoveredMoments.includes(index)) return;

    discoveredMoments.push(index);

    const moment = timeMoments[index];

    timeMessage.classList.remove("hidden");

    timeMessage.innerHTML = `
        <div class="time-message-icon">💜</div>
        <h3>${moment.title}</h3>
        <p>${moment.message}</p>
    `;

    showTimeMoments();

    if (discoveredMoments.length === timeMoments.length) {
        timeFinal.classList.remove("hidden");
    }
}

 // Elementos del dia 12
const universeContainer = document.getElementById("universeContainer");
const universeStars = document.getElementById("universeStars");
const universeProgress = document.getElementById("universeProgress");
const universeFinal = document.getElementById("universeFinal");

// Estado del universo
let discoveredStars = 0;
let openedStars = [];

function startUniverse() {
    discoveredStars = 0;
    openedStars = [];

    universeStars.innerHTML = "";
    universeFinal.classList.add("hidden");

    universeProgress.classList.remove("hidden");
    universeProgress.textContent = "Has descubierto 0 de 8 estrellas ✨";

    universeMessages.forEach((message, index) => {
        const star = document.createElement("button");

        star.className = "universe-star";
        star.innerHTML = "✦";

        star.addEventListener("click", () => {
            if (openedStars.includes(index)) return;

            openedStars.push(index);
            discoveredStars++;

            star.classList.add("universe-star-opened");
            star.innerHTML = "✨";

            const messageBox = document.createElement("div");
            messageBox.className = "universe-message";
            messageBox.textContent = message;

            star.after(messageBox);

            universeProgress.textContent =
                `Has descubierto ${discoveredStars} de 8 estrellas ✨`;

            if (discoveredStars === universeMessages.length) {
                universeFinal.classList.remove("hidden");
                universeProgress.textContent =
                    "¡Descubriste todo nuestro universo! 💜";
            }
        });

        universeStars.appendChild(star);
    });
}

// Elementos del juego del dia 11
const guessContainer = document.getElementById("guessContainer");
const guessInstruction = document.getElementById("guessInstruction");
const guessProgress = document.getElementById("guessProgress");
const guessOptions = document.getElementById("guessOptions");
const guessFeedback = document.getElementById("guessFeedback");
const guessFinal = document.getElementById("guessFinal");

// Estado del juego
let currentGuessQuestion = 0;
let guessScore = 0;
let guessAnswered = false;

function startGuessGame() {
    currentGuessQuestion = 0;
    guessScore = 0;
    guessAnswered = false;

    guessFinal.classList.add("hidden");
    guessInstruction.classList.remove("hidden");
    guessOptions.classList.remove("hidden");
    guessProgress.classList.remove("hidden");
    guessFeedback.textContent = "";

    showGuessQuestion();
}

function showGuessQuestion() {
    const question = guessQuestions[currentGuessQuestion];

    guessAnswered = false;
    guessInstruction.textContent = question.question;

    guessProgress.textContent =
        `PREGUNTA ${currentGuessQuestion + 1} DE ${guessQuestions.length}`;

    guessOptions.innerHTML = "";
    guessFeedback.textContent = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "guess-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkGuessAnswer(index, button);
        });

        guessOptions.appendChild(button);
    });
}

function checkGuessAnswer(selectedIndex, selectedButton) {
    if (guessAnswered) return;

    guessAnswered = true;

    const question = guessQuestions[currentGuessQuestion];
    const buttons = guessOptions.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("guess-correct");
        }
    });

    if (selectedIndex === question.correct) {
        guessScore++;
        guessFeedback.textContent = "¡Así es, mi coneja! Me conoces muy bien. 💜";
    } else {
        guessFeedback.textContent =
            "¡Casi! Esa era mi respuesta. Ahora ya sabes un poquito más de mí. ";

        selectedButton.classList.add("guess-incorrect");
    }

    const nextButton = document.createElement("button");

    nextButton.className = "guess-next";
    nextButton.textContent =
        currentGuessQuestion === guessQuestions.length - 1
            ? "VER RESULTADO ♡"
            : "SIGUIENTE ♡";

    nextButton.addEventListener("click", () => {
        currentGuessQuestion++;

        if (currentGuessQuestion < guessQuestions.length) {
            showGuessQuestion();
        } else {
            showGuessResult();
        }
    });

    guessOptions.appendChild(nextButton);
}

function showGuessResult() {
    guessInstruction.classList.add("hidden");
    guessOptions.classList.add("hidden");
    guessProgress.classList.add("hidden");
    guessFeedback.textContent = "";

    guessFinal.classList.remove("hidden");

    guessFinal.innerHTML = `
        <div class="guess-final-icon">💜</div>
        <h3>¡Terminaste, mi coneja!</h3>
        <p>Acertaste:</p>
        <strong>${guessScore} de ${guessQuestions.length}</strong>
        <p>
            No importa cuántas respuestas acertaste.
            Lo bonito es seguir descubriéndonos cada día.
            Te amo muchísimo. ♡
        </p>
        <button id="guessRestart">VOLVER A JUGAR ♡</button>
    `;

    document.getElementById("guessRestart")
        .addEventListener("click", startGuessGame);
}

// Elementos del dia 10
const dateContainer = document.getElementById("dateContainer");
const dateInstruction = document.getElementById("dateInstruction");
const dateChoices = document.getElementById("dateChoices");
const dateProgress = document.getElementById("dateProgress");
const dateFinal = document.getElementById("dateFinal");

// Control de la aventura
let currentDateQuestion = 0;
let dateSelections = [];

function startDateAdventure() {
    currentDateQuestion = 0;
    dateSelections = [];

    dateFinal.classList.add("hidden");
    dateChoices.classList.remove("hidden");
    dateInstruction.classList.remove("hidden");
    dateProgress.classList.remove("hidden");

    showDateQuestion();
}

function showDateQuestion() {
    const question = dateQuestions[currentDateQuestion];

    dateInstruction.textContent = question.question;

    dateProgress.textContent =
        `DECISIÓN ${currentDateQuestion + 1} DE ${dateQuestions.length}`;

    dateChoices.innerHTML = "";

    question.options.forEach((option) => {
        const button = document.createElement("button");

        button.className = "date-choice";
        button.textContent = option.text;

        button.addEventListener("click", () => {
            dateSelections.push(option.value);
            currentDateQuestion++;

            if (currentDateQuestion < dateQuestions.length) {
                showDateQuestion();
            } else {
                showDateInvitation();
            }
        });

        dateChoices.appendChild(button);
    });
}

function showDateInvitation() {
    dateInstruction.classList.add("hidden");
    dateChoices.classList.add("hidden");
    dateProgress.classList.add("hidden");

    dateFinal.classList.remove("hidden");

    dateFinal.innerHTML = `
        <div class="date-final-icon">💌</div>

        <p class="date-final-label">NUESTRA CITA PERFECTA</p>

        <h3>Una cita hecha por ti y para ti ♡</h3>

        <div class="date-summary">
            <p>🌙 <strong>Nuestro lugar:</strong><br>${dateSelections[0]}</p>
            <p>🍓 <strong>Algo para compartir:</strong><br>${dateSelections[1]}</p>
            <p>💕 <strong>Nuestro plan:</strong><br>${dateSelections[2]}</p>
        </div>

        <p class="date-love-message">
            Mi coneja, ahora solo falta hacer realidad esta cita.
            Quiero seguir creando recuerdos hermosos contigo.
            ¿Aceptas esta invitación? 💜
        </p>

        <button id="acceptDateButton" class="date-accept-button">
            ¡SÍ, ACEPTO! 💜
        </button>

        <p id="dateAcceptedMessage" class="date-accepted-message hidden">
            ¡YUPIII! Tenemos una cita pendiente. Te amo, mi coneja. 🥰
        </p>

        <button id="dateRestartButton" class="date-restart-button">
            VOLVER A ELEGIR ♡
        </button>
    `;

    document.getElementById("acceptDateButton").addEventListener("click", () => {
        document.getElementById("dateAcceptedMessage").classList.remove("hidden");
        document.getElementById("acceptDateButton").classList.add("hidden");
    });

    document.getElementById("dateRestartButton").addEventListener("click", startDateAdventure);
}

// Elementos del jardin del dia 9
const gardenContainer = document.getElementById("gardenContainer");
const gardenFlowers = document.getElementById("gardenFlowers");
const gardenProgress = document.getElementById("gardenProgress");
const gardenFinal = document.getElementById("gardenFinal");

// Control de flores descubiertas
let discoveredFlowers = 0;
let openedFlowers = [];

function startGarden() {
    discoveredFlowers = 0;
    openedFlowers = [];

    gardenFlowers.innerHTML = "";
    gardenFinal.classList.add("hidden");

    gardenProgress.textContent = "Has descubierto 0 de 6 girasoles 🌻";

    gardenMessages.forEach((message, index) => {
        const flowerItem = document.createElement("div");
        flowerItem.className = "garden-flower-item";

        const flowerButton = document.createElement("button");
        flowerButton.className = "garden-flower";
        flowerButton.textContent = "🐮";
        flowerButton.setAttribute("aria-label", `Abrir girasol ${index + 1}`);

        const messageBox = document.createElement("p");
        messageBox.className = "garden-message hidden";
        messageBox.textContent = message;

        flowerButton.addEventListener("click", () => {
            if (openedFlowers.includes(index)) return;

            openedFlowers.push(index);
            discoveredFlowers++;

            flowerButton.classList.add("bloomed");
            flowerButton.textContent = "🌻";
            messageBox.classList.remove("hidden");

            gardenProgress.textContent =
                `Has descubierto ${discoveredFlowers} de 6 girasoles 🌻`;

            if (discoveredFlowers === gardenMessages.length) {
                gardenFinal.classList.remove("hidden");
            }
        });

        flowerItem.appendChild(flowerButton);
        flowerItem.appendChild(messageBox);

        gardenFlowers.appendChild(flowerItem);
    });
}

// Elementos del juego del día 8
const loveQuizContainer = document.getElementById("loveQuizContainer");
const loveQuizProgress = document.getElementById("loveQuizProgress");
const loveQuizProgressBar = document.getElementById("loveQuizProgressBar");
const loveQuizQuestion = document.getElementById("loveQuizQuestion");
const loveQuizOptions = document.getElementById("loveQuizOptions");
const loveQuizFeedback = document.getElementById("loveQuizFeedback");
const loveQuizNext = document.getElementById("loveQuizNext");
const loveQuizFinal = document.getElementById("loveQuizFinal");

// Estado del juego
let currentLoveQuestion = 0;
let loveQuizScore = 0;
let loveQuizAnswered = false;

function startLoveQuiz() {
    currentLoveQuestion = 0;
    loveQuizScore = 0;
    loveQuizAnswered = false;

    loveQuizFinal.classList.add("hidden");
    loveQuizQuestion.classList.remove("hidden");
    loveQuizOptions.classList.remove("hidden");
    loveQuizFeedback.textContent = "";
    loveQuizNext.classList.add("hidden");

    showLoveQuestion();
}

function showLoveQuestion() {
    const question = loveQuizQuestions[currentLoveQuestion];

    loveQuizAnswered = false;

    loveQuizProgress.textContent =
        `Pregunta ${currentLoveQuestion + 1} de ${loveQuizQuestions.length}`;

    loveQuizProgressBar.style.width =
        `${((currentLoveQuestion + 1) / loveQuizQuestions.length) * 100}%`;

    loveQuizQuestion.textContent = question.question;
    loveQuizOptions.innerHTML = "";
    loveQuizFeedback.textContent = "";
    loveQuizNext.classList.add("hidden");

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "love-quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkLoveAnswer(index, button);
        });

        loveQuizOptions.appendChild(button);
    });
}

function checkLoveAnswer(selectedIndex, selectedButton) {
    if (loveQuizAnswered) return;

    loveQuizAnswered = true;

    const question = loveQuizQuestions[currentLoveQuestion];
    const buttons = loveQuizOptions.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === question.correct) {
        loveQuizScore++;
        loveQuizFeedback.textContent = "¡Muy bien, mi coneja! 💜";
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("incorrect");
        loveQuizFeedback.textContent =
            "¡Casi! No importa, lo bonito es jugar juntos. 💕";
    }

    loveQuizNext.classList.remove("hidden");
}

function nextLoveQuestion() {
    currentLoveQuestion++;

    if (currentLoveQuestion < loveQuizQuestions.length) {
        showLoveQuestion();
    } else {
        showLoveQuizResult();
    }
}

function showLoveQuizResult() {
    loveQuizQuestion.classList.add("hidden");
    loveQuizOptions.classList.add("hidden");
    loveQuizFeedback.textContent = "";
    loveQuizNext.classList.add("hidden");
    loveQuizProgress.textContent = "¡Juego terminado! 💜";
    loveQuizProgressBar.style.width = "100%";

    loveQuizFinal.classList.remove("hidden");

    loveQuizFinal.innerHTML = `
        <div class="love-quiz-result-icon">💜</div>
        <h3>¡Lo lograste, mi coneja!</h3>
        <p>Tu puntuación fue:</p>
        <strong>${loveQuizScore} de ${loveQuizQuestions.length}</strong>
        <p>Pero mi respuesta favorita siempre serás tú. ♡</p>
        <button id="loveQuizRestart">VOLVER A JUGAR ♡</button>
    `;

    document.getElementById("loveQuizRestart").addEventListener("click", startLoveQuiz);
}

loveQuizNext.addEventListener("click", nextLoveQuestion);

// Crear los siete corazones
function startReasonsGame() {

    discoveredReasons = 0;

    reasonsGrid.innerHTML = "";
    reasonsFinal.classList.add("hidden");

    reasonsProgress.textContent =
        "Has descubierto 0 de 7 razones 💜";

    loveReasons.forEach((reason, index) => {

        const item = document.createElement("div");
        item.classList.add("reason-item");

        const heart = document.createElement("button");

        heart.classList.add("reason-heart");
        heart.textContent = "♡";

        heart.addEventListener("click", () => {

            if (heart.classList.contains("discovered")) return;

            heart.classList.add("discovered");
            heart.textContent = "💜";

            const message = document.createElement("p");
            message.classList.add("reason-message");
            message.textContent = reason;

            item.appendChild(message);

            discoveredReasons++;

            reasonsProgress.textContent =
                `Has descubierto ${discoveredReasons} de 7 razones 💜`;

            if (discoveredReasons === 7) {
                reasonsFinal.classList.remove("hidden");
            }

        });

        item.appendChild(heart);
        reasonsGrid.appendChild(item);

    });
}
let memoryFirstCard = null;
let memorySecondCard = null;
let memoryLocked = false;
let memoryMoveCount = 0;
let memoryPairCount = 0;
// Tarjetas del juego de memoria
const memoryCards = [
    "💜", "💜",
    "🐮", "🐮",
    "😽", "😽",
    "🐰", "🐰",
    "🌻", "🌻",
    "🧸", "🧸"
];
// Crear y mezclar las tarjetas
function startMemoryGame() {

    memoryFirstCard = null;
    memorySecondCard = null;
    memoryLocked = false;
    memoryMoveCount = 0;
    memoryPairCount = 0;

    memoryMoves.textContent = "0";
    memoryPairs.textContent = "0";
    memoryResult.classList.add("hidden");

    memoryBoard.innerHTML = "";

    const shuffledCards = [...memoryCards]
        .sort(() => Math.random() - 0.5);

    shuffledCards.forEach((symbol, index) => {

        const card = document.createElement("button");

        card.classList.add("memory-card");
        card.textContent = "?";
        card.dataset.symbol = symbol;
        card.dataset.index = index;

        card.addEventListener("click", () => {
            flipMemoryCard(card);
        });

        memoryBoard.appendChild(card);
    });
}
// Voltear una tarjeta
function flipMemoryCard(card) {

    if (memoryLocked) return;
    if (card.classList.contains("flipped")) return;
    if (card.classList.contains("matched")) return;

    card.textContent = card.dataset.symbol;
    card.classList.add("flipped");

    if (!memoryFirstCard) {
        memoryFirstCard = card;
        return;
    }

    memorySecondCard = card;
    memoryMoveCount++;

    memoryMoves.textContent = memoryMoveCount;

    // Comprobar si las tarjetas son iguales
    if (memoryFirstCard.dataset.symbol === memorySecondCard.dataset.symbol) {

        memoryFirstCard.classList.add("matched");
        memorySecondCard.classList.add("matched");

        memoryPairCount++;
        memoryPairs.textContent = memoryPairCount;

        memoryFirstCard = null;
        memorySecondCard = null;

        // Comprobar si encontró todas las parejas
        if (memoryPairCount === memoryCards.length / 2) {

            memoryFinalMoves.textContent =
                `Lo lograste en ${memoryMoveCount} movimientos. 💜`;

            memoryResult.classList.remove("hidden");
        }

    } else {

        memoryLocked = true;

        setTimeout(() => {

            memoryFirstCard.textContent = "?";
            memorySecondCard.textContent = "?";

            memoryFirstCard.classList.remove("flipped");
            memorySecondCard.classList.remove("flipped");

            memoryFirstCard = null;
            memorySecondCard = null;

            memoryLocked = false;

        }, 1000);
    }
}
// Reiniciar el juego de memoria
restartMemoryButton.addEventListener("click", () => {
    startMemoryGame();
});
// Acción para reclamar el cupón
claimCouponButton.addEventListener("click", () => {
    couponMessage.classList.remove("hidden");
    claimCouponButton.textContent = "¡CUPÓN RECLAMADO! 💜";
    claimCouponButton.disabled = true;
});
// Botón para revelar el recuerdo
const revealPhotoButton = document.getElementById("revealPhotoButton");
const photoFrame = document.getElementById("photoFrame");

// Acción para revelar la fotografía
revealPhotoButton.addEventListener("click", () => {
    photoFrame.classList.remove("hidden");
    revealPhotoButton.classList.add("hidden");
});
// ======================================
// ESTRELLAS ANIMADAS
// ======================================

function createStars() {

    for (let i = 0; i < 65; i++) {

        const star = document.createElement("span");

        star.classList.add("star");
        star.innerHTML = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.fontSize = (Math.random() * 12 + 5) + "px";
        star.style.animationDelay = Math.random() * 3 + "s";

        starsContainer.appendChild(star);
    }
}

createStars();

// ======================================
// CONTROL DE FECHAS
// ======================================

function getAvailableDay() {

    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth();
    const day = today.getDate();

    // El calendario pertenece a diciembre de 2026.
    // CONFIGURACIÓN TEMPORAL: actualmente devuelve 24 antes de diciembre
    // para permitir probar todas las puertas. Ajustar a 0 al publicar.

    if (year < 2026 || (year === 2026 && month < 11)) {
        return 0;
    }

    if (year === 2026 && month === 11) {
        return Math.min(day, 24);
    }

    return 24;
}

// ======================================
// SORPRESAS
// ======================================

const surprises = [

    {
        title: "Una carta para ti",
        icon: "💌",
        description: "Mi niña, hoy quiero recordarte lo especial que eres para mí. Este pequeño calendario es una forma de regalarte un poquito de mi amor cada día."
    },

    {
        title: "Un recuerdo especial",
        icon: "📸",
        description: "Hoy tenemos un pequeño reto: descubrir una fotografía que guarda un recuerdo muy bonito de nosotros."
    },

    {
        title: "Nuestra canción",
        icon: "🎵",
        description: "Hoy quiero compartir contigo una canción que tiene un gran significado para nosotros."
    },

    {
        title: "Un cupón para ti",
        icon: "🎟️",
        description: "Este cupón es válido por una cita romántica organizada por mí. ¡Tú eliges el día!"
    },

    {
        title: "¿Cuánto nos conocemos?",
        icon: "💕",
        description: "Hoy tenemos un juego de preguntas. ¡Quiero ver cuánto recuerdas!"
    },

    {
        title: "Encuentra las parejas",
        icon: "🎮",
        description: "Hoy tenemos un pequeño juego de memoria. ¡Encuentra todas las parejas!"
    },

    {
        title: "siete razones",
        icon: "❤️",
        description: "Hoy tengo siete razones para recordarte lo maravillosa que eres."
    },

    {
        title: "Lo mas bonito de nosotros",
        icon: "💜",
        description: "Hoy vamos a recordar lo mas bonito de nuestra historia juntos."
    },

    {
        title: "Jardin de girasoles",
        icon: "🌻",
        description: "Hoy vamos a explorar el jardín de girasoles que representa nuestro amor."
    },

    {
        title: "Cita perfecta",
        icon: "👩‍❤️‍💋‍👨",
        description: "Hoy tendrás que tomar decisiones para crear nuestra cita perfecta. ¡Tu eliges!"
    },

    {
        title: "Que pienso de ti",
        icon: "💜",
        description: "Siempre pienso en ti y en lo especial que eres para mí."
    },

    {
        title: "Nuestro universo",
        icon: "🌌",
        description: "Hoy vamos a explorar el universo de nuestros pensamientos y sentimientos."
    },

    {
        title: "Una maquina del tiempo",
        icon: "⏳",
        description: "Hoy vamos a viajar en el tiempo para recordar nuestros momentos más preciados."
    },

    {
        title: "Un tesoro escondido",
        icon: "🪎",
        description: "Estas a punto de descubrir un tesoro que solo tu conocerás."
    },

    {
        title: "Una linda vaquita",
        icon: "🐮",
        description: "Te presento a nuestra pequeña vaquita que representa nuestro amor."
    },

    {
        title: "Una sopa de letras",
        icon: "🎲",
        description: "Hoy vamos a jugar con letras para encontrar palabras relacionadas con nuestra historia."
    },

    {
        title: "Una quimica especial",
        icon: "🧪",
        description: "Hoy vamos a descubrir la química especial que tenemos entre nosotros."
    },

    {
        title: "Rasca y gana",
        icon: "🎟️",
        description: "Hoy vamos a jugar a rasca y gana con un premio especial."
    },

    {
        title: "Una gran misión",
        icon: "🔐",
        description: "Hoy tenemos una misión especial que consiste en descubrir la llave secreta."
    },

    {
        title: "Una historia para recordar",
        icon: "📖",
        description: "Una historia de amor que vas a crear tu."
    },

    {
        title: "Una ruleta de la fortuna",
        icon: "🎡",
        description: "Hoy vamos a girar la ruleta de la fortuna para descubrir una sorpresa especial."
    },

    {
        title: "Leelo cuando",
        icon: "💞",
        description: "Hoy te dejo un mensaje especial que solo leerás en el momento adecuado."
    },

    {
        title: "Un museo de recuerdos",
        icon: "🏛️",
        description: "Un museo lleno de recuerdos que hemos creado juntos. Cada carta es un pedacito de nuestra historia."
    },

    {
        title: "Feliz Navidad, mi coneja",
        icon: "🎄",
        description: "Llegamos al final de nuestro calendario. Pero mi cariño por ti no termina aquí. Gracias por hacer parte de mi vida. Te amo, mi coneja. 💜"
    }

];

// ======================================
// JUEGO DE PREGUNTAS - DÍA 5
// ======================================

const quizQuestions = [
    {
        question: "¿Qué es lo que más disfruto hacer contigo?",
        answers: [
            "Ver películas",
            "Viajar juntos",
            "Comer juntos",
            "Todas las anteriores"
        ],
        correct: 3
    },
    {
        question: "¿Qué es lo más importante en nuestra relación?",
        answers: [
            "La confianza",
            "Todas las anteriores",
            "El amor",
            "El respeto"
        ],
        correct: 1
    },
    {
        question: "¿Qué plan prefiero compartir contigo?",
        answers: [
            "Cualquiera si estoy contigo",
            "Arruncharnos y ver películas",
            "Un viaje juntos",
            "Una cita romántica"
        ],
        correct: 0
    },
    {
        question: "¿Qué me hace más feliz?",
        answers: [
            "Verte sonreír",
            "Abrazarte y darte pikitos",
            "Todo lo anterior",
            "Compartir contigo"
        ],
        correct: 2
    },
    {
        question: "¿Qué deseo para nuestro futuro?",
        answers: [
            "Viajar por todo el mundo juntos",
            "Cumplir nuestros sueños y metas",
            "Casarnos y formar una familia",
            "Todas las anteriores"
        ],
        correct: 3
    }
];

let currentQuestion = 0;
let quizScore = 0;
let quizAnswered = false;


function startQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    showQuestion();
}

function showQuestion() {
    quizAnswered = false;

    const question = quizQuestions[currentQuestion];

    quizProgress.textContent =
        `Pregunta ${currentQuestion + 1} de ${quizQuestions.length}`;

    quizQuestion.textContent = question.question;
    quizAnswers.innerHTML = "";
    quizFeedback.textContent = "";

    nextQuestionButton.classList.add("hidden");
    quizResult.classList.add("hidden");

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.classList.add("quiz-answer");
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        quizAnswers.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    if (quizAnswered) return;

    quizAnswered = true;

    const question = quizQuestions[currentQuestion];
    const buttons = quizAnswers.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct-answer");
        } else if (index === selectedIndex) {
            button.classList.add("wrong-answer");
        }
    });

    if (selectedIndex === question.correct) {
        quizScore++;
        quizFeedback.textContent = "¡Muy bien, mi princesa! 💜";
    } else {
        quizFeedback.textContent =
            "¡Casi! No importa, lo bonito es seguir aprendiendo juntos.";
    }

    nextQuestionButton.classList.remove("hidden");

    if (currentQuestion === quizQuestions.length - 1) {
        nextQuestionButton.textContent = "VER MI RESULTADO ♡";
    } else {
        nextQuestionButton.textContent = "SIGUIENTE PREGUNTA ♡";
    }
}

function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    quizQuestion.classList.add("hidden");
    quizProgress.classList.add("hidden");
    quizAnswers.classList.add("hidden");
    quizFeedback.classList.add("hidden");
    nextQuestionButton.classList.add("hidden");

    quizResult.classList.remove("hidden");

    quizScoreText.textContent = `Obtuviste ${quizScore} de ${quizQuestions.length} respuestas correctas. 💜`;
}

function quizScoreValue() {
    return quizScore;
}

function resetQuizDisplay() {
    quizQuestion.classList.remove("hidden");
    quizProgress.classList.remove("hidden");
    quizAnswers.classList.remove("hidden");
    quizFeedback.classList.remove("hidden");
    startQuiz();
}

nextQuestionButton.addEventListener("click", nextQuestion);
restartQuizButton.addEventListener("click", resetQuizDisplay);


// ======================================
// SORPRESAS DESCUBIERTAS
// ======================================

let openedDays = JSON.parse(
    localStorage.getItem("conejaOpenedDays") || "[]"
);

// ======================================
// ACTUALIZAR PROGRESO
// ======================================

function updateProgress() {

    const count = openedDays.length;

    document.getElementById("progressBar").style.width =
        (count / 24 * 100) + "%";

    document.getElementById("progressText").textContent =
        `${count} de 24 sorpresas descubiertas`;

}

// ======================================
// CREAR CALENDARIO
// ======================================

function createCalendar() {

    calendarGrid.innerHTML = "";

    const availableDay = getAvailableDay();

    for (let day = 1; day <= 24; day++) {

        const door = document.createElement("button");

        door.classList.add("door");

        const unlocked = day <= availableDay;
        const opened = openedDays.includes(day);

        door.innerHTML = `
            <span class="door-number">${day}</span>
            <span class="door-icon">
                ${opened ? "💜" : unlocked ? "✧" : "🔒"}
            </span>
        `;

        if (unlocked) {

            door.classList.add(opened ? "opened" : "unlocked");

            door.disabled = false;

            door.addEventListener("click", () => {
                openSurprise(day);
            });

        } else {

            door.classList.add("locked");
            door.disabled = true;

        }

        calendarGrid.appendChild(door);

    }

    updateProgress();

}

// ======================================
// FUNCIONES DE NUESTRA VAQUITA 🐮
// ======================================

function updateCowStats() {

    cowHungerBar.style.width = cowHunger + "%";
    cowHappinessBar.style.width = cowHappiness + "%";
    cowEnergyBar.style.width = cowEnergy + "%";

}

function feedCow() {

    if (cowHunger >= 100) {
        cowMessage.textContent = "¡Estoy llenita! Gracias, mami. 🥰";
        return;
    }

    cowHunger = Math.min(100, cowHunger + 25);
    cowHappiness = Math.min(100, cowHappiness + 5);

    cowMessage.textContent = "¡Muuuuchas gracias! ¡Qué rico pastico! 🌿💗";
    cowCharacter.textContent = "🐮";

    updateCowStats();

}

function petCow() {

    cowHappiness = Math.min(100, cowHappiness + 15);

    cowMessage.textContent = "¡Muuuuu! Me encantan tus cariñitos mami. 💗";
    cowCharacter.textContent = "🥰";

    updateCowStats();

}

function playCow() {

    if (cowEnergy < 20) {
        cowMessage.textContent = "Estoy un poquito cansada. ¿Me dejas dormir? 💤";
        return;
    }

    cowEnergy = Math.max(0, cowEnergy - 20);
    cowHappiness = Math.min(100, cowHappiness + 20);
    cowHunger = Math.max(0, cowHunger - 10);

    cowMessage.textContent = "¡Muuuu! ¡Me encanta jugar contigo mami! 🎾";
    cowCharacter.textContent = "🐮";

    updateCowStats();

}

function sleepCow() {

    cowEnergy = 100;

    cowMessage.textContent = "Zzz... Gracias por cuidarme, mami. 💤💜";
    cowCharacter.textContent = "😴";

    updateCowStats();

}

// ======================================
// MOSTRAR INFORMACION DE CADA ELEMENTO
// ======================================

function showChemistryElement(symbol) {

    const element = chemistryData[symbol];

    chemistryElementName.textContent =
        `${element.name} (${symbol})`;

    chemistryElementDetails.innerHTML = `
        <p><strong>Número atómico:</strong> ${element.number}</p>

        <p><strong>Configuración electrónica:</strong>
        ${element.configuration}</p>

        <p><strong>En nuestra imagen significaba:</strong>
        ${element.meaning}</p>

        <p class="chemistry-romantic-message">
            ${element.message}
        </p>
    `;

    chemistryInfo.classList.remove("hidden");

    if (!discoveredElements.includes(symbol)) {
        discoveredElements.push(symbol);
    }

    const selectedButton = document.querySelector(
        `.chemistry-element[data-element="${symbol}"]`
    );

    selectedButton.classList.add("discovered");

    if (discoveredElements.length === 3) {
        chemistryMix.classList.remove("hidden");
    }
}

// ======================================
// INTERACCIONES DEL LABORATORIO
// ======================================

// Botón para comenzar el experimento
chemistryStart.addEventListener("click", () => {
    chemistryStart.classList.add("hidden");
    chemistryElements.classList.remove("hidden");
});

// Detectar cuando se toca cada elemento
document.querySelectorAll(".chemistry-element").forEach(button => {

    button.addEventListener("click", () => {

        const symbol = button.dataset.element;

        showChemistryElement(symbol);

    });

});

// ======================================
// MEZCLAR LOS ELEMENTOS: TE AMO
// ======================================

chemistryMix.addEventListener("click", () => {

    if (discoveredElements.length !== 3) {
        return;
    }

    chemistryElements.classList.add("hidden");
    chemistryResult.classList.remove("hidden");

});

// ======================================
// REINICIAR EXPERIMENTO
// ======================================

function resetChemistry() {

    discoveredElements = [];

    chemistryStart.classList.remove("hidden");
    chemistryElements.classList.add("hidden");
    chemistryInfo.classList.add("hidden");
    chemistryMix.classList.add("hidden");
    chemistryResult.classList.add("hidden");

    document.querySelectorAll(".chemistry-element").forEach(button => {
        button.classList.remove("discovered");
    });

    chemistryElementName.textContent = "";
    chemistryElementDetails.innerHTML = "";

}

// ======================================
// CREAR TARJETAS RASCABLES
// ======================================

function createScratchCards() {

    scratchGrid.innerHTML = "";
    scratchRevealed = [];

    scratchCounter.textContent = "0";
    scratchFinal.classList.add("hidden");

    scratchSurprises.forEach((surprise, index) => {

        const card = document.createElement("div");

        card.className = "scratch-item";

        card.innerHTML = `
            <div class="scratch-message">

                <span>${surprise.icon}</span>

                <strong>${surprise.title}</strong>

                <p>${surprise.message}</p>

            </div>

            <canvas class="scratch-canvas"
                    data-index="${index}">
            </canvas>
        `;

        scratchGrid.appendChild(card);

    });

    setupScratchCanvas();

}

// ======================================
// EFECTO DE RASPADO CON MOUSE Y DEDO
// ======================================

function setupScratchCanvas() {

    const canvases = document.querySelectorAll(".scratch-canvas");

    canvases.forEach(canvas => {

        const ctx = canvas.getContext("2d");

        const card = canvas.parentElement;

        let isScratching = false;

        function prepareCanvas() {

            const rect = card.getBoundingClientRect();

            const width = rect.width;
            const height = rect.height;

            const dpr = window.devicePixelRatio || 1;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            canvas.style.width = width + "px";
            canvas.style.height = height + "px";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const gradient = ctx.createLinearGradient(0, 0, width, height);

            gradient.addColorStop(0, "#c9a4f5");
            gradient.addColorStop(0.5, "#a77be8");
            gradient.addColorStop(1, "#e2c7ff");

            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 15px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.fillText("RASCA AQUÍ ✨", width / 2, height / 2);

        }

        prepareCanvas();

        function scratch(event) {

            if (!isScratching) return;

            const rect = canvas.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            ctx.globalCompositeOperation = "destination-out";
            ctx.beginPath();
            ctx.arc(x, y, 19, 0, Math.PI * 2);
            ctx.fill();

        }

        canvas.addEventListener("pointerdown", event => {

            isScratching = true;
            canvas.setPointerCapture(event.pointerId);

            scratch(event);

        });

        canvas.addEventListener("pointermove", scratch);

        
        canvas.addEventListener("pointercancel", () => {

            isScratching = false;

            checkScratchProgress();

        });


        
        canvas.addEventListener("pointerup", () => {

            isScratching = false;

            checkScratchProgress();

        });


    });

}

// ======================================
// DETECTAR TARJETAS DESCUBIERTAS
// ======================================

function checkScratchProgress() {

    const canvases = document.querySelectorAll(".scratch-canvas");

    canvases.forEach(canvas => {

        const index = Number(canvas.dataset.index);

        if (scratchRevealed.includes(index)) return;

        const ctx = canvas.getContext("2d");

        const imageData = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        );

        let transparentPixels = 0;

        for (let i = 3; i < imageData.data.length; i += 4) {

            if (imageData.data[i] < 50) {
                transparentPixels++;
            }

        }

        const percentage =
            transparentPixels / (canvas.width * canvas.height);

        // Descubrir cuando se haya raspado el 45%
        if (percentage >= 0.45) {

            scratchRevealed.push(index);

            canvas.parentElement.classList.add("revealed");

            scratchCounter.textContent = scratchRevealed.length;

        }

    });

    // Mostrar dedicatoria al descubrir las seis
    if (scratchRevealed.length === 6) {

        scratchFinal.classList.remove("hidden");

    }

}

// ======================================
// ABRIR UNA SORPRESA
// ======================================

function openSurprise(day) {

    if (day > getAvailableDay()) {
        return;
    }

    const surprise = surprises[day - 1];

    modalDay.textContent = `DÍA ${day}`;

    modalTitle.textContent = surprise.title;

    modalIcon.textContent = surprise.icon;

    modalDescription.textContent = surprise.description;
    // Mostrar la carta únicamente en el día 1
if (day === 1) {
    letterContainer.classList.remove("hidden");

    letterText.textContent =
        "Desde que llegaste a mi vida, le diste un sentido especial a cada día. " +
        "Me encanta compartir momentos contigo, hacerte reír y crear recuerdos lindos " +
        "que espero conservar siempre. Quiero que este calendario te recuerde " +
        "lo mucho que te amo y lo especial que eres para mí. " +
        "Gracias por ser mi mujer, mi fiel compañera y mi princesa. Te amo muchísimo. ";
} else {
    letterContainer.classList.add("hidden");
}

// Mostrar la fotografía únicamente en el día 2
if (day === 2) {
    photoContainer.classList.remove("hidden");
} else {
    photoContainer.classList.add("hidden");
}
// Mostrar la canción únicamente en el día 3
if (day === 3) {
    musicContainer.classList.remove("hidden");
} else {
    musicContainer.classList.add("hidden");
}
// Mostrar el cupón únicamente en el día 4
if (day === 4) {
    couponContainer.classList.remove("hidden");
} else {
    couponContainer.classList.add("hidden");
}

    surpriseModal.classList.remove("hidden");

    // Guardar día descubierto
    if (!openedDays.includes(day)) {

        openedDays.push(day);

        localStorage.setItem(
            "conejaOpenedDays",
            JSON.stringify(openedDays)
        );

    }

createCalendar();

// Mostrar el juego únicamente en el día 5
if (day === 5) {
    quizContainer.classList.remove("hidden");
    startQuiz();
} else {
    quizContainer.classList.add("hidden");
}

// Mostrar el juego de memoria únicamente en el día 6
if (day === 6) {
    memoryContainer.classList.remove("hidden");
    startMemoryGame();
} else {
    memoryContainer.classList.add("hidden");
}
// Mostrar las 7 razones únicamente en el día 7
if (day === 7) {
    reasonsContainer.classList.remove("hidden");
    startReasonsGame();
} else {
    reasonsContainer.classList.add("hidden");
}

if (day === 8) {
    loveQuizContainer.classList.remove("hidden");
    startLoveQuiz();
} else {
    loveQuizContainer.classList.add("hidden");
}

if (day === 9) {
    gardenContainer.classList.remove("hidden");
    startGarden();
} else {
    gardenContainer.classList.add("hidden");
}

if (day === 10) {
    dateContainer.classList.remove("hidden");
    startDateAdventure();
} else {
    dateContainer.classList.add("hidden");
}

if (day === 11) {
    guessContainer.classList.remove("hidden");
    startGuessGame();
} else {
    guessContainer.classList.add("hidden");
}

if (day === 12) {
    universeContainer.classList.remove("hidden");
    startUniverse();
} else {
    universeContainer.classList.add("hidden");
}

if (day === 13) {
    timeContainer.classList.remove("hidden");
    startTimeMachine();
} else {
    timeContainer.classList.add("hidden");
}

if (day === 14) {
    treasureContainer.classList.remove("hidden");
    startTreasureChest();
} else {
    treasureContainer.classList.add("hidden");
}
 // Mostrar nuestra vaquita únicamente en el día 15
if (day === 15) {

    cowContainer.classList.remove("hidden");

    cowHunger = 100;
    cowHappiness = 100;
    cowEnergy = 100;

    cowCharacter.textContent = "🐮";
    cowMessage.textContent = "¡Holaaa! Estoy feliz de conocerte. ♡";

    updateCowStats();

} else {

    cowContainer.classList.add("hidden");

}

// ======================================
// DIA 16: SOPA DE LETRAS 💜
// ======================================

if (day === 16) {
    wordSearchContainer.classList.remove("hidden");
    startWordSearch();
} else {
    wordSearchContainer.classList.add("hidden");
}


// ======================================
// DIA 17: LA QUIMICA DE NUESTRO AMOR
// ======================================

if (day === 17) {
    chemistryContainer.classList.remove("hidden");
    resetChemistry();
} else {
    chemistryContainer.classList.add("hidden");
}

// ======================================
// DIA 18: RASCA Y DESCUBRE MI AMOR
// ======================================

if (day === 18) {
    scratchContainer.classList.remove("hidden");
    createScratchCards();
} else {
    scratchContainer.classList.add("hidden");
}

// ======================================
// DIA 19: LA MISION DE NUESTRO AMOR
// ======================================

if (day === 19) {
    missionContainer.classList.remove("hidden");
    resetMission();
} else {
    missionContainer.classList.add("hidden");
}
// ======================================
// DIA 20: NUESTRA HISTORIA
// ======================================

if (day === 20) {
    storyContainer.classList.remove("hidden");
    resetStory();
} else {
    storyContainer.classList.add("hidden");
}
// ======================================
// DIA 21: RULETA DE NUESTROS PLANES
// ======================================

if (day === 21) {

    rouletteContainer.classList.remove("hidden");

    rouletteResult.classList.add("hidden");

    rouletteWheel.style.transform = "rotate(0deg)";
    rouletteRotation = 0;

    rouletteSpinning = false;

    spinRoulette.disabled = false;
    spinRoulette.textContent = "GIRAR MI SUERTE ✨";

} else {

    rouletteContainer.classList.add("hidden");

}

// ======================================
// DIA 22: CARTAS PARA CADA MOMENTO
// ======================================

if (day === 22) {

    lettersContainer.classList.remove("hidden");

    resetLoveLetters();

} else {

    lettersContainer.classList.add("hidden");

}

// ======================================
// DIA 23: NUESTRO MUSEO DE RECUERDOS
// ======================================

if (day === 23) {

    museumContainer.classList.remove("hidden");

    resetMuseum();

} else {

    museumContainer.classList.add("hidden");

}


// ======================================
// DIA 24: MI REGALO MAS BONITO ERES TU
// ======================================

if (day === 24) {

    finalDayContainer.classList.remove("hidden");

    startFinalDay();

} else {

    finalDayContainer.classList.add("hidden");

}


}
// ======================================
// CERRAR VENTANA
// ======================================

function closeSurprise() {

    surpriseModal.classList.add("hidden");

}

closeModal.addEventListener("click", closeSurprise);


surpriseModal.addEventListener("click", (event) => {

    if (event.target === surpriseModal) {
        closeSurprise();
    }

});

// ======================================
// INICIAR CALENDARIO
// ======================================

startButton.addEventListener("click", () => {

    welcomeScreen.classList.add("hidden");

    calendarScreen.classList.remove("hidden");

    createCalendar();

});
