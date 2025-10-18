/* ===========================
   Music & Attention Experiment
   =========================== */

/* ---------- CONFIG ---------- */
const SEND_RESULTS_URL = 'https://script.google.com/macros/s/AKfycbzIE5CWCEn_3V2_dQ_9pJeuIEGeVG9XtmJMcX4LdmgDzz8rWKAzKACpH7EYHtl2VqZ1hA/exec';

const AUDIO_LYRICAL = 'assets/lyrical.mp3';
const AUDIO_INSTRUMENTAL = 'assets/instrumental.mp3';

/* ---------- INIT jsPsych ---------- */
const jsPsych = initJsPsych({
  display_element: 'jspsych-target',
  on_finish: function() {
    // We display data in the browser for debugging; data is also sent to Google Sheets below in the timeline
    jsPsych.data.displayData();
  }
});

/* ---------- CONDITION & AUDIO ---------- */
const condition = jsPsych.randomization.sampleWithoutReplacement(['lyrical','instrumental'],1)[0];
const music_file = condition === 'lyrical' ? AUDIO_LYRICAL : AUDIO_INSTRUMENTAL;

/* ---------- PRELOAD ---------- */
const preload = {
  type: jsPsychPreload,
  audio: [music_file],
  images: [
    'assets/images/flanker_demo.png',
    'assets/images/gonogo_demo.png',
    'assets/images/switch_demo.png'
  ]
};

/* ---------- LANDING PAGE ---------- */
const landing = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <div class="main-card">
      <div class="title">Music and Different Types of Attention</div>
      <div class="subtitle">This experiment explores how different background music affects selective, sustained, and shifting attention.</div>
      <div class="instruction-text">
        <p>We will ask you to complete a short pre-questionnaire and three brief tasks (Flanker, Go/No-Go, Task-Switching). The experiment takes ~8–12 minutes. Please use headphones and sit in a quiet place.</p>
      </div>
      <div style="margin-top:18px;"><em style="color:var(--muted)">Click <b>Start experiment</b> when you're ready.</em></div>
    </div>`,
  choices: ['Start experiment']
};

/* ---------- CONSENT ---------- */
const consent = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <div class="main-card">
      <div class="title">Consent</div>
      <div class="subtitle">Please read and press the <b>spacebar</b> to give consent</div>
      <div class="instruction-text">
        <p>By continuing, you agree to take part voluntarily in this short study. Your responses will be anonymized and stored for research purposes.</p>
      </div>
    </div>
  `,
  choices: [' ']
};

/* ---------- HEADPHONE CHECK (simple confirmation) ---------- */
const headphone_check = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <div class="main-card">
      <div class="title">Headphone check</div>
      <div class="subtitle">Please ensure you are wearing headphones or earphones.</div>
      <div class="instruction-text">If you are ready, click <b>Continue</b>. (This ensures browsers allow audio playback.)</div>
    </div>`,
  choices: ['Continue']
};

/* ---------- PRE-QUESTIONNAIRE (survey-html-form) ---------- */
const preq_html = `
  <div class="main-card">
    <div class="title">Pre-experiment questionnaire</div>
    <div class="subtitle">Please answer the short questions below</div>

    <div class="form-row">
      <label>Age (years)</label>
      <input name="age" type="text" required />
    </div>

    <div class="form-row">
      <label>Gender</label>
      <select name="gender" required>
        <option value="">Select…</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Non-binary">Non-binary</option>
        <option value="Prefer not to say">Prefer not to say</option>
      </select>
    </div>

    <div class="form-row">
      <label>How alert do you feel right now?</label>
      <select name="alertness" required>
        <option value="">Select…</option>
        <option value="1">1 – Very tired</option>
        <option value="2">2 – Quite tired</option>
        <option value="3">3 – Somewhat tired</option>
        <option value="4">4 – Neutral</option>
        <option value="5">5 – Somewhat alert</option>
        <option value="6">6 – Quite alert</option>
        <option value="7">7 – Extremely alert</option>
      </select>
    </div>

    <div class="form-row">
      <label>How well did you sleep last night?</label>
      <select name="sleep" required>
        <option value="">Select…</option>
        <option value="1">1 – Very poorly</option>
        <option value="2">2 – Poorly</option>
        <option value="3">3 – Somewhat poorly</option>
        <option value="4">4 – Average</option>
        <option value="5">5 – Somewhat well</option>
        <option value="6">6 – Well</option>
        <option value="7">7 – Very well</option>
      </select>
    </div>

    <div class="form-row">
      <label>What time of day are you completing this experiment?</label>
      <select name="timeofday" required>
        <option value="">Select…</option>
        <option value="Morning">Morning (6 a.m.–12 p.m.)</option>
        <option value="Afternoon">Afternoon (12 p.m.–6 p.m.)</option>
        <option value="Evening">Evening (6 p.m.–12 a.m.)</option>
        <option value="Night">Night (12 a.m.–6 a.m.)</option>
      </select>
    </div>

    <div class="form-row">
      <label>How focused do you feel right now?</label>
      <select name="focus" required>
        <option value="">Select…</option>
        <option value="1">1 – Not focused at all</option>
        <option value="2">2 – Slightly focused</option>
        <option value="3">3 – Somewhat focused</option>
        <option value="4">4 – Moderately focused</option>
        <option value="5">5 – Fairly focused</option>
        <option value="6">6 – Very focused</option>
        <option value="7">7 – Extremely focused</option>
      </select>
    </div>

    <div class="form-row">
      <label>Have you consumed caffeinated drinks in the past 2 hours?</label>
      <select name="caffeine" required>
        <option value="">Select…</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>
    </div>

    <div class="form-row">
      <label>Do you currently have any distractions around you?</label>
      <select name="distractions" required>
        <option value="">Select…</option>
        <option value="Several">Yes, several distractions</option>
        <option value="Few">A few minor distractions</option>
        <option value="None">No distractions</option>
      </select>
    </div>

    <div class="form-row">
      <label>Open notes (optional)</label>
      <textarea name="notes" rows="3" placeholder="Anything to note about your current situation..."></textarea>
    </div>
  </div>
