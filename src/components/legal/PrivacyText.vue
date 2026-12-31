<script setup lang="ts">
import { SUPPORT_EMAIL } from '@/content'
</script>

<template>
  <div class="legal-body">

    <h2>What the app stores</h2>
    <p>
      Recordings, sessions, mixes, notes, cover photos and settings are stored on your iPhone, in
      the app&rsquo;s own private storage. They are included in your device backup if you back up
      your phone with iCloud or a computer, under Apple&rsquo;s terms. The app has no account
      system and no server; nothing you make is uploaded by the app.
    </p>

    <h2>What the app collects about you</h2>
    <p>
      Nothing. There is no analytics, no advertising identifier, no crash reporting service and no
      third-party SDK that phones home. We do not know who uses the app or how.
    </p>

    <h2>Permissions it asks for</h2>
    <ul>
      <li><b>Microphone</b>, to record. Audio goes straight to a file on your phone.</li>
      <li><b>Photo library</b>, only when you choose a cover photo for a session. The chosen image is copied into the app; the library itself is not read.</li>
      <li>
        <b>Speech recognition</b>, only when you tap the microphone in a session&rsquo;s notes to
        dictate a lyric. Dictation uses Apple&rsquo;s speech recognition, which may process audio
        on Apple&rsquo;s servers under <a href="https://www.apple.com/legal/privacy/">Apple&rsquo;s privacy policy</a>.
        Nothing is sent to us.
      </li>
    </ul>

    <h2>Sharing</h2>
    <p>
      When you share a mix or a session, the file goes wherever you send it, through the iOS share
      sheet, AirDrop, Messages, Mail or another app. That transfer is between you and that
      service. A received session file is opened and stored on your phone like any other session.
    </p>

    <h2>Tips</h2>
    <p>
      The tip jar uses Apple&rsquo;s in-app purchase system. Apple processes the payment and
      holds your payment details; we never see them. We receive no personal information about
      who tipped. Apple&rsquo;s handling of purchase data is described in
      <a href="https://www.apple.com/legal/privacy/">Apple&rsquo;s privacy policy</a>.
      A monthly tip is managed and cancelled through Apple, from your Apple Account settings.
    </p>

    <h2>Children</h2>
    <p>
      The app collects no data from anyone, including children. It is rated for all ages on the
      App Store.
    </p>

    <h2>Changes</h2>
    <p>
      If this policy changes, the new version is posted here with a new date. Because the app
      collects nothing, we expect changes to be rare.
    </p>

    <h2>Contact</h2>
    <p>
      Questions about privacy: <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>.
    </p>
  </div>
</template>
