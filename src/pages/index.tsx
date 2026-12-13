import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import type { GetServerSideProps } from "next";
import styled from "styled-components";
import { Layout } from "@/components/Layout";
import {
  directoryAddress,
  directoryLine,
  glowAbout,
  links,
  publishedAddress,
  SITE_NAME,
} from "@/lib/content";
import { getPageProps, type PageProps } from "@/lib/pageData";

const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(280px, 0.95fr);
  gap: 28px;
  align-items: start;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Figure = styled.figure`
  margin: 0;
`;

const Photo = styled(Image)`
  display: block;
  width: 100%;
  height: auto;
  border-radius: 18px;
  background: #000;
`;

const Caption = styled.figcaption`
  margin-top: 8px;
  color: ${({ theme }) => theme.faint};
  font-size: 0.82rem;
`;

const Kicker = styled.p`
  margin: 8px 0 0;
  color: ${({ theme }) => theme.leaf};
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const Title = styled.h1`
  margin: 10px 0 0;
  font-size: clamp(2.4rem, 6vw, 4.4rem);
  line-height: 0.95;
  letter-spacing: -0.03em;
`;

const Tagline = styled.p`
  margin: 16px 0 0;
  font-size: 1.35rem;
  line-height: 1.35;
`;

const Quote = styled.blockquote`
  margin: 22px 0 0;
  padding-left: 14px;
  border-left: 3px solid ${({ theme }) => theme.red};
  color: ${({ theme }) => theme.muted};
  font-size: 1.02rem;
  line-height: 1.55;
`;

const Cite = styled.p`
  margin: 8px 0 0;
  color: ${({ theme }) => theme.faint};
  font-size: 0.82rem;
  font-style: normal;
`;

const Facts = styled.ul`
  display: grid;
  gap: 12px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
`;

const Fact = styled.li`
  padding: 14px 16px;
  background: ${({ theme }) => theme.bgRaised};
  border: 1px solid ${({ theme }) => theme.line};
  border-radius: 12px;

  strong {
    display: block;
    margin-bottom: 4px;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.leaf};
  }

  span {
    color: ${({ theme }) => theme.text};
    line-height: 1.4;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
`;

const Action = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
  background: ${({ theme }) => theme.red};
  color: #fff;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.leaf};
    outline-offset: 3px;
  }
`;

const Ghost = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
  border: 1px solid ${({ theme }) => theme.line};
  color: ${({ theme }) => theme.text};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.leaf};
    outline-offset: 3px;
  }
`;

const Organizer = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};

  img {
    width: 72px;
    height: 72px;
    object-fit: contain;
    border-radius: 12px;
    background: #000;
  }

  small {
    display: block;
    color: ${({ theme }) => theme.faint};
  }
`;

export default function HomePage({ members, membersError }: PageProps) {
  return (
    <Layout members={members} membersError={membersError}>
      <Head>
        <title>{SITE_NAME}</title>
      </Head>
      <Hero>
        <Figure>
          <Photo
            src="/images/gym.jpg"
            alt="The clubhouse room: hanging flowers and vines, mats on the floor, a red heavy bag, and graffiti on the back wall."
            width={1200}
            height={1200}
            priority
          />
          <Caption>Photo published with the Russell Industrial Center directory listing.</Caption>
        </Figure>
        <div>
          <Kicker>Russell Industrial Center</Kicker>
          <Title>{SITE_NAME}</Title>
          <Tagline>{directoryLine}</Tagline>
          <Quote>
            {glowAbout}
            <Cite>
              Published on the Glow Beauty LLC page for gym memberships, three days per week.
            </Cite>
          </Quote>
          <Facts>
            <Fact>
              <strong>Directory</strong>
              <span>{directoryAddress}</span>
            </Fact>
            <Fact>
              <strong>Train with Sensei and Glow Beauty LLC</strong>
              <span>
                {publishedAddress.street}, {publishedAddress.city}. {publishedAddress.place}.
              </span>
            </Fact>
            <Fact>
              <strong>Coach</strong>
              <span>
                The membership page says workouts are with Coach Sensei. The Eventbrite organizer
                page names Art Foster, also known as Sensei.
              </span>
            </Fact>
          </Facts>
          <Actions>
            <Action href={links.glowMembership}>Membership on Glow Beauty</Action>
            <Ghost href="/classes">Class list</Ghost>
          </Actions>
          <Organizer href={links.eventbriteOrg}>
            <Image src="/images/train-with-sensei.jpg" alt="" width={72} height={72} />
            <span>
              Train with Sensei
              <small>Organizer mark on Eventbrite</small>
            </span>
          </Organizer>
        </div>
      </Hero>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps<PageProps> = (ctx) => getPageProps(ctx);