`;

const pre_questionnaire = {
  type: jsPsychSurveyHtmlForm,
  html: preq_html,
  button_label: 'Continue',
  on_finish: function(data){
    // store questionnaire responses as single object properties on all subsequent trials
    const responses = JSON.parse(data.response);
    jsPsych.data.addProperties({
      age: responses.age || '',
      gender: responses.gender || '',
      alertness: responses.alertness || '',
      sleep: responses.sleep || '',
      timeofday: responses.timeofday || '',
      focus: responses.focus || '',
      caffeine: responses.caffeine || '',
      distractions: responses.distractions || '',
      notes: responses.notes || ''
    });
  }
};

/* ---------- START BACKGROUND MUSIC (invisible trial that loops) ---------- */
const start_music = {
  type: jsPsychAudioKeyboardResponse,
  stimulus: music_file,
  choices: "NO_KEYS",
  trial_ends_after_audio: false,
  prompt: "<div class='help'>Background music (condition: <b>" + condition + "</b>) is playing. The tasks will start shortly.</div>",
  on_start: function(trial){
    // ensure audio context is created so browser allows playback after interaction
    try {
      trial.audio_context = jsPsych.pluginAPI.audioContext();
    } catch(e) {
      // ignore
    }
  }
};

/* ---------- TASK 1: Flanker ---------- */
const flanker_instructions = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <div class="main-card">
      <div class="title">Flanker Task (Selective Attention)</div>
      <div class="subtitle">Respond to the <b>center</b> arrow: Left arrow if it points left, Right arrow if it points right.</div>
      <img class="example-img" src="assets/images/flanker_demo.png" alt="Flanker demo"/>
      <div class="instruction-text">Press <b>space</b> to begin.</div>
    </div>`,
  choices: [' ']
};

const flanker_stimuli = [
  {stimulus:'<<<<<', correct:'arrowleft', congruent:true},
  {stimulus:'>>>>>', correct:'arrowright', congruent:true},
  {stimulus:'<<><<', correct:'arrowright', congruent:false},
  {stimulus:'>><>>', correct:'arrowleft', congruent:false}
];

function makeFlankerTrials(nTrials=24){
  const trials = [];
  for(let i=0;i<nTrials;i++){
    const s = jsPsych.randomization.sampleWithoutReplacement(flanker_stimuli,1)[0];
    trials.push({
      type: jsPsychHtmlKeyboardResponse,
      stimulus: `<div class="stimulus-large">${s.stimulus}</div>`,
      choices: ['arrowleft','arrowright'],
      data: {task:'Flanker', stimulus_display: s.stimulus, correct_response: s.correct, condition: condition, congruent: s.congruent},
      on_finish: function(trial_data){
        trial_data.correct = jsPsych.pluginAPI.compareKeys(trial_data.response, trial_data.correct_response);
      },
      trial_duration: 2000
    });
  }
  return trials;
}

/* ---------- TASK 2: Go/No-Go ---------- */
const gonogo_instructions = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <div class="main-card">
      <div class="title">Go / No-Go (Sustained Attention)</div>
      <div class="subtitle">Press <b>spacebar</b> when you see <b>X</b> (Go). Do NOT press any key when you see <b>Y</b> (No-Go).</div>
      <img class="example-img" src="assets/images/gonogo_demo.png" alt="GoNoGo demo"/>
      <div class="instruction-text">Press <b>space</b> to begin.</div>
    </div>`,
  choices: [' ']
};

function makeGoNoGoTrials(nTrials=40, goProb=0.7){
  const trials = [];
  for(let i=0;i<nTrials;i++){
    const isGo = Math.random() < goProb;
    const stim = isGo ? 'X' : 'Y';
    trials.push({
      type: jsPsychHtmlKeyboardResponse,
      stimulus: `<div class="stimulus-large">${stim}</div>`,
      choices: isGo ? [' '] : "NO_KEYS",
      data: {task:'GoNoGo', stimulus_display: stim, isGo: isGo, condition: condition},
      trial_duration: 1000,
      on_finish: function(d){
        // For Go: correct if participant responded; For No-Go: correct if no response
        if(isGo){
          d.correct = d.response != null;
        } else {
          d.correct = d.response == null;
        }
      }
    });
  }
  return trials;
}

/* ---------- TASK 3: Task Switching ---------- */
const switching_instructions = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <div class="main-card">
      <div class="title">Task Switching (Divided / Shifting)</div>
      <div class="subtitle">Each trial will ask either a <b>Shape</b> or <b>Color</b> judgment. Follow the rule shown on screen.</div>
      <img class="example-img" src="assets/images/switch_demo.png" alt="Task switch demo"/>
      <div class="instruction-text">Press <b>space</b> to begin.</div>
    </div>`,
  choices: [' ']
