const audioMap = {}

const pianoData = [
  { code: "Digit1", audio: "C3.wav", blackAudio: "Csharp3.wav" },
  { code: "Digit2", audio: "D3.wav", blackAudio: "Dsharp3.wav" },
  { code: "Digit3", audio: "E3.wav" },
  { code: "Digit4", audio: "F3.wav", blackAudio: "Fsharp3.wav" },
  { code: "Digit5", audio: "G3.wav", blackAudio: "Gsharp3.wav" },
  { code: "Digit6", audio: "A3.wav", blackAudio: "Asharp3.wav" },
  { code: "Digit7", audio: "B3.wav" },

  { code: "Digit8", audio: "C4.wav", blackAudio: "Csharp4.wav" },
  { code: "Digit9", audio: "D4.wav", blackAudio: "Dsharp4.wav" },
  { code: "Digit0", audio: "E4.wav" },

  { code: "KeyQ", audio: "F4.wav", blackAudio: "Fsharp4.wav" },
  { code: "KeyW", audio: "G4.wav", blackAudio: "Gsharp4.wav" },
  { code: "KeyE", audio: "A4.wav", blackAudio: "Asharp4.wav" },
  { code: "KeyR", audio: "B4.wav" },

  { code: "KeyT", audio: "C5.wav", blackAudio: "Csharp5.wav" },
  { code: "KeyY", audio: "D5.wav", blackAudio: "Dsharp5.wav" },
  { code: "KeyU", audio: "E6.wav" },

  { code: "KeyI", audio: "F5.wav", blackAudio: "Fsharp5.wav" },
  { code: "KeyO", audio: "G5.wav", blackAudio: "Gsharp5.wav" },
  { code: "KeyP", audio: "A5.wav", blackAudio: "Asharp5.wav" },

  { code: "KeyA", audio: "B5.wav" },
  { code: "KeyS", audio: "C6.wav", blackAudio: "Csharp6.wav" },
  { code: "KeyD", audio: "D6.wav", blackAudio: "Dsharp6.wav" },
  { code: "KeyF", audio: "E6.wav" },

  { code: "KeyG", audio: "F6.wav", blackAudio: "Fsharp6.wav" },
  { code: "KeyH", audio: "G6.wav", blackAudio: "Gsharp6.wav" },
  { code: "KeyJ", audio: "A6.wav", blackAudio: "Asharp6.wav" },
  { code: "KeyK", audio: "B6.wav" },

  { code: "KeyL", audio: "C7.wav" },
  { code: "KeyZ", audio: "D7.wav", blackAudio: "Dsharp7.wav" },
  { code: "KeyX", audio: "E7.wav" },
  { code: "KeyC", audio: "F7.wav", blackAudio: "Csharp7.wav" },
  { code: "KeyV", audio: "G7.wav", blackAudio: "Gsharp7.wav" },
];

const pattern = [2, 3];
let patternIndex = 0;
let count = 0;
let skipFirstBlack = true;

var parent = document.querySelector(".parent");

let buttonHTML = "";

pianoData.forEach((elem) => {
  let blackHTML = "";

  if (count < pattern[patternIndex]) {
    if (skipFirstBlack) {
      skipFirstBlack = false;
    } else {
      blackHTML = `
        <div class="blackBtn" data-code="${elem.code}" data-audio="${
        elem.blackAudio
      }">
          <h2>${elem.code.replace("Key", "").replace("Digit", "")}</h2>
          <span class="plus">+</span>
          <span class="shift">⇧</span>
        </div>      
      `;
    }
  }

  buttonHTML += `
  <div class="whiteBtn" data-code="${elem.code}">
     <h1>${elem.code.replace("Key", "").replace("Digit", "")}</h1>  
     ${blackHTML}   
  </div>
  `;

  count++;

  if (count === pattern[patternIndex] + 1) {
    count = 0;
    patternIndex = (patternIndex + 1) % pattern.length;
  }
});

parent.innerHTML = buttonHTML;

pianoData.forEach((elem) => {
  audioMap[elem.audio] = new Audio(`sounds/${elem.audio}`)
  if (elem.blackAudio) {
    audioMap[elem.blackAudio] = new Audio(`sounds/${elem.blackAudio}`);
  }
})

//click
parent.addEventListener("click", (e) => {
  const blackKey = e.target.closest(".blackBtn");

  if (blackKey) {
    e.stopPropagation();

    blackKey.classList.add("pressed");
    setTimeout(() => blackKey.classList.remove("pressed"), 80);

    const audio = blackKey.dataset.audio;
    if (!audio) return;

    const sound = audioMap[audio];
    sound.currentTime = 0;
    sound.play();
    return;
  }

  const whiteKey = e.target.closest(".whiteBtn");
  if (whiteKey) {
    const code = whiteKey.dataset.code;
    const elem = pianoData.find((p) => p.code === code);
    if (!elem) return;

    whiteKey.classList.add("pressed");
    setTimeout(() => whiteKey.classList.remove("pressed"), 80);

    const sound = audioMap[elem.audio];
    sound.currentTime = 0;
    sound.play();
  }
});

//keyboard
document.body.addEventListener("keydown", (dets) => {
  if (dets.repeat) return;

  const elem = pianoData.find((p) => p.code === dets.code);
  if (!elem) return;

  const whiteKey = document.querySelector(
    `.whiteBtn[data-code="${dets.code}"]`
  );

  if (dets.shiftKey && elem.blackAudio) {
    const blackKey = whiteKey?.querySelector(".blackBtn");

    if (blackKey) {
      blackKey.classList.add("pressed");
      setTimeout(() => blackKey.classList.remove("pressed"), 80);
    }
    const bSound = audioMap[elem.blackAudio];
    bSound.currentTime = 0;
    bSound.play();
  } 
  else {
    if (whiteKey) {
      whiteKey.classList.add("pressed");
      setTimeout(() => whiteKey.classList.remove("pressed"), 80);
    }

    const wSound = audioMap[elem.audio];
    wSound.currentTime = 0;
    wSound.play();
  }
});
