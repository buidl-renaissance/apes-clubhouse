import type { GetServerSidePropsContext } from "next";
import { loadBlockMembers, requestOrigin, type BlockMember } from "@/lib/blockMembers";

export interface PageProps {
  members: BlockMember[];
  membersError?: string;
}

export async function getPageProps({ req }: GetServerSidePropsContext): Promise<{ props: PageProps }> {
  try {
    const members = await loadBlockMembers(requestOrigin(req));
    return { props: { members } };
  } catch {
    return {
      props: {
        members: [],
        membersError: "Block members could not be loaded.",
      },
    };
  }
}