`};

function makeSwitchTrials(nTrials=30){
  const tasks = ['Shape','Color'];
  const shapes = ['circle','square'];
  const colors = ['red','blue'];
  const trials = [];
  for(let i=0;i<nTrials;i++){
    const currentTask = tasks[Math.floor(Math.random()*tasks.length)];
    if(currentTask === 'Shape'){
      const shape = shapes[Math.floor(Math.random()*shapes.length)];
      trials.push({
        type: jsPsychHtmlKeyboardResponse,
        stimulus: `<div class="instruction-text">Task: <b>Shape</b></div><div class="stimulus-large">${shape}</div>`,
        choices: ['arrowleft','arrowright'],
        data: {task:'Switch', subtask:'Shape', stimulus_display: shape, condition: condition},
        on_finish: function(d){
          // left= circle, right= square
          d.correct = (d.stimulus_display === 'circle' && d.response === 'arrowleft') ||
                      (d.stimulus_display === 'square' && d.response === 'arrowright');
        },
        trial_duration: 2500
      });
    } else {
      const color = colors[Math.floor(Math.random()*colors.length)];
      trials.push({
        type: jsPsychHtmlKeyboardResponse,
        stimulus: `<div class="instruction-text">Task: <b>Color</b></div><div class="stimulus-large" style="color:${color}">${color}</div>`,
        choices: ['arrowleft','arrowright'],
        data: {task:'Switch', subtask:'Color', stimulus_display: color, condition: condition},
        on_finish: function(d){
          // left = red, right = blue
          d.correct = (d.stimulus_display === 'red' && d.response === 'arrowleft') ||
                      (d.stimulus_display === 'blue' && d.response === 'arrowright');
        },
        trial_duration: 2500
      });
    }
  }
  return trials;
}

/* ---------- SEND DATA TO GOOGLE SHEETS ---------- */
const send_results = {
  type: jsPsychCallFunction,
  func: function(){
    // Prepare an array of row-like objects expected by the Google Script
    const all = jsPsych.data.get().filter({trial_type: 'jspsych-html-keyboard-response'}).values(); // get keyboard-response trials
    const rows = all.map(r => {
      return {
        timestamp: r.time_elapsed || Date.now(),
        task: r.task || r.data?.task || '',
        stimulus: r.stimulus_display || r.stimulus || '',
        response: r.response || '',
        correct: r.correct === undefined ? '' : r.correct,
        rt: r.rt || '',
        condition: r.condition || condition,
        // include questionnaire-demographics as properties already recorded
        age: r.age || '',
        gender: r.gender || '',
        alertness: r.alertness || '',
        sleep: r.sleep || '',
        timeofday: r.timeofday || '',
        focus: r.focus || '',
        caffeine: r.caffeine || '',
        distractions: r.distractions || '',
        notes: r.notes || ''
      };
    });

    // POST to your Apps Script endpoint
    try {
      fetch(SEND_RESULTS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(rows)
      });
    } catch(e){
      console.warn('Failed to send results (caught):', e);
    }

    // also save a local CSV as backup
    jsPsych.data.get().localSave('csv','music_attention_backup.csv');
  }
};

/* ---------- DEBRIEF ---------- */
const debrief = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <div class="main-card">
      <div class="title">Thank you!</div>
      <div class="subtitle">Your responses have been recorded.</div>
      <div class="instruction-text">
        <p>You may now close this tab. If you would like a copy of your data, the researcher will provide it on request.</p>
      </div>
    </div>`,
  choices: "NO_KEYS",
  trial_duration: 6000
};

/* ---------- BUILD TIMELINE & RUN ---------- */
const timeline = [];

// preload & initial pages
timeline.push(preload);
timeline.push(landing);
timeline.push(consent);
timeline.push(headphone_check);
timeline.push(pre_questionnaire);

// start background music after participant interacted with the page (headphone check & questionnaire)
timeline.push(start_music);

// tasks (with instructions before each)
timeline.push(flanker_instructions);
timeline.push(...makeFlankerTrials(24));
timeline.push(gonogo_instructions);
timeline.push(...makeGoNoGoTrials(40, 0.7));
timeline.push(switching_instructions);
timeline.push(...makeSwitchTrials(30));

// send results and debrief
timeline.push(send_results);
timeline.push(debrief);

/* Run */
jsPsych.run(timeline);

