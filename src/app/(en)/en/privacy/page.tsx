import type { Metadata } from 'next';

import { Developer, Email, PolicyDate } from '@/components/contact';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Privacy Policy | Compromat',
  description: 'What data the Compromat app processes, why, and how to have it deleted.',
};

export default function PrivacyPage() {
  return (
    <PageShell lang="en" page="privacy/">
      <h1>Privacy Policy</h1>
      <p className="muted">
        Compromat for iOS and Android. Last updated: <PolicyDate lang="en" />
      </p>
      <p>
        The app’s developer and data controller is <Developer lang="en" />. Send privacy questions to <Email lang="en" />.
      </p>

      <h2>In short</h2>
      <ul>
        <li>The app has no accounts, no ads and no ad tracking.</li>
        <li>Player names and answers stay on the phone and are not sent to us.</li>
        <li>The app sends only technical and purchase data, which it needs for payments to work.</li>
      </ul>

      <h2>What stays on your phone</h2>
      <p>
        Player names, scores, votes and results are held in memory while the app is open. They are gone once you close it.
      </p>
      <p>Between launches, the app keeps on your phone:</p>
      <ul>
        <li>a note that you confirmed you are 18 or older, so we don’t ask again. We don’t ask for your date of birth;</li>
        <li>the cards you have already seen, so they repeat less often. This list contains no player names;</li>
        <li>the list of games you bought, so they open offline;</li>
        <li>technical data of the purchase service, including the random identifier described below.</li>
      </ul>
      <p>
        The app does not send us the age note or the list of cards. All of this is removed when you delete the app. If
        backups are turned on, it may be included in your own iCloud or Google backup.
      </p>

      <h2>Data used for purchases</h2>
      <p>
        The App Store and Google Play process payments. We never receive your card number or other payment details. To show
        prices, verify payments and restore purchases, the app uses RevenueCat. When you start the app, buy or restore, it
        automatically sends RevenueCat:
      </p>
      <ul>
        <li>a random identifier that is not linked to your name or email;</li>
        <li>
          on iPhone, the identifier for vendor (IDFV). iOS creates it for apps from the same developer, so it can’t be used
          to track you in other companies’ apps;
        </li>
        <li>your purchase history in the app: what was bought, when and at what price, and the store receipt data;</li>
        <li>
          technical data: IP address and the country derived from it, the country of your store account, the phone’s
          languages and model, system and app versions, and the time of the last launch.
        </li>
      </ul>
      <p>At launch, the identifiers and technical data are sent even if you haven’t bought anything.</p>
      <p>
        We use this data to show prices, unlock the games you bought, answer purchase questions and see overall statistics:
        how many people use the app and what they buy. We do not use it for advertising or sell it to anyone.
      </p>
      <p>
        RevenueCat processes the data on our behalf and is contractually required to protect it at least as well as this
        policy describes. The data is encrypted in transit.
      </p>

      <h2>Legal bases</h2>
      <p>
        We process purchase data to perform our contract with you, that is, to unlock what you paid for. We process
        technical data and statistics based on our legitimate interest in showing prices, keeping purchases working and
        understanding how the app is used.
      </p>

      <h2>Who else processes data</h2>
      <ul>
        <li>
          RevenueCat: <a href="https://www.revenuecat.com/privacy">privacy policy</a>
        </li>
        <li>
          Apple, if you buy in the App Store: <a href="https://www.apple.com/legal/privacy/">privacy policy</a>
        </li>
        <li>
          Google, if you buy in Google Play: <a href="https://policies.google.com/privacy?hl=en">privacy policy</a>
        </li>
      </ul>
      <p>These companies may store data outside your country. RevenueCat stores it in the United States.</p>

      <h2 id="deletion">Retention and deletion</h2>
      <p>
        Data in RevenueCat is kept for as long as it is needed to unlock and restore your games, or until you ask us to
        delete it. Email <Email lang="en" /> with the order number from your store receipt so we can find the record. We will
        reply within 30 days. We cannot delete payment records held by the App Store or Google Play.
      </p>
      <p>
        If you haven’t bought anything, RevenueCat holds only identifiers and technical data. There is no name or
        email, so we can’t tell which record is yours.
      </p>
      <p>To stop the app from sending data, delete it from your phone.</p>
      <p>
        You can also request a copy of your data, have it corrected, object to its processing, or complain to your
        country’s data protection authority.
      </p>

      <h2>Children</h2>
      <p>
        The app is not intended for children. Cards rated 18+ open only after the player confirms their age. We do not
        knowingly collect children’s data. If you believe a child has given us data, contact us and we will delete it.
      </p>

      <h2>This website</h2>
      <p>
        This site has no analytics or ads. It is hosted on GitHub Pages, and GitHub logs visitors’ IP addresses for
        security:{' '}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>.
        If you write to us, we use your email address and message only to reply and help with your question. We will delete
        the conversation if you ask.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, we will publish the new version on this page and update the date at the top.</p>
    </PageShell>
  );
}
