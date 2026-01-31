const pont = document.getElementById('pont');
const inditogomb = document.getElementById('startButton');
const infok = document.getElementById('információk');
jaterter = document.querySelector('.jatekter');
akadalyok = document.querySelectorAll('.akadaly');
jumpscare = document.getElementById('jumpscare');
jumpscaresfx = new Audio('jumpscaresfx.mp3');
sikerh1 = document.getElementById('sikerh1');

akadalyokLv2 = document.querySelector('.akadalyokLv2');
akadalyokLv1 = document.querySelector('.akadalyokLv1');
akadalyokLv3 = document.querySelector('.akadalyokLv3');

akadalyokLv1.style.visibility = 'hidden';
akadalyokLv1.style.pointerEvents = 'none';
akadalyokLv2.style.visibility = 'hidden';
akadalyokLv2.style.pointerEvents = 'none';
akadalyokLv3.style.visibility = 'hidden';
akadalyokLv3.style.pointerEvents = 'none';

let Szint = 1;
let jatekban = false;
let isJumpscaring = false;
let voltEjumpscare = false;
let godMode = false;

async function showJumpscare() {


    if (voltEjumpscare === false) {
        if (isJumpscaring) return;

        isJumpscaring = true;
        jumpscare.style.display = 'block';
        jumpscaresfx.currentTime = 0;
        jumpscaresfx.play();
        jumpscare.play();

        await new Promise(r => setTimeout(r, 1000));

        jumpscare.style.display = 'none';
        jumpscare.currentTime = 0;
        jumpscare.pause();

        isJumpscaring = false;
        voltEjumpscare = true;
    }
    
    
}

function LoadLevel(level) {
    document.querySelector(`.akadalyokLv${level - 1}`).style.visibility = 'hidden';
    document.querySelector(`.akadalyokLv${level - 1}`).style.pointerEvents = 'none';

    huzzuk = false;
    pont.style.cursor = 'grab';

    const levelmutato = document.getElementById('levelmutato');
    levelmutato.innerText = `Szint: ${level}`;

    const nextLv = document.querySelector(`.akadalyokLv${level}`);
    if (!nextLv) return;

    if (level === 2) {
        pont.style.left = '772px';
        pont.style.bottom = '300px';
        pont.style.top = '757px';
    } else if (level === 3) {
        pont.style.left = '30px';
        pont.style.top = '80px';
    } else if (level > 3) {
        sikerh1.visibility = 'visible';
        sikerh1.style.display = 'block';
        pont.style.display = 'none';
        jatekban = false;
        return;

    }

    nextLv.style.visibility = 'visible';
    nextLv.style.pointerEvents = 'auto';
}

function akadalyAktiv(akadaly) {
    return akadaly.closest(`.akadalyokLv${Szint}`) !== null;
}

function utkozes(pont, akadaly) {
    if (jatekban === false) return false;

    const pontRect = pont.getBoundingClientRect();
    const akadalyRect = akadaly.getBoundingClientRect();

    const utkozik = !(pontRect.right < akadalyRect.left ||
                      pontRect.left > akadalyRect.right ||
                      pontRect.bottom < akadalyRect.top ||
                      pontRect.top > akadalyRect.bottom);

    if (utkozik && akadaly.id === "jumpscareTrigger" && !isJumpscaring) {
        showJumpscare();
    }

    return utkozik;
}

inditogomb.addEventListener('click', () => {
    jatekban = true;
    inditogomb.style.display = 'none';
    infok.style.display = 'none';

    pont.style.pointerEvents = 'auto';
    pont.style.visibility = 'visible';
    pont.style.left = '50px';
    pont.style.top = '683px';
    pont.style.cursor = 'grab';

    akadalyokLv1.style.visibility = 'visible';
    akadalyokLv1.style.pointerEvents = 'auto';

    const levelmutato = document.createElement('p');
    levelmutato.id = 'levelmutato';
    levelmutato.innerText = 'Szint: 1';
    document.body.appendChild(levelmutato);
});

function GameOver(ok) {
    if (ok === "Sikeresen célba értél!") {
        Szint += 1;
        LoadLevel(Szint);
    } else if (ok === "ütközés történt!" || ok === "elengedted a pontot!") {
        voltEjumpscare = false;
        if (Szint === 1) {
            pont.style.left = '50px';
            pont.style.top = '683px';
        } else if (Szint === 2) {
            pont.style.left = '772px';
            pont.style.bottom = '300px';
            pont.style.top = '757px';
        } else if (Szint === 3) {
            pont.style.left = '30px';
            pont.style.top = '80px';
        } else if (Szint === 4) {
            sikerh1.visibility = 'visible';
            sikerh1.style.display = 'block';
            pont.style.display = 'none';
            jatekban = false;
            return;
        }
    }

    console.log("Game Over!", ok);
}

let huzzuk = false;
let offsetX = 0;
let offsetY = 0;

pont.addEventListener('mousedown', (e) => {
    huzzuk = true;
    offsetX = e.clientX - pont.offsetLeft;
    offsetY = e.clientY - pont.offsetTop;
    pont.style.cursor = 'grabbing';
});

document.addEventListener('mousemove', (e) => {
    if (!huzzuk) return;

    pont.style.left = (e.clientX - offsetX) + 'px';
    pont.style.top = (e.clientY - offsetY) + 'px';

    for (let akadaly of akadalyok) {
        if (!akadalyAktiv(akadaly)) continue;
        if (!utkozes(pont, akadaly)) continue;

        if (akadaly.id === 'jumpscareTrigger') return;

        if (godMode) return;

        huzzuk = false;
        pont.style.cursor = 'grab';

        if (akadaly.id === 'cel') {
            GameOver("Sikeresen célba értél!");
        } else {
            GameOver("ütközés történt!");
        }
    }
});

document.addEventListener('mouseup', () => {
    huzzuk = false;
    pont.style.cursor = 'grab';

    if (jatekban === false) return;

    GameOver("elengedted a pontot!");
});
