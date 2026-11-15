let score: number = 0;
let currentQuestion: Question;
let currentQuestionOrdinal: number = 0;

const MAIN_MENU = document.getElementById("main-menu") as HTMLDivElement;
const MAIN_MENU_CONTAINER = document.getElementById("main-menu-container") as HTMLDivElement;
const MAIN_MENU_TITLE = document.getElementById("main-menu-title") as HTMLHeadingElement;
const MAIN_MENU_SUBTITLE = document.getElementById("main-menu-subtitle") as HTMLHeadingElement;
const START_BUTTON = document.getElementById("start-button") as HTMLButtonElement;
const COLORSCHEME_BUTTON = document.getElementById("colorscheme-button") as HTMLButtonElement;
const CHANGELOG_BUTTON = document.getElementById("changelog-button") as HTMLButtonElement;

const COLORSCHEME_SETTINGS = document.getElementById("colorscheme-settings") as HTMLDivElement;
const SET_TRICOLOR_BUTTON = document.getElementById("set-tricolor-button") as HTMLButtonElement;
const SET_TRIUMVIRATE_BUTTON = document.getElementById("set-triumvirate-button") as HTMLButtonElement;
const SET_LIGHT_BUTTON = document.getElementById("set-light-button") as HTMLButtonElement;
const SET_DARK_BUTTON = document.getElementById("set-dark-button") as HTMLButtonElement;
const SET_BLUD_BUTTON = document.getElementById("set-blud-button") as HTMLButtonElement;
const COLORSCHEME_TITLES = document.querySelectorAll(".colorscheme-titles");
const COLORSCHEME_TO_MAIN_MENU_BUTTON = document.getElementById("colorscheme-to-main-menu-button") as HTMLButtonElement;
const TRICOLOR_TITLE = document.getElementById("tricolor-title") as HTMLHeadingElement;
const TRIUMVIRATE_TITLE = document.getElementById("triumvirate-title") as HTMLHeadingElement;
const LIGHT_TITLE = document.getElementById("light-title") as HTMLHeadingElement;
const DARK_TITLE = document.getElementById("dark-title") as HTMLHeadingElement;
const BLUD_TITLE = document.getElementById("blud-title") as HTMLHeadingElement;

const CHANGELOG = document.getElementById("changelog") as HTMLDivElement;
const UPDATELOG_TEXT = document.getElementById("updatelog-text") as HTMLParagraphElement;
const CHANGELOG_TO_MAIN_MENU_BUTTON = document.getElementById("changelog-to-main-menu-button") as HTMLButtonElement;

const GAME_MENU = document.getElementById("game-menu") as HTMLDivElement;
const HEADER = document.getElementById("header") as HTMLDivElement;
const QUESTION_TEXT = document.getElementById("question-text") as HTMLHeadingElement;
const COPYRIGHT = document.getElementById("copyright") as HTMLParagraphElement;
const MAIN = document.getElementById("main") as HTMLDivElement;
const QUESTION_IMAGE = document.getElementById("question-image") as HTMLImageElement;
const FOOTER = document.getElementById("footer") as HTMLDivElement;
const FOOT_TITLE = document.getElementById("foot-title") as HTMLHeadingElement;
const QUESTION_INPUT = document.getElementById("question-input") as HTMLInputElement;
const SUBMIT_BUTTON = document.getElementById("submit-button") as HTMLButtonElement;

const END_RESULTS = document.getElementById("end-results") as HTMLDivElement;
const END_TITLE = document.getElementById("end-title") as HTMLHeadingElement;
const END_SUBTITLE = document.getElementById("end-subtitle") as HTMLHeadingElement;
const END_LETITLE = document.getElementById("end-letitle") as HTMLHeadingElement;
const SCORE = document.getElementById("score") as HTMLHeadingElement;
const SCORE_ACQUIRED = document.getElementById("score-acquired") as HTMLSpanElement;
const SCORE_MAXIMUM = document.getElementById("score-maximum") as HTMLSpanElement;
const PERCENTAGE = document.getElementById("percentage") as HTMLSpanElement;
const PERCENT = document.getElementById("percent") as HTMLHeadingElement;

//----------------------------------------------------------------//

START_BUTTON.addEventListener("click", startGame);
COLORSCHEME_BUTTON.addEventListener("click", displayColorSchemeSettings);
CHANGELOG_BUTTON.addEventListener("click", displayChangelog);

COLORSCHEME_TO_MAIN_MENU_BUTTON.addEventListener("click", backToMainMenu);
CHANGELOG_TO_MAIN_MENU_BUTTON.addEventListener("click", backToMainMenu);

SET_TRICOLOR_BUTTON.addEventListener("click", () => setColorScheme("tricolor"));
SET_TRIUMVIRATE_BUTTON.addEventListener("click", () => setColorScheme("triumvirate"));
SET_LIGHT_BUTTON.addEventListener("click", () => setColorScheme("light"));
SET_DARK_BUTTON.addEventListener("click", () => setColorScheme("dark"));
SET_BLUD_BUTTON.addEventListener("click", () => setColorScheme("blud"));

