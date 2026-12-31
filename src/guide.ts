import {
  whole, splash, tabBar, studio, topBar, ruler, track, header, lanes, transport, sheet, menu, type Shot,
} from '@/scenes'

/**
 * The guide. Every topic is a run of slides; every slide is a number, a title,
 * a few paragraphs, and what the phone shows meanwhile. This is written for the
 * site and follows the app's Help Center, not the other way round.
 */
export interface Slide { id: string; title: string; text: string[]; shot: Shot }
export interface Topic { id: string; n: string; title: string; lede: string; slides: Slide[] }
export interface Group { id: string; title: string; topics: string[]; plain?: boolean }

export const GROUPS: Group[] = [
  { id: 'start', title: 'Getting started', topics: ['getting-around', 'sessions', 'recording'] },
  { id: 'studio', title: 'Studio', topics: ['studio-top-bar', 'transport', 'tracks-fx-vol', 'timeline', 'regions', 'click-track', 'import-audio'] },
  { id: 'share', title: 'Mixes & sharing', topics: ['bounce-mixes', 'share-session'] },
  { id: 'about', title: 'About', topics: ['limits-troubleshooting'], plain: true },
]

const T: Omit<Topic, 'n'>[] = [
  {
    id: 'getting-around',
    title: 'Getting around',
    lede: 'A four-track recorder in two tabs and a studio.',
    slides: [
      {
        id: 'open', title: 'Open the app', shot: splash,
        text: [
          '4TRACK opens on the tape machine. There is no account to make and nothing to set up: the first screen you reach after the splash is your list of sessions, and from there a recording is two taps away.',
          'Everything you make stays on the phone. The app never uploads anything on its own, so there is nothing to sign in to and nothing to sync.',
        ],
      },
      {
        id: 'sessions', title: 'Sessions', shot: whole('sessions', { rx: 6, ry: -12 }),
        text: [
          'The Sessions tab is home. Every song, sketch or idea you record is a session, shown as a cover in a grid. Folders sit at the top of the grid and hold sessions you have sorted; everything else follows, newest first.',
          'Tap a session to open it in the studio. Tap Create Session to start a new one: it is numbered for you and opens straight away with Track 1 armed, ready to record.',
        ],
      },
      {
        id: 'mixes', title: 'Mixes', shot: whole('mixes', { rx: 6, ry: 12, rz: -2 }),
        text: [
          'The Mixes tab holds the finished stereo files you have bounced from your sessions. Each row shows the cover, the name and the length. Tap one to play it, swipe between them, and share any of them from the player or the row menu.',
          'A mix is a plain audio file, so it is also the simplest way to get a song out of the app and into a message, a DAW or a streaming service.',
        ],
      },
      {
        id: 'studio', title: 'The studio', shot: studio(),
        text: [
          'Opening a session takes you into the studio: a ruler, four track lanes, and the transport at the bottom. This is where you record, edit, mix and shape the sound. The rest of this guide is about this one screen and the sheets that open over it.',
          'Everything you do here is saved as you do it. The only Save button in the whole app is for the session name and cover. Quit Session, in the ⋯ menu at the top right, takes you back to the Sessions tab.',
        ],
      },
    ],
  },
  {
    id: 'sessions',
    title: 'Sessions',
    lede: 'Create, find, sort and delete your recordings.',
    slides: [
      {
        id: 'create', title: 'Create a session', shot: whole('sessions', { x: 300, y: 210, z: 2.2, rx: 8, ry: -10 }),
        text: [
          'Tap Create Session at the top of the grid. The new session is numbered for you, so you never have to name anything before you have played a note, and it opens straight into the studio with Track 1 armed.',
          'You can rename it, give it a cover photo, or move it into a folder later, from the ⋯ menu on its cover.',
        ],
      },
      {
        id: 'folders', title: 'Folders', shot: whole('sessions', { x: 200, y: 330, z: 1.7, rx: 6, ry: -10 }),
        text: [
          'Folders keep a long list in order: one for the band, one for ideas, one for covers. A folder shows four of its covers as a tile and the number of sessions inside. Tap it to open it, tap its name at the top to go back.',
          'Sessions are moved into and out of folders from the ⋯ menu on the cover. A session can live in one folder at a time, and deleting a folder never deletes what is in it.',
        ],
      },
      {
        id: 'search', title: 'Search', shot: whole('sessions', { overlay: 'search', x: 240, y: 210, z: 2.0 }),
        text: [
          'The magnifying glass opens a search field above the grid. Type part of a name and the grid filters as you go, across every folder. Tap the X to clear it and get the full list back.',
        ],
      },
      {
        id: 'menu', title: 'The ⋯ menu', shot: whole('sessions', { overlay: 'sessionMenu', y: 470, z: 1.4 }),
        text: [
          'Tap ⋯ on a session cover, or press and hold the cover, for its menu. Open Session loads it in the studio. Edit Session renames it or picks a cover photo from your library. Duplicate Session makes a full copy, audio included, named after the original.',
          'Delete Session removes the session and every recording in it. Deleting is permanent: there is no undo and no trash. Bounce a mix first if you want to keep the result.',
        ],
      },
    ],
  },
  {
    id: 'recording',
    title: 'Recording',
    lede: 'Arm a track, press record, and play along with what you already have.',
    slides: [
      {
        id: 'headphones', title: 'Before you start', shot: transport({ transport: 'idle', armed: 1, x: 60, y: 800, z: 1.9 }),
        text: [
          'Headphones are required to record. Without them the microphone would hear the phone’s own speaker and feed back, so the app keeps the other tracks and the metronome silent while a take runs on the speaker, and tells you first.',
          'Wired headphones or a USB interface give the lowest delay. Bluetooth is fine for listening back, but it adds latency and overdubs can land late. If your headphones disconnect mid-take, recording stops and the take is kept.',
        ],
      },
      {
        id: 'arm', title: 'Arm a track', shot: header(1, { armed: 1 }),
        text: [
          'Tap ARM in a track header, tap the track name, or double-tap an empty part of its lane. The dot and the ARM chip turn red. Only one track is armed at a time; arming another moves the red dot.',
          'Move the playhead to where the take should begin. Tap the ruler to jump there, or drag the red handle.',
        ],
      },
      {
        id: 'record', title: 'Record', shot: transport({ transport: 'recording', armed: 1 }),
        text: [
          'Tap the red button. The other tracks play while you record, so every take is an overdub on top of what is already there. The record button becomes a red stop, and Loop is unavailable until you stop.',
          'Every recording is a new region on the armed track. Recording never overwrites: a second pass over the same bars lands as a second region, and overlapping regions on one track are simply mixed together.',
        ],
      },
      {
        id: 'timing', title: 'Timing is corrected', shot: track(1, { armed: 1, transport: 'recording', x: 150 }),
        text: [
          'When a take starts, the app measures the delay through your headphones and microphone and shifts the new region back by that amount. What you hear yourself play lands where you played it, in time with the other tracks.',
          'Keep the same headphones connected from the moment you press record. Swapping them mid-take changes the delay the app measured.',
        ],
      },
      {
        id: 'stop', title: 'After you stop', shot: studio({ overlay: 'processing', armed: 1 }),
        text: [
          'Tap stop and a short Processing overlay appears while the take is written to disk. Then the playhead returns to where the take began, so you can listen straight away and record again from the same spot.',
          'The take is a region like any other. Crop it, fade it, move it, copy it to another track, or delete it from its hold menu.',
        ],
      },
      {
        id: 'input', title: 'Choosing the input', shot: menu(),
        text: [
          'Open the ⋯ menu at the top right and look under Input to pick the built-in microphone, a headset microphone or a USB interface. The choice is remembered for the session. The menu is disabled while a take is running.',
          'Under Output you can see where sound is going right now and switch on input monitoring, which lets you hear the microphone in wired headphones while you play.',
        ],
      },
    ],
  },
  {
    id: 'studio-top-bar',
    title: 'Studio top bar',
    lede: 'The session name, four switches, and the ⋯ menu.',
    slides: [
      {
        id: 'title', title: 'The session name', shot: topBar({ x: 90 }),
        text: [
          'The top left shows the session’s name. Rename it, or set a cover from your photos, with Edit Session in the ⋯ menu. The name is what the session is listed under in the Sessions tab and what a bounced mix is named after.',
        ],
      },
      {
        id: 'loop', title: 'Loop', shot: topBar({ x: 182, loop: true }),
        text: [
          'The repeat icon makes a two-second loop at the playhead and paints it orange on the ruler. Drag the handle at either end to resize it. Play, and the section repeats until you stop.',
          'Looping a bar is the quickest way to write a part: let it go round while you find the notes, then record over it.',
        ],
      },
      {
        id: 'snap', title: 'Snap', shot: topBar({ x: 226, snap: true }),
        text: [
          'The magnet turns snapping on and off. While it is orange, a region you drag locks onto the ruler grid and onto the edges of other regions, the playhead and the loop handles as it passes them, with a small tap when it lands. The playhead and loop handles snap the same way.',
          'The grid is beats when the metronome is on, otherwise seconds or quarter seconds depending on the zoom. Tap the magnet to place things freely.',
        ],
      },
      {
        id: 'metronome', title: 'Metronome', shot: topBar({ x: 270, click: true }),
        text: [
          'The metronome icon shows a click lane above the tracks and turns the click on. Tempo and time signature live in the lane’s header. With the metronome on, the ruler counts bars and beats instead of seconds.',
        ],
      },
      {
        id: 'notes', title: 'Notes', shot: topBar({ x: 314, overlay: 'notes' }),
        text: [
          'The notes icon opens a full-screen page for lyrics, chords or anything you want to keep with the session. It saves as you type.',
          'Tap the microphone at the bottom and sing or say a line: it is written into the note as you go. Dictation is not available while a take is recording.',
        ],
      },
      {
        id: 'menu', title: 'The ⋯ menu', shot: menu(),
        text: [
          'Everything else is in the ⋯ menu. Quit Session returns to the Sessions tab. Edit Session renames the session or sets its cover. Session Info shows dates, length, takes, tempo, the effects in use and the storage the session takes.',
          'Input and Output choose the microphone and show the output route. Import Audio brings a file onto a track. Bounce Session renders a mix; Share Session sends the whole take as one file. Help Center opens this guide; Tip Jar opens the tip jar. Delete Session is at the bottom, and it asks first.',
        ],
      },
    ],
  },
  {
    id: 'transport',
    title: 'Transport',
    lede: 'Play, record, move around the session, and switch takes.',
    slides: [
      {
        id: 'play', title: 'Play and stop', shot: transport({ transport: 'playing' }),
        text: [
          'The green button plays from the playhead. While playing it becomes an orange stop, and record is unavailable. Stop leaves the playhead where it is, so play again picks up from the same place.',
          'The thin bar underneath is the input level, always live: green is healthy, orange is hot, red is about to clip. The readout on the right is the playhead time, in seconds, or in bars and beats when the metronome is on.',
        ],
      },
      {
        id: 'record', title: 'Record', shot: transport({ transport: 'recording', armed: 1 }),
        text: [
          'The red button records onto the armed track. Without headphones, playback and the metronome are muted during the take so the microphone cannot feed back.',
          'Stop with the same button. The take becomes a region on the armed track, and the playhead returns to where it started.',
        ],
      },
      {
        id: 'skip', title: 'Rewind and forward', shot: transport({ x: 150 }),
        text: [
          'The two skip buttons move one second at a time. Double-tap to jump to the start or the end of the session. Press and hold to scrub, faster the longer you hold.',
        ],
      },
      {
        id: 'takes', title: 'Takes', shot: transport({ overlay: 'takes', x: 90, y: 790, z: 2.0 }),
        text: [
          'A take is a complete version of the session: all four tracks, their effects and automation, and the metronome. Use takes to try a different arrangement or mix without losing the current one. Recordings are shared between takes, so a new take costs no storage.',
          'Tap the take name at the bottom left to switch, create, rename or delete takes. Bounce and Share Session always use the active take. A take received from another phone lands in this menu too, named after the sender’s with “(received)”.',
        ],
      },
      {
        id: 'loop', title: 'Loop', shot: ruler({ loop: true }),
        text: [
          'With Loop on, the orange band on the ruler is what plays, round and round. Drag the orange handles to resize it; the ends stay at least half a second apart. The ruler does not respond to taps while looping, so drag the red handle to seek inside it.',
          'Recording inside a loop records one pass. Stop before the loop ends if you want a clean take.',
        ],
      },
      {
        id: 'help', title: 'Help', shot: transport({ x: 340 }),
        text: [
          'The HELP chip at the right of the transport opens the Help Center inside the app, with the same topics as this guide, screen by screen.',
        ],
      },
    ],
  },
  {
    id: 'tracks-fx-vol',
    title: 'Tracks, FX and volume',
    lede: 'Each of the four tracks has its own effects, volume, pan and EQ.',
    slides: [
      {
        id: 'header', title: 'The track header', shot: header(1, { x: 330 }),
        text: [
          'Every track has a header with its name and three chips. FX opens the effects sheet, VOL opens the mix sheet, ARM makes it the track that records. An orange dot on FX or VOL means that track has been changed from its defaults.',
        ],
      },
      {
        id: 'fx', title: 'The effects sheet', shot: sheet('fx'),
        text: [
          'Tap FX. Every effect is a section: EQ, Echo, Plate and Tape first, then the ten others, each with an ON/OFF switch at the top. Tap a section to open or close it. The dot before a title turns orange when the effect is doing something.',
          'Changes are heard live while the session plays. Each track has six insert slots, and the bounce renders exactly what you heard.',
        ],
      },
      {
        id: 'core', title: 'Echo, Plate and Tape', shot: sheet('fx', { y: 700 }),
        text: [
          'Echo is a delay: MIX sets how much you hear, TIME the gap between repeats, FEEDBACK how many you get. Plate is a reverb, with MIX alone. Tape is a saturation stage: MIX blends it in, DRIVE sets how hard the tape is pushed, so loud peaks round off instead of clipping.',
        ],
      },
      {
        id: 'more', title: 'Ten more effects', shot: sheet('fx', { y: 560 }),
        text: [
          'Room, Hall and Spring are three more reverbs, from a small room to a long hall to a boingy spring. Shimmer is a reverb that climbs an octave. Chorus, Flanger and Phaser are modulation: a detuned copy, a swept comb, six sweeping notches.',
          'Tape Delay is an echo that darkens with every repeat and wobbles with wow and flutter. Compressor evens out levels. Pitch shifts the whole track up or down by up to an octave, with fine control in cents. Touching any slider in a section switches that effect on.',
        ],
      },
      {
        id: 'vol', title: 'Volume and pan', shot: sheet('vol'),
        text: [
          'Tap VOL for the mix sheet. VOLUME runs from −40 to +12 dB in half-decibel steps. PAN runs from L100 through centre to R100. Both can be automated like any effect.',
        ],
      },
      {
        id: 'eq', title: 'The equaliser', shot: sheet('eq'),
        text: [
          'Below volume and pan is a six-band EQ on a graph. Drag a point left or right to change its frequency, up or down to boost or cut. The curve shows the result.',
          'CUT is a low cut from 20 to 500 Hz; drag it fully left to switch it off. L-SHELF and H-SHELF move everything below or above their frequency together. LOW and HIGH are bells at 200 Hz and 4 kHz. MID is a parametric bell with its own width, the Q next to it.',
        ],
      },
      {
        id: 'automation', title: 'Automation', shot: lanes({ automation: true, x: 201, y: 290, z: 1.6 }),
        text: [
          'Every control has an AUTOMATION chip. Tap it and a lane opens on the track, drawn over the regions. Tap the lane to add a point, drag a point to move it, tap it to switch the segment after it between a ramp and a step, press and hold to delete it.',
          'While a control is automated its slider follows the lane and cannot be dragged. SAVE in the track header closes the lane; REMOVE clears it. Automation plays live and is rendered in the bounce.',
        ],
      },
    ],
  },
  {
    id: 'timeline',
    title: 'Timeline and playhead',
    lede: 'Zoom, scroll and move through the session.',
    slides: [
      {
        id: 'zoom', title: 'Zoom and scroll', shot: lanes({ z: 1.1 }),
        text: [
          'Pinch anywhere on the timeline to zoom, from half to four times. Swipe left or right on the ruler or on empty lane space to scroll; the ruler and the tracks move together.',
          'During playback and recording the view follows the playhead. When stopped, it stays where you left it.',
        ],
      },
      {
        id: 'seek', title: 'The playhead', shot: ruler({ x: 220 }),
        text: [
          'Tap the ruler to jump there, or drag the red handle to scrub. Hold the handle near the left or right edge of the screen and the timeline scrolls under your finger.',
          'With Snap on, the handle locks onto the grid, region edges and the loop handles as it passes them. Rewind and Forward in the transport move one second at a time; double-tap them for the start or the end.',
        ],
      },
      {
        id: 'grid', title: 'The ruler', shot: ruler({ click: true, x: 200, y: 165, z: 2.0 }),
        text: [
          'Without the metronome the ruler counts seconds, with quarter-second dots between them. Turn the metronome on and it counts bars and beats instead, and the lane grid follows the tempo.',
        ],
      },
    ],
  },
  {
    id: 'regions',
    title: 'Regions',
    lede: 'Every take and every imported file becomes a clip you can cut, copy, move, flip and delete.',
    slides: [
      {
        id: 'select', title: 'Select a region', shot: track(1, { selected: 1, x: 150, z: 2.3 }),
        text: [
          'Tap a region to select it. It turns orange and the track header reminds you of the gestures: hold for options, drag to move. Tap it again, or tap empty space, to deselect.',
          'Regions on the same track can overlap. Overlapping audio is mixed together, in playback and in the bounce.',
        ],
      },
      {
        id: 'menu', title: 'The hold menu', shot: studio({ selected: 1, overlay: 'regionMenu', x: 150, y: 400, z: 1.4 }),
        text: [
          'Press and hold a region for its menu. Copy takes it for pasting elsewhere. Duplicate drops a copy right after the original. Reverse plays it backwards and flips the waveform. Cut at Playhead splits it where the playhead stands, as long as the playhead is inside it and not within a quarter second of either end.',
          'Crop and Fade put handles on the region. Delete removes it after a confirmation.',
        ],
      },
      {
        id: 'crop', title: 'Crop and fade', shot: track(1, { selected: 1, overlay: 'crop', x: 150, z: 2.6 }),
        text: [
          'Crop shows a handle at each end. Drag them in to trim, out to bring audio back. Nothing is cut from the file, so a crop can always be undone later by dragging the handles out again.',
          'Fade shows handles too. Drag one toward the middle for a longer fade, back to the edge to remove it. The fade draws as a shaded wedge. Every region edge also gets a five-millisecond ramp so edges never click.',
        ],
      },
      {
        id: 'paste', title: 'Copy and paste', shot: track(2, { selected: null, overlay: 'paste' }),
        text: [
          'Copy a region from its hold menu, then press and hold empty space on any track: a PASTE pill appears where your finger was. Tap it and the region lands there.',
          'The copied region survives switching takes and opening another session, so you can carry a part from one take to the next, or from one song into another. Pasting into another session copies the audio with it.',
        ],
      },
      {
        id: 'move', title: 'Move', shot: track(1, { selected: 1, overlay: 'moveTrack', x: 170, z: 1.5 }),
        text: [
          'Drag a region left or right to move it in time, not while playing or recording. With Snap on, either edge locks onto the grid and onto the edges of other regions, the playhead and the loop handles as you drag, with a small tap when it does.',
          'Drag up or down to move the region to another track. Drag below Track 4 and release to delete it.',
        ],
      },
      {
        id: 'undo', title: 'No undo', shot: track(4, { selected: null, overlay: 'deleteRegion', x: 170, z: 1.5 }),
        text: [
          'Cutting, moving and deleting cannot be undone. Duplicate a region first if you want a safety copy, or make a new take before a risky edit. Cropping is the exception: it never touches the file.',
        ],
      },
    ],
  },
  {
    id: 'click-track',
    title: 'Metronome',
    lede: 'A click with its own lane, time signature and tempo.',
    slides: [
      {
        id: 'on', title: 'Turn it on', shot: ruler({ click: true, x: 200, y: 165, z: 2.0 }),
        text: [
          'Tap the metronome icon at the top of the studio. A lane appears above the tracks and the click plays with playback and recording. One dot per beat; the larger dot is the downbeat.',
        ],
      },
      {
        id: 'tempo', title: 'Tempo and time signature', shot: sheet('bpm', { click: true }),
        text: [
          'The chips in the lane header set the time signature and the tempo. Tap the BPM chip for the tempo sheet: 40 to 240 BPM, with − and + for single steps or the slider for big moves.',
          'Metronome settings are saved with each session. The click is never included in a bounce.',
        ],
      },
      {
        id: 'grid', title: 'The beat grid', shot: ruler({ click: true, snap: true, x: 300, y: 165, z: 2.2 }),
        text: [
          'With the metronome on, the ruler, the lane grid and the time readout count bars and beats, and Snap locks regions, the playhead and the loop handles to the nearest beat.',
        ],
      },
    ],
  },
  {
    id: 'import-audio',
    title: 'Import audio',
    lede: 'Bring a file into a track and trim it on the way in.',
    slides: [
      {
        id: 'pick', title: 'Pick a file', shot: menu(),
        text: [
          'Open the ⋯ menu and tap Import Audio. Pick an M4A, MP3, WAV or AIFF from Files, one at a time. Voice memos and files from other apps work the same way once they are in Files.',
        ],
      },
      {
        id: 'trim', title: 'Trim', shot: sheet('import'),
        text: [
          'The import sheet shows the file’s waveform. Drag the orange circles to set the start and the end; Play Preview plays only that part. Up to six minutes can come in. The duration turns red and Import is disabled until the selection is short enough.',
        ],
      },
      {
        id: 'track', title: 'Choose a track', shot: sheet('import', { y: 700, z: 1.6 }),
        text: [
          'Pick which of the four tracks receives the region, then tap Import. The file is converted to the session format and placed at the playhead as a normal region, ready to crop, move or process like any take.',
        ],
      },
    ],
  },
  {
    id: 'bounce-mixes',
    title: 'Bounce and mixes',
    lede: 'Render a session to a stereo file, then play and share it from the Mixes tab.',
    slides: [
      {
        id: 'bounce', title: 'Bounce a session', shot: studio({ overlay: 'bouncing' }),
        text: [
          'Open the ⋯ menu and tap Bounce Session. All four tracks are rendered with their volume, pan, EQ, effects and automation, exactly as you heard them, into a stereo file. The whole session is bounced, from the start to the last region. The metronome is not included.',
          'While it renders, a card at the bottom of the screen asks whether you enjoy 4TRACK and opens the tip jar. When it finishes, Go to Mix takes you straight to the result.',
        ],
      },
      {
        id: 'mixes', title: 'The Mixes tab', shot: whole('mixes', { y: 330, z: 1.6 }),
        text: [
          'Every bounce lands here with the session’s cover, name and length. Tap a row to open the player. Press and hold a row, or tap its ⋯, to share the file, rename it or delete it.',
        ],
      },
      {
        id: 'player', title: 'The player', shot: whole('player'),
        text: [
          'The player shows the artwork large. Swipe it left or right for the next or previous mix. Play and stop with the green button, restart with the skip button, and share with the arrow: the iOS share sheet with the audio file, to AirDrop, Files, Messages or another app.',
          'Swipe down, or tap the chevron at the top, to close the player.',
        ],
      },
    ],
  },
  {
    id: 'share-session',
    title: 'Share a session',
    lede: 'Send a session to another 4TRACK user as one file, and open the ones you receive.',
    slides: [
      {
        id: 'send', title: 'Send a take', shot: studio({ overlay: 'share', y: 620, z: 1.3 }),
        text: [
          'Share Session, in the ⋯ menu, packs the active take and its recordings into a single .tapelab file and hands it to the iOS share sheet. AirDrop is the quickest way between two phones in the same room; Messages, Mail and Files work too. Expect a few megabytes per minute of recorded audio.',
        ],
      },
      {
        id: 'travels', title: 'What travels', shot: transport({ overlay: 'takes', x: 90, y: 790, z: 2.0 }),
        text: [
          'The file holds the active take: all four tracks, their effects and automation, the metronome settings, the recordings that take uses, and the cover photo. Other takes, bounced mixes and notes stay on your phone.',
        ],
      },
      {
        id: 'receive', title: 'Receive one', shot: studio({ overlay: 'takeReceived' }),
        text: [
          'Tap a .tapelab file in Messages, Mail or Files, or accept it over AirDrop, and 4TRACK opens and imports it. If the session is new to your phone it appears in Sessions with the sender’s take as its only take. If you already have the session, the sender’s version is added as a new take named after theirs, with “(received)”, and your own takes are untouched.',
        ],
      },
      {
        id: 'together', title: 'Working together', shot: transport({ overlay: 'takes', x: 90, y: 790, z: 2.0 }),
        text: [
          'Pass the file back and forth. Each round trip arrives as a new take, so nothing is ever overwritten and you can compare versions from the takes menu. Recordings both of you already have are reused, so the session does not grow with every exchange.',
          'Switch between your take and the received one to compare. Regions cannot be copied between takes, so pick one and carry on from it. Make your final take active and share again.',
        ],
      },
    ],
  },
  {
    id: 'about',
    title: 'About 4TRACK',
    lede: 'A four-track tape recorder for iPhone, made by one person.',
    slides: [
      {
        id: 'what', title: 'What it is', shot: splash,
        text: [
          '4TRACK is a four-track recorder in the spirit of the cassette portastudio: arm a track, press record, play. It is built for catching an idea in the minute it arrives, not for finishing an album, though people do that too.',
          'Under the tape-inspired surface is a modern engine: 48 kHz float audio, sample-accurate playback across the four tracks, fourteen effects rendered live and in the bounce, latency measured and corrected on every take.',
        ],
      },
      {
        id: 'who', title: 'Who makes it', shot: whole('info', { y: 300, z: 1.3 }),
        text: [
          'One person, in Montr\u00e9al. There is no company behind it, no investors, and no roadmap written for a dashboard. Decisions are made for the people recording with it.',
          'Every message to hello@4track.app is read by that same person. Bugs, ideas and songs are all welcome.',
        ],
      },
      {
        id: 'free', title: 'Free, and staying free', shot: whole('info', { overlay: 'tipJar', y: 360, z: 1.3 }),
        text: [
          'Every feature is free for everyone. There is no Pro tier, no trial, nothing to unlock, and version 2.0 removed the last of it. The only purchase in the app is the tip jar, and a tip changes nothing.',
          'Nothing you record leaves your phone unless you send it. No account, no analytics, no servers.',
        ],
      },
    ],
  },
  {
    id: 'limits-troubleshooting',
    title: 'Troubleshooting',
    lede: 'What the app will and will not do, and why a recording might stop.',
    slides: [
      {
        id: 'limits', title: 'Limits', shot: studio(),
        text: [
          'Four tracks per session. Eight minutes per session; recording stops and keeps the take at 8:00. Imports up to six minutes after trimming. Headphones required to record. No undo: deleting a region, session or mix is permanent. No background audio: playback and recording stop when you leave the app.',
        ],
      },
      {
        id: 'stopped', title: 'Recording stopped by itself', shot: studio({ overlay: 'diskFull' }),
        text: [
          'The app stops and keeps the current take when something interrupts it: headphones or the audio interface were unplugged, a phone call, Siri or another app took over audio, the storage filled up, or the playhead reached 8:00.',
          'About 100 MB of free space is needed to record. When storage runs out the app says so and the take so far is saved.',
        ],
      },
      {
        id: 'latency', title: 'Timing and latency', shot: transport({ transport: 'recording', armed: 1 }),
        text: [
          'Use wired headphones. Bluetooth adds delay and forces a larger audio buffer. Latency is measured when a take starts and the region is shifted to compensate, so keep the same headphones connected before you press record.',
        ],
      },
      {
        id: 'mic', title: 'Microphone permission', shot: transport({ transport: 'idle', y: 830, z: 2.4 }),
        text: [
          'If the level meter stays empty and record does nothing, the app was not allowed to use the microphone. Open the iOS Settings app, go to Privacy & Security, then Microphone, and turn on 4TRACK.',
        ],
      },
      {
        id: 'files', title: 'Where your files are', shot: whole('mixes'),
        text: [
          'Recordings and mixes are stored privately inside the app. They are not visible in the Files app and never leave the phone unless you send them. Use Bounce Session and Share Mix to get audio out, or Share Session to keep a copy of a whole take, and keep a copy of anything important.',
          'Sessions from earlier versions open as they were. The first time one is saved by this version, the original file is kept alongside as a backup.',
        ],
      },
    ],
  },
]

export const TOPICS: Topic[] = T.map((t, i) => ({ ...t, n: String(i + 1).padStart(2, '0') }))
export const topicById = (id: string) => TOPICS.find((t) => t.id === id)
export const isPlain = (id: string) => GROUPS.some((g) => g.plain && g.topics.includes(id))
