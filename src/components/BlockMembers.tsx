import { useEffect, useState } from "react";
import styled from "styled-components";
import type { BlockMember } from "@/lib/blockMembers";

interface AuthUser {
  fid?: number;
  username?: string;
  renaissanceUserId?: number;
}

interface AuthContext {
  user?: AuthUser;
}

function readSignedInApp(): boolean {
  if (typeof window === "undefined") return false;
  const host = window as Window & {
    __renaissanceAuthContext?: AuthContext;
    getRenaissanceAuth?: () => AuthContext | null;
  };
  const user = (host.__renaissanceAuthContext || host.getRenaissanceAuth?.() || null)?.user;
  if (!user) return false;
  return (
    (typeof user.fid === "number" && user.fid !== 0) ||
    Boolean(user.renaissanceUserId) ||
    Boolean(user.username)
  );
}

function useSignedInApp() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const sync = () => setSignedIn(readSignedInApp());
    sync();
    window.addEventListener("farcaster:context:ready", sync);
    window.addEventListener("farcaster:context:updated", sync);
    const interval = window.setInterval(sync, 400);
    const stop = window.setTimeout(() => window.clearInterval(interval), 8000);
    return () => {
      window.removeEventListener("farcaster:context:ready", sync);
      window.removeEventListener("farcaster:context:updated", sync);
      window.clearInterval(interval);
      window.clearTimeout(stop);
    };
  }, []);

  return signedIn;
}

const Bar = styled.nav`
  position: fixed;
  z-index: 40;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-wrap: nowrap;
  align-items: flex-start;
  gap: 14px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
  background: ${({ theme }) => theme.bg};
  border-top: 1px solid ${({ theme }) => theme.leaf};
  -webkit-overflow-scrolling: touch;
`;

const Tile = styled.a`
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 72px;

  @media (min-width: 768px) {
    width: 152px;
  }
  text-decoration: none;
  color: ${({ theme }) => theme.text};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.leaf};
    outline-offset: 3px;
    border-radius: 14px;
  }
`;

const Icon = styled.span`
  display: block;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.line};
  overflow: hidden;
  background: #000;

  img {
    display: block;
    width: 52px;
    height: 52px;
    object-fit: cover;
  }

  @media (min-width: 768px) {
    width: 132px;
    height: 132px;
    border-radius: 28px;

    img {
      width: 132px;
      height: 132px;
    }
  }
`;

const Name = styled.span`
  margin-top: 4px;
  max-width: 72px;

  @media (min-width: 768px) {
    max-width: 152px;
  }
  overflow: hidden;
  font-size: 10px;
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
  text-overflow: ellipsis;
`;

export function BlockMembers({ members }: { members: BlockMember[]; error?: string }) {
  const signedIn = useSignedInApp();
  const visible = members.filter((member) => member.logoUrl && member.websiteUrl && member.name);

  useEffect(() => {
    if (!signedIn || visible.length === 0) return;
    const previous = document.body.style.paddingBottom;
    const applyPad = () => {
      const wide = window.matchMedia("(min-width: 768px)").matches;
      document.body.style.paddingBottom = wide
        ? "calc(180px + env(safe-area-inset-bottom, 0px))"
        : "calc(92px + env(safe-area-inset-bottom, 0px))";
    };
    applyPad();
    const wideQuery = window.matchMedia("(min-width: 768px)");
    wideQuery.addEventListener("change", applyPad);
    return () => {
      wideQuery.removeEventListener("change", applyPad);
      document.body.style.paddingBottom = previous;
    };
  }, [signedIn, visible.length]);

  if (!signedIn || visible.length === 0) return null;

  return (
    <Bar aria-label="Block Members" data-russell-members="in-app">
      {visible.map((member) => (
        <Tile key={member.slug || member.websiteUrl} href={member.websiteUrl} aria-label={member.name}>
          <Icon>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={member.logoUrl} alt="" width={52} height={52} />
          </Icon>
          <Name>{member.name}</Name>
        </Tile>
      ))}
    </Bar>
  );
}