SUBMIT_BUTTON.addEventListener("click", submitAnswer);

function startGame(): void {
    MAIN_MENU.style.display = "none";
    GAME_MENU.style.display = "flex";
    displayQuestion(pickRandomMineThatIsYetToBeIterated());
}

function displayColorSchemeSettings(): void {
    MAIN_MENU.style.display = "none";
    COLORSCHEME_SETTINGS.style.display = "flex";
}

function displayChangelog(): void {
    MAIN_MENU.style.display = "none";
    CHANGELOG.style.display = "flex";
}

function backToMainMenu(): void {
    CHANGELOG.style.display = "none";
    COLORSCHEME_SETTINGS.style.display = "none";
    MAIN_MENU.style.display = "flex";
}

function pickRandomMineThatIsYetToBeIterated(): Question {
    if (TO_BE_ITERATED.length <= 0){
        finishQuiz();
    }
    let roll: number = Math.floor(Math.random() * TO_BE_ITERATED.length);
    currentQuestion = TO_BE_ITERATED[roll];
    currentQuestionOrdinal += 1;
    TO_BE_ITERATED.splice(roll, 1);
    return currentQuestion;
}

function displayQuestion(question: Question): void {
    if (question && QUESTION_TEXT && QUESTION_IMAGE && SUBMIT_BUTTON && FOOT_TITLE){
        QUESTION_TEXT.textContent = currentQuestionOrdinal + ". " + question.text;
        if (!question.imagePath){
            QUESTION_TEXT.textContent = "ERROR: Could not load the image. The current question's imagepath is probably null or undefined.";
        } else {
            QUESTION_IMAGE.src = question.imagePath;
        }
    }
}

function submitAnswer(): void {
    if (currentQuestion.answers.includes(QUESTION_INPUT.value.toLowerCase())){
        SUBMIT_BUTTON.style.background = "green";
        score += 1;
        console.log("Good job! Correct answer! Score plus one! Current score: " + score);
        ITERATED.push(currentQuestion);
        displayQuestion(pickRandomMineThatIsYetToBeIterated());
    }
    else {
        SUBMIT_BUTTON.style.background = "red";
        console.log("Wrong! Incorrect answer! No new score added! Current score: " + score);
        ITERATED.push(currentQuestion);
        displayQuestion(pickRandomMineThatIsYetToBeIterated());
    }
}

function finishQuiz(): void {
    GAME_MENU.style.display = "none";
    END_RESULTS.style.display = "flex";
    SCORE_ACQUIRED.textContent = score.toString();
    SCORE_MAXIMUM.textContent = maxScore.toString();
    PERCENTAGE.textContent = ((score / maxScore) * 100).toString();
}

const PRELOADED_IMAGES: HTMLImageElement[] = [];

function preloadImages(): void {
    let i = 0;
    TO_BE_ITERATED.forEach(q => {
        if (q.imagePath){
            i++
            const img = new Image();
            img.src = q.imagePath;
            PRELOADED_IMAGES.push(img);
            console.log(i + ". Loading image: " + img.src)
        }
    })
}

