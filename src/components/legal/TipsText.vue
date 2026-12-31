<script setup lang="ts">
import { SUPPORT_EMAIL } from '@/content'
</script>

<template>
  <div class="legal-body">
    <h2>What a tip is</h2>
    <p>
      4TRACK is free and every feature is available to everyone. The tip jar, on the Info tab of the
      app, lets you send an optional donation to the person who makes it. A tip does not unlock
      features, content or services, and it is not required to use any part of the app.
    </p>

    <h2>One-time tips</h2>
    <p>
      One-time tips are consumable in-app purchases, offered in three amounts. They are charged once
      to your Apple Account through the App Store and are not restored on a new device, because there
      is nothing to restore. They are not refundable by us; refund requests for any App Store purchase
      go to Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
    </p>

    <h2>Monthly tips</h2>
    <p>
      Monthly tips are auto-renewable subscriptions, offered in three amounts, each with a one-month
      period. The price shown in the app is the price for your country, set by the App Store.
    </p>
    <ul>
      <li>Payment is charged to your Apple Account when you confirm the purchase.</li>
      <li>
        The subscription renews automatically each month unless it is cancelled at least 24 hours
        before the end of the current period. Your account is charged for renewal within 24 hours
        before the end of the period, at the price in effect.
      </li>
      <li>
        You can manage or cancel it at any time from the app, under Tip Jar, Manage subscription, or in
        your iPhone&rsquo;s Settings under your name, then Subscriptions. Cancelling stops future
        charges; the current month is not refunded.
      </li>
      <li>A monthly tip unlocks nothing and is not required for any feature.</li>
      <li>Prices may change. A change applies to future renewals and you will be notified by Apple where the law requires it.</li>
    </ul>

    <h2>Privacy</h2>
    <p>
      Apple processes the payment and holds your payment details. We receive no personal information
      about who tipped and cannot see your name, email or card. See the Privacy tab for what the app
      does and does not collect.
    </p>

    <h2>Terms</h2>
    <p>
      Tips are governed by the Terms of Use in the next tab and by Apple&rsquo;s
      <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Licensed Application End User License Agreement</a>.
      Questions: <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>.
    </p>
  </div>
</template>
