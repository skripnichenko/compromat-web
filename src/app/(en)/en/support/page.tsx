import type { Metadata } from 'next';
import Link from 'next/link';

import { Email } from '@/components/contact';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Support | Compromat',
  description: 'How to restore purchases, request a refund and contact Compromat support.',
};

export default function SupportPage() {
  return (
    <PageShell lang="en" page="support/">
      <h1>Support</h1>
      <p className="lead">
        Email us: <Email lang="en" />
      </p>
      <p className="muted">
        Tell us your phone model and what happened. For a purchase question, include the order number from your App Store
        or Google Play receipt.
      </p>

      <h2>How do I restore my purchases?</h2>
      <ol>
        <li>Sign in to the App Store or Google Play with the account you paid from.</li>
        <li>In the app, open any game you haven’t bought and tap the yellow banner «Бесплатно — 10 карточек» (10 free cards).</li>
        <li>At the bottom of the «Полная версия» (Full version) screen, tap «Восстановить покупки» (Restore purchases).</li>
      </ol>
      <p>
        If the app says «Покупок не найдено» (No purchases found), check that you are signed in to the store account you
        paid from.
      </p>

      <h2>I paid, but the game is still locked</h2>
      <p>
        Check your internet connection, restart the app and restore your purchases. If that doesn’t help, send us the
        order number.
      </p>

      <h2>The app says «Покупки сейчас недоступны» (Purchases are unavailable)</h2>
      <p>
        The app couldn’t load prices from the store. Check your internet connection and open the screen again. If the
        message stays, email us.
      </p>

      <h2>How do I get a refund?</h2>
      <p>The store takes the payment and handles refunds:</p>
      <ul>
        <li>
          App Store: <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>
        </li>
        <li>
          Google Play: <a href="https://support.google.com/googleplay/answer/15574897?hl=en">how to request a refund</a>
        </li>
      </ul>

      <h2>What is free?</h2>
      <p>
        Ten cards in each game. They are always the same, and you can replay them as often as you like. Buying a game
        unlocks the rest of its cards and lets you choose categories.
      </p>

      <h2>Is this a subscription?</h2>
      <p>No. You pay once for a single game, or once for all games, including future ones. There are no further charges.</p>

      <h2>Can I move purchases from iPhone to Android?</h2>
      <p>No. A purchase belongs to your store account, so it can’t move between the App Store and Google Play.</p>

      <h2>Do I need an internet connection?</h2>
      <p>Not to play, and games you bought open offline too. You need a connection to buy a game or restore purchases.</p>

      <h2>How do the 18+ cards work?</h2>
      <p>
        They open only after you confirm that you are 18 or older. If you answer «Мне нет 18» (I’m under 18), the free game
        runs without them and the 18+ category stays off.
      </p>
      <p>
        The app remembers the confirmation. To make it ask again, delete and reinstall the app on iPhone, or clear the
        app’s data in the phone settings on Android. Then restore your purchases.
      </p>

      <h2>Why did the player names disappear?</h2>
      <p>The app doesn’t save names. All games share one list while the app is open, and you enter it again after closing the app.</p>

      <h2>How do I delete my data?</h2>
      <p>
        Data on the phone is removed when you delete the app. To delete purchase data, email us with the order number. See
        the <Link href="/en/privacy/#deletion">Privacy Policy</Link> for details.
      </p>
    </PageShell>
  );
}
