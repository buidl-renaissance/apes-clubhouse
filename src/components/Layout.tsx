import Link from "next/link";
import { useRouter } from "next/router";
import type { ReactNode } from "react";
import styled from "styled-components";
import { BlockMembers } from "@/components/BlockMembers";
import type { BlockMember } from "@/lib/blockMembers";
import { links, publishedAddress, SITE_NAME } from "@/lib/content";

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  padding: 14px 22px;
  background: rgba(12, 13, 11, 0.92);
  border-bottom: 1px solid ${({ theme }) => theme.line};
  backdrop-filter: blur(10px);
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};
`;

const Mark = styled.img`
  height: 42px;
  width: auto;
  display: block;
`;

const Word = styled.span`
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 0.95rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 8px;
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  text-decoration: none;
  color: ${({ theme, $active }) => ($active ? theme.text : theme.muted)};
  font-weight: 600;
  font-size: 0.92rem;
  padding: 8px 10px;
  border-bottom: 2px solid ${({ theme, $active }) => ($active ? theme.red : "transparent")};

  &:hover {
    color: ${({ theme }) => theme.text};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.leaf};
    outline-offset: 2px;
  }
`;

const Main = styled.main`
  flex: 1;
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto;
  padding: 28px 0 48px;
`;

const Footer = styled.footer`
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto 32px;
`;

const Fine = styled.p`
  margin: 22px 0 0;
  color: ${({ theme }) => theme.faint};
  font-size: 0.82rem;
  line-height: 1.5;
`;

const FineLinks = styled.span`
  a {
    color: ${({ theme }) => theme.muted};
  }
`;

export function Layout({
  children,
  members,
  membersError,
}: {
  children: ReactNode;
  members: BlockMember[];
  membersError?: string;
}) {
  const { pathname } = useRouter();

  return (
    <Shell>
      <Header>
        <Brand href="/">
          <Mark src="/images/sensei-logo.png" alt="Sensei. Visualize, feel, become." />
          <Word>{SITE_NAME}</Word>
        </Brand>
        <Nav aria-label="Site">
          <NavLink href="/classes" $active={pathname === "/classes"}>
            Classes
          </NavLink>
          <NavLink href="/visit" $active={pathname === "/visit"}>
            Visit
          </NavLink>
        </Nav>
      </Header>
      <Main>{children}</Main>
      <Footer>
        <BlockMembers members={members} error={membersError} />
        <Fine>
          {publishedAddress.street}, {publishedAddress.city}. {publishedAddress.place}.{" "}
          <FineLinks>
            <a href={links.directory}>Russell directory</a>
            {" · "}
            <a href={links.glowMembership}>Glow Beauty LLC</a>
            {" · "}
            <a href={links.eventbriteOrg}>Train with Sensei</a>
            {" · "}
            <a href={links.linktree}>Linktree</a>
          </FineLinks>
        </Fine>
      </Footer>
    </Shell>
  );
}
