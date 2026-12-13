import Head from "next/head";
import Image from "next/image";
import type { GetServerSideProps } from "next";
import styled from "styled-components";
import { Layout } from "@/components/Layout";
import { directoryAddress, links, publishedAddress, SITE_NAME, testingPhone } from "@/lib/content";
import { getPageProps, type PageProps } from "@/lib/pageData";

const Title = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 5vw, 3.4rem);
  letter-spacing: -0.03em;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 24px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.section`
  padding: 18px 16px;
  border-radius: 14px;
  background: ${({ theme }) => theme.bgRaised};
  border: 1px solid ${({ theme }) => theme.line};

  h2 {
    margin: 0;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.leaf};
  }

  p {
    margin: 10px 0 0;
    font-size: 1.15rem;
    line-height: 1.4;
  }

  a {
    color: ${({ theme }) => theme.leaf};
    font-weight: 700;
  }
`;

const Event = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 420px) 1fr;
  gap: 18px;
  margin-top: 28px;
  align-items: start;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }

  img {
    width: 100%;
    height: auto;
    border-radius: 14px;
    display: block;
  }

  h2 {
    margin: 0;
    font-size: 1.4rem;
  }

  p {
    margin: 10px 0 0;
    color: ${({ theme }) => theme.muted};
    line-height: 1.55;
  }
`;

const Phone = styled.a`
  display: inline-flex;
  margin-top: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

export default function VisitPage({ members, membersError }: PageProps) {
  return (
    <Layout members={members} membersError={membersError}>
      <Head>
        <title>Visit · {SITE_NAME}</title>
      </Head>
      <Title>Visit</Title>
      <Grid>
        <Card>
          <h2>How Train with Sensei and Glow Beauty LLC list it</h2>
          <p>
            {publishedAddress.street}
            <br />
            {publishedAddress.city}
            <br />
            {publishedAddress.place}
          </p>
          <p>
            <a href={links.maps}>Map this address</a>
          </p>
        </Card>
        <Card>
          <h2>How the Russell directory lists it</h2>
          <p>{directoryAddress}</p>
          <p>Detroit, MI 48211</p>
        </Card>
      </Grid>

      <Event>
        <Image
          src="/images/health-testing.jpg"
          alt="Sensei’s Health and Wellness graphic for free health testing. It says to text (734) 658-2485 to reserve a spot."
          width={1774}
          height={887}
        />
        <div>
          <h2>Free health testing</h2>
          <p>
            Train with Sensei is listing free health testing at Ape’s clubhouse (mind, body, spirit
            gym), inside the Art Building. The Eventbrite page runs across dates from September 22,
            2026 through December 29, 2026. The graphic says to text to reserve a spot.
          </p>
          <Phone href="tel:+17346582485">{testingPhone}</Phone>
          <p>
            <a href={links.healthTesting}>Open the Eventbrite listing</a>
          </p>
        </div>
      </Event>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps<PageProps> = (ctx) => getPageProps(ctx);
