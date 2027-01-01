import type { Metadata } from "next";
import { LegalShell } from "@/components/site/legal-shell";
import { ProseHeading } from "@/components/ui/prose";
import { CONTACT, FOUNDATION_NAME } from "@/lib/sites";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms of use and terms of sale for the Assoutudeen Prophetic Medicine Foundation website.",
};

export default function TermsPage() {
  return (
    <LegalShell
      title="Terms"
      standfirst="The terms on which you use this site, give to the foundation, and buy from us."
    >
      <ProseHeading>Using this site</ProseHeading>
      <p>
        This site is run by {FOUNDATION_NAME}, {CONTACT.address}. By using it you accept
        these terms. If you do not accept them, please do not use the site.
      </p>

      <ProseHeading>What this site is not</ProseHeading>
      <p>
        Nothing on this site is medical advice, and nothing here is a diagnosis. Our
        writing on prophetic medicine is educational: it quotes the Qur&apos;an, the
        Sunnah and classical scholarship, and it does not claim that any food or remedy
        treats, prevents or cures a disease. Speak to a qualified doctor about any health
        condition, and do not stop prescribed treatment on the strength of anything you
        read here.
      </p>

      <ProseHeading>Donations</ProseHeading>
      <ul>
        <li>
          A donation given for a stated purpose is used for that purpose. Where a case
          closes with money left over, the surplus is recorded and used for other
          assistance, and reported in the annual accounts.
        </li>
        <li>
          Zakat is held as a separate fund and given only to recipients eligible under the
          eight Qur&apos;anic categories.
        </li>
        <li>
          Donations are not generally refundable. Where a payment is made in error, tell
          us within 14 days and we will do what we reasonably can, provided the money
          has not already been disbursed to a beneficiary.
        </li>
      </ul>

      <ProseHeading>Terms of sale</ProseHeading>
      <p>
        These apply to the book and to honey bought through the Assoutudeen Honey
        Enterprise.
      </p>
      <ul>
        <li>
          Prices are in Nigerian naira. Delivery is charged separately — see the
          delivery policy.
        </li>
        <li>
          Your order is an offer to buy. A contract exists when we confirm the order, not
          when you submit it. If an item is unavailable we will tell you and refund in
          full.
        </li>
        <li>
          Payment is by bank transfer, to the account we give you when we confirm your
          order. We do not take card payments on this site, and we will never ask for
          your card details.
        </li>
        <li>
          Where an item is out of stock after you have paid, we will offer you the next
          print run or a full refund, whichever you prefer.
        </li>
      </ul>

      <ProseHeading>Classes at the Dawah Institute</ProseHeading>
      <p>
        Classes are free and open to everyone. There is no enrolment, no fee and
        nothing to withdraw from — come to what you can, and the recordings are there
        for what you miss. We issue no certificates.
      </p>

      <ProseHeading>Consultations</ProseHeading>
      <p>
        Conversations about prophetic medicine are offered as scholarship, not as
        medical practice. They are not a diagnosis, they do not replace seeing a
        doctor, and nothing said in one should be taken as a reason to stop or delay
        prescribed treatment. No fee is charged for them.
      </p>

      <ProseHeading>Wholesale and distribution</ProseHeading>
      <p>
        Wholesale supply and the ambassador programme are governed by a separate written
        agreement between you and the Honey Enterprise. It is a commercial contract
        rather than a web page, and it is not covered by these terms.
      </p>

      <ProseHeading>Liability</ProseHeading>
      <p>
        We are responsible for what we sell and what we publish. Where something is our
        fault, we will put it right — replace it, refund it, or correct it. We are not
        responsible for how a third party behaves, for a delivery service&apos;s own
        failures beyond replacing the goods, or for a decision someone takes about their
        health without seeing a doctor. Nothing here limits liability that Nigerian law
        does not allow us to limit.
      </p>

      <ProseHeading>Governing law</ProseHeading>
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria, and the
        courts of Osun State have jurisdiction.
      </p>

      <ProseHeading>Contact</ProseHeading>
      <p>
        Questions about these terms: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    </LegalShell>
  );
}
