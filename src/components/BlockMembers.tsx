import styled from "styled-components";
import type { BlockMember } from "@/lib/blockMembers";

const Block = styled.section`
  width: min(960px, 100%);
  margin: 0 auto;
  padding: 1.5rem 0 0.25rem;
  border-top: 1px solid ${({ theme }) => theme.line};
`;

const Title = styled.h2`
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.leaf};
`;

const Row = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 22px 28px;
  margin-top: 16px;
`;

const Tile = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 104px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};

  &:hover span:first-of-type {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.leaf};
    outline-offset: 4px;
    border-radius: 16px;
  }
`;

const Icon = styled.span`
  display: block;
  width: 66px;
  height: 66px;
  margin-bottom: 6px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.line};
  overflow: hidden;
  background: #000;
  transition: transform 0.15s ease;

  img {
    display: block;
    width: 66px;
    height: 66px;
    object-fit: cover;
  }
`;

const Name = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
`;

const Note = styled.p`
  margin: 12px 0 0;
  color: ${({ theme }) => theme.faint};
  font-size: 0.9rem;
`;

export function BlockMembers({
  members,
  error,
}: {
  members: BlockMember[];
  error?: string;
}) {
  return (
    <Block>
      <Title>Block Members</Title>
      {error ? <Note>{error}</Note> : null}
      {members.length > 0 ? (
        <Row aria-label="Block Members">
          {members.map((member) => (
            <Tile key={member.slug || member.websiteUrl} href={member.websiteUrl}>
              <Icon>
                {/* Logo hosts come from the registry and are not known at build time. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={member.logoUrl} alt="" />
              </Icon>
              <Name>{member.name}</Name>
            </Tile>
          ))}
        </Row>
      ) : null}
    </Block>
  );
}
