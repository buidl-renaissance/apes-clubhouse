import Head from "next/head";
import type { GetServerSideProps } from "next";
import styled from "styled-components";
import { Layout } from "@/components/Layout";
import { classes, links, linktreeLabels, membershipExtras, SITE_NAME } from "@/lib/content";
import { getPageProps, type PageProps } from "@/lib/pageData";

const Title = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 5vw, 3.4rem);
  letter-spacing: -0.03em;
`;

const Lead = styled.p`
  max-width: 68ch;
  margin: 12px 0 0;
  color: ${({ theme }) => theme.muted};
  font-size: 1.05rem;
  line-height: 1.55;
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
`;

const Card = styled.li`
  padding: 18px 16px;
  border-radius: 14px;
  background: ${({ theme }) => theme.bgRaised};
  border: 1px solid ${({ theme }) => theme.line};
  font-weight: 700;
`;

const Section = styled.section`
  margin-top: 36px;
`;

const Heading = styled.h2`
  margin: 0;
  font-size: 1.35rem;
`;

const Price = styled.p`
  margin: 10px 0 0;
  font-size: 1.6rem;
  font-weight: 700;

  span {
    display: block;
    margin-top: 4px;
    font-size: 0.95rem;
    font-weight: 500;
    color: ${({ theme }) => theme.muted};
  }
`;

const List = styled.ul`
  margin: 12px 0 0;
  padding-left: 1.1rem;
  color: ${({ theme }) => theme.muted};
  line-height: 1.6;
`;

const Out = styled.a`
  display: inline-flex;
  margin-top: 14px;
  color: ${({ theme }) => theme.leaf};
  font-weight: 700;
`;

export default function ClassesPage({ members, membersError }: PageProps) {
  return (
    <Layout members={members} membersError={membersError}>
      <Head>
        <title>Classes · {SITE_NAME}</title>
      </Head>
      <Title>Classes</Title>
      <Lead>
        The Glow Beauty LLC membership page lists these classes for all levels, and says there are
        multiple classes daily and up to five days of training per week with Coach Sensei. A
        standing weekly timetable is not published on that page.
      </Lead>
      <Grid>
        {classes.map((name) => (
          <Card key={name}>{name}</Card>
        ))}
      </Grid>

      <Section>
        <Heading>Membership</Heading>
        <Price>
          $100
          <span>Gym memberships, 3 days per week. Sold by Glow Beauty LLC.</span>
        </Price>
        <Lead>
          That same page says these are available and not included in the membership:{" "}
          {membershipExtras.join(", ")}.
        </Lead>
        <Out href={links.glowMembership}>Open the membership page</Out>
      </Section>

      <Section>
        <Heading>On the Linktree</Heading>
        <Lead>
          The Russell directory’s learn-more link goes to Linktree. These are the labels on that
          page, including the spelling used there.
        </Lead>
        <List>
          {linktreeLabels.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </List>
        <Out href={links.linktree}>linktr.ee/senseitheplantbasedgorilla</Out>
      </Section>

      <Section>
        <Heading>Eventbrite</Heading>
        <Lead>
          Train with Sensei lists sessions at the clubhouse on Eventbrite. The listing up now is
          free health testing, with dates from September 22, 2026 through December 29, 2026.
        </Lead>
        <Out href={links.eventbriteOrg}>Train with Sensei on Eventbrite</Out>
      </Section>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps<PageProps> = (ctx) => getPageProps(ctx);
