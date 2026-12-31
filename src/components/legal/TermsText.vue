<script setup lang="ts">
import { SUPPORT_EMAIL } from '@/content'
</script>

<template>
  <div class="legal-body">

    <h2>The app</h2>
    <p>
      4TRACK is a four-track audio recorder for iPhone, distributed through the Apple App Store.
      By installing or using it you agree to these terms and to Apple&rsquo;s
      <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Licensed Application End User License Agreement</a>,
      which applies to every app on the App Store. Where the two differ, Apple&rsquo;s agreement
      wins.
    </p>

    <h2>Your recordings</h2>
    <p>
      Everything you record, import, edit or bounce in 4TRACK belongs to you. We claim no rights
      in it and never receive it. You are responsible for having the right to record and share
      whatever you record and share.
    </p>

    <h2>Free, with a tip jar</h2>
    <p>
      Every feature of the app is free. The only purchases in the app are tips: optional
      donations that unlock nothing and change nothing in the app.
    </p>
    <ul>
      <li>
        <b>One-time tips</b> are consumable in-app purchases. They are a gift and are not
        refundable by us; refund requests for any App Store purchase go to Apple at
        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
      </li>
      <li>
        <b>Monthly tips</b> are auto-renewable subscriptions billed to your Apple Account at the
        price shown in the app. They renew every month unless cancelled at least 24 hours before
        the end of the current period. You can manage or cancel them in the app under Tip Jar,
        Manage subscription, or in your iPhone&rsquo;s Settings under your name, Subscriptions.
        Cancelling stops future charges; the current month is not refunded.
      </li>
      <li>Prices are set per country by the App Store and may change. A change applies to future payments only.</li>
    </ul>

    <h2>No warranty</h2>
    <p>
      The app is provided as is. It is made by one person and tested carefully, but audio
      software on a phone depends on the phone, its headphones and its other apps. We do not
      promise it will be free of errors, and you should keep copies of anything important by
      bouncing a mix or sharing a session.
    </p>

    <h2>Limitation of liability</h2>
    <p>
      To the extent the law allows, we are not liable for lost recordings, lost time or any
      indirect damage arising from the app. Where liability cannot be excluded, it is limited to
      the amount you paid us in the twelve months before the claim, which for a free app with
      optional tips may be nothing.
    </p>

    <h2>Changes</h2>
    <p>
      We may update these terms; the new version is posted here with a new date. Continuing to
      use the app after a change means you accept it.
    </p>

    <h2>Law</h2>
    <p>
      These terms are governed by the laws of the Province of Québec and the federal laws of
      Canada applicable there, without regard to conflict-of-law rules.
    </p>

    <h2>Contact</h2>
    <p>
      <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>
    </p>
  </div>
</template>