function setColorScheme(colorScheme: string): void {
    if (colorScheme == "tricolor"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "white";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "red";
        COLORSCHEME_BUTTON.style.backgroundColor = "limegreen";
        CHANGELOG_BUTTON.style.backgroundColor = "blue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "red";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "limegreen";
        FOOTER.style.backgroundColor = "blue";
        FOOT_TITLE.style.color = "white";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "triumvirate"){
        MAIN_MENU.style.backgroundColor = "antiquewhite";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "antiquewhite";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "antiquewhite";
        COLORSCHEME_BUTTON.style.backgroundColor = "bisque";
        CHANGELOG_BUTTON.style.backgroundColor = "wheat";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "antiquewhite";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "bisque";
        FOOTER.style.backgroundColor = "wheat";
        FOOT_TITLE.style.color = "black";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "light"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "white";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "whitesmoke";
        COLORSCHEME_BUTTON.style.backgroundColor = "whitesmoke";
        CHANGELOG_BUTTON.style.backgroundColor = "whitesmoke";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "whitesmoke";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "white";
        FOOTER.style.backgroundColor = "whitesmoke";
        FOOT_TITLE.style.color = "black";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "dark"){
        MAIN_MENU.style.backgroundColor = "black";
        MAIN_MENU_CONTAINER.style.backgroundColor = "black";
        MAIN_MENU_TITLE.style.color = "white";
        MAIN_MENU_SUBTITLE.style.color = "white";
        COLORSCHEME_SETTINGS.style.backgroundColor = "black";
        CHANGELOG.style.backgroundColor = "black";
        START_BUTTON.style.backgroundColor = "dimgray";
        COLORSCHEME_BUTTON.style.backgroundColor = "dimgray";
        CHANGELOG_BUTTON.style.backgroundColor = "dimgray";
        TRICOLOR_TITLE.style.color = "white";
        TRIUMVIRATE_TITLE.style.color = "white";
        LIGHT_TITLE.style.color = "white";
        DARK_TITLE.style.color = "white";
        BLUD_TITLE.style.color = "white";
        HEADER.style.backgroundColor = "black";
        QUESTION_TEXT.style.color = "white";
        COPYRIGHT.style.color = "white";
        MAIN.style.backgroundColor = "dimgray";
        FOOTER.style.backgroundColor = "gray";
        FOOT_TITLE.style.color = "white";
        END_RESULTS.style.backgroundColor = "black";
        END_TITLE.style.color = "white";
        END_SUBTITLE.style.color = "white";
        END_LETITLE.style.color = "white"; 
        SCORE.style.color = "white";
        PERCENT.style.color = "white";
    }
    else if (colorScheme == "blud"){
        MAIN_MENU.style.backgroundColor = "cornflowerblue";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "cornflowerblue";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "cornflowerblue";
        COLORSCHEME_BUTTON.style.backgroundColor = "dodgerblue";
        CHANGELOG_BUTTON.style.backgroundColor = "royalblue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "cornflowerblue";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "dodgerblue";
        FOOTER.style.backgroundColor = "royalblue";
        FOOT_TITLE.style.color = "black";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else {
        console.log("ERROR: String argument in setColorScheme(string) method not valid.")
    }
}

//-----------------------------------------------------------------------------------

class Question{
    text!: string;
    imagePath!: string;
    answers!: Array<string>;
    result!: boolean;
    constructor(text: string, imagePath: string, answers: Array<string>){
        this.text = text;
        this.imagePath = imagePath;
        this.answers = answers;
    }
    setResult(value: boolean){
        if (value){this.result = true;}
        else {this.result = false;}
    }
}

const TO_BE_ITERATED: Array<Question> = [];

//here cum the questions!

const DUKLA = new Question("Co je tohle za důl v Dolní Suché?",
    "images/dukla.png", [
        "dukla"
    ]
); TO_BE_ITERATED.push(DUKLA);

const LAZY = new Question("Co je tohle za důl v Lazech?",
    "images/lazy.png", [
        "lazy"
    ]
); TO_BE_ITERATED.push(LAZY);

const RYCHVALD = new Question("Co je tohle za důl v RYCHVALDĚ?",
    "images/rychvald.png", [
        "rychvald"
    ]
); TO_BE_ITERATED.push(RYCHVALD);

const VACLAV = new Question("Co je tohle za důl v Porembě?",
    "images/vaclav.png", [
        "václav", "vaclav"
    ]
); TO_BE_ITERATED.push(VACLAV);

const ZARUBEK = new Question("Co je tohle za důl ve Slezské Ostravě?",
    "images/zarubek.png", [
        "zarubek", "zárubek"
    ]
); TO_BE_ITERATED.push(ZARUBEK);

const JINDRICH = new Question("Co je tohle za důl ve Moravské Ostravě?",
    "images/jindrich.png", [
        "jindřich", "jindrich"
    ]
); TO_BE_ITERATED.push(JINDRICH);

const HERMANICE = new Question("Co je tohle za důl v Heřmanicích?",
    "images/hermanice.png", [
        "heřmanice", "hermanice", "ida"
    ]
); TO_BE_ITERATED.push(HERMANICE);

const ZOFIE = new Question("Co je tohle za důl v Porembě?",
    "images/zofie.png", [
        "žofie", "zofie", "sofie"
    ]
); TO_BE_ITERATED.push(ZOFIE);

const maxScore: number = TO_BE_ITERATED.length;

console.log(TO_BE_ITERATED)
console.log("Max score constant: " + maxScore)

const ITERATED: Array<Question> = [];

//***********************************************************/

const BUNCH_OF_DASHES: string = "-------------------------------------------------------------------------------------------------------";

const VERSION_1_0: string = BUNCH_OF_DASHES + `

Verze 1.0 "Release" - neděle 15.11.2026
    - 6 dolů:
        1. důl Dukla - Havířov, Dolní Suchá
        2. důl Lazy - Orlová, Lazy
        3. důl Rychvald - ..
        4. důl Václav - Orlová, Poruba
        5. důl Zárubek - Slezská Ostrava
        6. důl Jindřich - Moravská Ostrava
        7. důl Heřmanice - ..
        8. důl Žofie - Poremba
    - 5 barevných schémat:
        1. trikolóra (red, limegreen, blue)
        2. triumvirát (antiquewhite, bisque, wheat)
        3. světelno (whitesmoke, white, whitesmoke)
        4. temno (black, dimgray, gray)
        5. blud (cornflowerblue, dodgerblue, royalblue)
`;

const LOG: string = VERSION_1_0;

UPDATELOG_TEXT.textContent = LOG;

preloadImages();

export {}