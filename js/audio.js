/* =========================================
   CYBER HUNTER
   AUDIO ENGINE
   Developed by Montathip T.
========================================= */

const AudioEngine = (() => {

  'use strict';

  const CONFIG = Object.freeze({

    musicVolume: 0.25,

    voiceVolume: 1.0,

    sfxVolume: 0.45,

    duckVolume: 0.05,

    fadeDuration: 300,

    storageKey: 'CYBER_HUNTER_AUDIO_V1'

  });

  /* =========================================
     AUDIO STATE
  ========================================= */

  const musicAudio = new Audio();

  const voiceAudio = new Audio();

  musicAudio.loop = true;

  musicAudio.preload = 'auto';

  voiceAudio.preload = 'auto';

  let musicEnabled = true;

  let voiceEnabled = true;

  let sfxEnabled = true;

  let musicVolume = CONFIG.musicVolume;

  let voiceVolume = CONFIG.voiceVolume;

  let sfxVolume = CONFIG.sfxVolume;

  let musicLoaded = false;

  let musicLoading = null;

  let unlocked = false;

  let speaking = false;

  let currentVoice = null;

  let voiceToken = 0;

  let voiceFinish = null;

  let fadeFrame = null;

  let audioContext = null;

  /* =========================================
     SETTINGS
  ========================================= */

  function clamp(value) {

    const number = Number(value);

    return Number.isFinite(number)
      ? Math.max(0, Math.min(1, number))
      : 0;

  }

  function loadSettings() {

    try {

      const saved = JSON.parse(
        localStorage.getItem(
          CONFIG.storageKey
        ) || '{}'
      );

      musicEnabled =
        saved.musicEnabled !== false;

      voiceEnabled =
        saved.voiceEnabled !== false;

      sfxEnabled =
        saved.sfxEnabled !== false;

      musicVolume = clamp(
        saved.musicVolume ??
        CONFIG.musicVolume
      );

      voiceVolume = clamp(
        saved.voiceVolume ??
        CONFIG.voiceVolume
      );

      sfxVolume = clamp(
        saved.sfxVolume ??
        CONFIG.sfxVolume
      );

    } catch (error) {

      console.warn(
        'Audio settings:',
        error
      );

    }

    musicAudio.volume = musicVolume;

    voiceAudio.volume = voiceVolume;

  }

  function saveSettings() {

    try {

      localStorage.setItem(

        CONFIG.storageKey,

        JSON.stringify({

          musicEnabled,

          voiceEnabled,

          sfxEnabled,

          musicVolume,

          voiceVolume,

          sfxVolume

        })

      );

    } catch (error) {

      console.warn(
        'Cannot save audio settings',
        error
      );

    }

  }

  /* =========================================
     VOLUME FADE
  ========================================= */

  function fadeMusic(target, duration) {

    if (fadeFrame !== null) {

      cancelAnimationFrame(fadeFrame);

      fadeFrame = null;

    }

    target = clamp(target);

    duration =
      duration ?? CONFIG.fadeDuration;

    if (duration <= 0) {

      musicAudio.volume = target;

      return;

    }

    const initial = musicAudio.volume;

    const start = performance.now();

    function animate(now) {

      const progress = Math.min(

        (now - start) / duration,

        1

      );

      musicAudio.volume = clamp(

        initial +

        (target - initial) * progress

      );

      if (progress < 1) {

        fadeFrame =
          requestAnimationFrame(animate);

      } else {

        fadeFrame = null;

      }

    }

    fadeFrame =
      requestAnimationFrame(animate);

  }

  function updateMusicVolume(immediate) {

    const target = speaking

      ? musicVolume * CONFIG.duckVolume

      : musicVolume;

    fadeMusic(

      target,

      immediate ? 0 : CONFIG.fadeDuration

    );

  }

  /* =========================================
     BACKGROUND MUSIC
  ========================================= */

  async function loadMusic() {

    if (musicLoaded) {

      return musicAudio.src;

    }

    if (musicLoading) {

      return musicLoading;

    }

    musicLoading = (async () => {

      const url = await AssetEngine.music();

      musicAudio.src = url;

      musicAudio.loop = true;

      musicAudio.volume = musicVolume;

      musicAudio.load();

      musicLoaded = true;

      return url;

    })();

    try {

      return await musicLoading;

    } finally {

      musicLoading = null;

    }

  }

  async function playMusic() {

    if (!musicEnabled || !unlocked) {

      return false;

    }

    try {

      await loadMusic();

      if (!musicEnabled) {

        return false;

      }

      updateMusicVolume(true);

      await musicAudio.play();

      updatePanel();

      return true;

    } catch (error) {

      console.warn(

        'BGM playback unavailable:',

        error

      );

      updatePanel();

      return false;

    }

  }

  function pauseMusic() {

    musicAudio.pause();

    updatePanel();

  }

  async function resumeMusic() {

    return await playMusic();

  }

  async function setMusicEnabled(value) {

    musicEnabled = Boolean(value);

    saveSettings();

    if (musicEnabled) {

      await resumeMusic();

    } else {

      pauseMusic();

    }

    updatePanel();

    return musicEnabled;

  }

  async function toggleMusic() {

    return await setMusicEnabled(

      !musicEnabled

    );

  }

  function setMusicVolume(value) {

    musicVolume = clamp(value);

    updateMusicVolume(true);

    saveSettings();

    updatePanel();

  }

  /* =========================================
     AUDIO UNLOCK
     Required by modern browsers
  ========================================= */

  async function unlock() {

    unlocked = true;

    try {

      const AudioContextClass =

        window.AudioContext ||

        window.webkitAudioContext;

      if (AudioContextClass) {

        if (!audioContext) {

          audioContext =
            new AudioContextClass();

        }

        if (

          audioContext.state === 'suspended'

        ) {

          await audioContext.resume();

        }

      }

    } catch (error) {

      console.warn(

        'Audio context:',

        error

      );

    }

    if (musicEnabled) {

      await playMusic();

    }

    return true;

  }

  /* =========================================
     VOICE CONTROL
  ========================================= */

  function stopVoice() {

    voiceToken++;

    voiceAudio.pause();

    voiceAudio.onended = null;

    voiceAudio.onerror = null;

    try {

      voiceAudio.currentTime = 0;

    } catch (error) {

      // Audio metadata may not be ready.

    }

    if (voiceFinish) {

      const finish = voiceFinish;

      voiceFinish = null;

      finish(false);

    }

    speaking = false;

    currentVoice = null;

    updateMusicVolume(false);

  }

  async function playVoice(dialogueID) {

    stopVoice();

    if (!voiceEnabled) {

      return false;

    }

    const id = String(

      dialogueID || ''

    ).trim().toUpperCase();

    if (!id) {

      return false;

    }

    const token = ++voiceToken;

    currentVoice = id;

    try {

      const url = await AssetEngine.voice(id);

      if (

        token !== voiceToken ||

        !voiceEnabled

      ) {

        return false;

      }

      voiceAudio.src = url;

      voiceAudio.volume = voiceVolume;

      return await new Promise(resolve => {

        let finished = false;

        function finish(success) {

          if (finished) {

            return;

          }

          finished = true;

          if (token === voiceToken) {

            speaking = false;

            currentVoice = null;

            voiceFinish = null;

            voiceAudio.onended = null;

            voiceAudio.onerror = null;

            updateMusicVolume(false);

          }

          resolve(success);

        }

        voiceFinish = finish;

        voiceAudio.onended = () => {

          finish(true);

        };

        voiceAudio.onerror = () => {

          finish(false);

        };

        speaking = true;

        updateMusicVolume(false);

        voiceAudio.play().catch(error => {

          console.warn(

            'Voice playback:',

            id,

            error

          );

          finish(false);

        });

      });

    } catch (error) {

      console.warn(

        'Cannot load voice:',

        id,

        error

      );

      if (token === voiceToken) {

        speaking = false;

        currentVoice = null;

        updateMusicVolume(false);

      }

      return false;

    }

  }

  function setVoiceEnabled(value) {

    voiceEnabled = Boolean(value);

    if (!voiceEnabled) {

      stopVoice();

    }

    saveSettings();

    return voiceEnabled;

  }

  function toggleVoice() {

    return setVoiceEnabled(

      !voiceEnabled

    );

  }

  function setVoiceVolume(value) {

    voiceVolume = clamp(value);

    voiceAudio.volume = voiceVolume;

    saveSettings();

  }

  /* =========================================
     SOUND EFFECTS
     Generated with Web Audio API
  ========================================= */

  function tone(

    frequency,

    duration,

    type,

    volume,

    delay

  ) {

    if (

      !sfxEnabled ||

      !unlocked ||

      !audioContext ||

      audioContext.state !== 'running'

    ) {

      return;

    }

    try {

      const oscillator =

        audioContext.createOscillator();

      const gain =

        audioContext.createGain();

      const start =

        audioContext.currentTime +

        (delay || 0);

      const amplitude = Math.max(

        0.0001,

        (volume || 0.1) * sfxVolume

      );

      oscillator.type =

        type || 'sine';

      oscillator.frequency.setValueAtTime(

        frequency,

        start

      );

      gain.gain.setValueAtTime(

        0.0001,

        start

      );

      gain.gain.exponentialRampToValueAtTime(

        amplitude,

        start + 0.015

      );

      gain.gain.exponentialRampToValueAtTime(

        0.0001,

        start + duration

      );

      oscillator.connect(gain);

      gain.connect(

        audioContext.destination

      );

      oscillator.start(start);

      oscillator.stop(

        start + duration + 0.02

      );

      oscillator.onended = () => {

        oscillator.disconnect();

        gain.disconnect();

      };

    } catch (error) {

      console.warn(

        'Sound effect:',

        error

      );

    }

  }

  function playSFX(name) {

    switch (

      String(name || '').toLowerCase()

    ) {

      case 'click':

        tone(

          880, 0.07,

          'sine', 0.12

        );

        break;

      case 'hover':

        tone(

          1200, 0.045,

          'sine', 0.04

        );

        break;

      case 'success':

      case 'correct':

        tone(

          523.25, 0.18,

          'sine', 0.15

        );

        tone(

          659.25, 0.18,

          'sine', 0.15, 0.12

        );

        tone(

          783.99, 0.28,

          'sine', 0.15, 0.24

        );

        break;

      case 'error':

      case 'wrong':

        tone(

          220, 0.16,

          'triangle', 0.12

        );

        tone(

          165, 0.24,

          'triangle', 0.12, 0.12

        );

        break;

      case 'scan':

        tone(

          440, 0.1,

          'sine', 0.10

        );

        tone(

          880, 0.12,

          'sine', 0.10, 0.1

        );

        tone(

          1320, 0.16,

          'sine', 0.10, 0.2

        );

        break;

      case 'collect':

      case 'evidence':

        tone(

          1046.5, 0.15,

          'sine', 0.14

        );

        tone(

          1568, 0.22,

          'sine', 0.12, 0.1

        );

        break;

      case 'alert':

        tone(

          440, 0.22,

          'triangle', 0.14

        );

        tone(

          660, 0.22,

          'triangle', 0.14, 0.25

        );

        tone(

          440, 0.22,

          'triangle', 0.14, 0.5

        );

        break;

      case 'mission':

      case 'complete':

        [

          392,

          523.25,

          659.25,

          783.99,

          1046.5

        ].forEach((frequency, index) => {

          tone(

            frequency,

            0.35,

            'sine',

            0.12,

            index * 0.13

          );

        });

        break;

      default:

        tone(

          660, 0.07,

          'sine', 0.08

        );

    }

  }

  function setSFXEnabled(value) {

    sfxEnabled = Boolean(value);

    saveSettings();

    return sfxEnabled;

  }

  function toggleSFX() {

    return setSFXEnabled(

      !sfxEnabled

    );

  }

  function setSFXVolume(value) {

    sfxVolume = clamp(value);

    saveSettings();

  }

  /* =========================================
     MUSIC CONTROL PANEL
  ========================================= */

  function createPanel() {

    if (

      document.getElementById('musicPanel')

    ) {

      updatePanel();

      return;

    }

    const panel =

      document.createElement('div');

    panel.id = 'musicPanel';

    panel.hidden = true;

    panel.innerHTML = `

      <button

        id="musicToggle"

        class="btn"

        type="button"

        title="เปิดหรือปิดเพลงพื้นหลัง"

        aria-label="เปิดหรือปิดเพลงพื้นหลัง">

        ♫

      </button>

      <input

        id="musicLevel"

        type="range"

        min="0"

        max="100"

        step="1"

        aria-label="ระดับเสียงเพลงพื้นหลัง"

        title="ระดับเสียงเพลงพื้นหลัง">

    `;

    document.body.appendChild(panel);

    document.getElementById(

      'musicToggle'

    ).addEventListener(

      'click',

      async () => {

        await toggleMusic();

      }

    );

    document.getElementById(

      'musicLevel'

    ).addEventListener(

      'input',

      event => {

        setMusicVolume(

          Number(event.target.value) / 100

        );

      }

    );

    panel.addEventListener(

      'pointerdown',

      event => event.stopPropagation()

    );

    panel.addEventListener(

      'click',

      event => event.stopPropagation()

    );

    updatePanel();

  }

  function updatePanel() {

    const button =

      document.getElementById(

        'musicToggle'

      );

    const slider =

      document.getElementById(

        'musicLevel'

      );

    if (button) {

      button.textContent = musicEnabled

        ? '♫ เปิด'

        : '♫ ปิด';

      button.classList.toggle(

        'g',

        musicEnabled

      );

      button.setAttribute(

        'aria-pressed',

        String(musicEnabled)

      );

    }

    if (slider) {

      slider.value = Math.round(

        musicVolume * 100

      );

    }

  }

  function showPanel() {

    createPanel();

    document.getElementById(

      'musicPanel'

    ).hidden = false;

  }

  function hidePanel() {

    const panel =

      document.getElementById(

        'musicPanel'

      );

    if (panel) {

      panel.hidden = true;

    }

  }

  /* =========================================
     PRELOAD VOICE
  ========================================= */

  async function preloadVoice(dialogueID) {

    try {

      await AssetEngine.voice(dialogueID);

      return true;

    } catch (error) {

      return false;

    }

  }

  async function preloadVoices(dialogueIDs) {

    if (!Array.isArray(dialogueIDs)) {

      return [];

    }

    return await Promise.allSettled(

      dialogueIDs.map(

        id => preloadVoice(id)

      )

    );

  }

  /* =========================================
     STATUS
  ========================================= */

  function getStatus() {

    return {

      unlocked,

      musicEnabled,

      voiceEnabled,

      sfxEnabled,

      musicVolume,

      voiceVolume,

      sfxVolume,

      musicLoaded,

      musicPlaying: !musicAudio.paused,

      musicPosition: musicAudio.currentTime,

      speaking,

      currentVoice

    };

  }

  /* =========================================
     INITIALIZATION
  ========================================= */

  function init() {

    loadSettings();

    createPanel();

    return getStatus();

  }

  /* =========================================
     PUBLIC API
  ========================================= */

  return Object.freeze({

    init,

    unlock,

    loadMusic,

    playMusic,

    pauseMusic,

    resumeMusic,

    toggleMusic,

    setMusicEnabled,

    setMusicVolume,

    playVoice,

    stopVoice,

    toggleVoice,

    setVoiceEnabled,

    setVoiceVolume,

    preloadVoice,

    preloadVoices,

    playSFX,

    toggleSFX,

    setSFXEnabled,

    setSFXVolume,

    showPanel,

    hidePanel,

    getStatus

  });

})();