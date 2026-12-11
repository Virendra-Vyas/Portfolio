import type { Metadata } from "next";
import { evidencePage, getEvidence } from "@/content/evidence";
import { EvidenceDeck } from "@/components/EvidenceDeck/EvidenceDeck";
import { EvidenceGrid } from "@/components/EvidenceGrid/EvidenceGrid";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { Section } from "@/components/Section/Section";
import { Icon } from "@/lib/icons";
import styles from "./page.module.css";

export const metadata: Metadata = { title: evidencePage.title, description: evidencePage.intro };

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function EvidencePage() {
  const { notPublic, overview } = evidencePage;
  return (
    <>
      <PageHeader title={evidencePage.title} intro={evidencePage.intro} />
      {/* The fan, on wider screens; on a phone it would repeat the cards just below it. */}
      <div className={styles.overview}>
        <Section id="overview" copy={overview}>
          <EvidenceDeck
            items={overview.ids.map(getEvidence)}
            labels={evidencePage}
            hint={evidencePage.deck.hint}
            sharesImages
          />
        </Section>
      </div>
      {evidencePage.groups.map((group, index) => (
        <Section
          key={group.heading}
          id={slug(group.heading)}
          copy={{ heading: group.heading, intro: group.intro }}
          tone={index % 2 ? "plain" : "tinted"}
        >
          <EvidenceGrid items={group.ids.map(getEvidence)} labels={evidencePage} />
        </Section>
      ))}
      <Section
        id="not-public"
        copy={{ heading: notPublic.heading, intro: notPublic.intro }}
        tone={evidencePage.groups.length % 2 ? "plain" : "tinted"}
      >
        <ul className={styles.private}>
          {notPublic.items.map((item) => (
            <li key={item.title} className={styles.privateItem}>
              <Icon name="lock" size={18} className={styles.lock} />
              <div>
                <h3 className={styles.privateTitle}>
                  <a href={item.href}>{item.title}</a>
                </h3>
                <p className={styles.privateReason}>{item.reason}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
