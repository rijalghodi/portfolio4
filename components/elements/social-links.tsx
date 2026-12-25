import Link from "next/link";

import { contactGithubLink, contactLinkedIn } from "@/data/contact";

import { Button } from "../ui/button";
import { IconGithub } from "../ui/icon-github";
import { IconLinkedin } from "../ui/icon-linkedin";
export function SocialLinks() {
  return (
    <div className="flex gap-2">
      <Button variant="plain" size="icon-lg" asChild radius="full" className="hover:text-primary">
        <Link href={contactGithubLink} aria-label="Github" target="_blank" className="">
          <IconGithub />
        </Link>
      </Button>
      <Button variant="plain" size="icon-lg" asChild radius="full" className="hover:text-primary">
        <Link href={contactLinkedIn} aria-label="LinkedIn" target="_blank" className="">
          <IconLinkedin />
        </Link>
      </Button>
    </div>
  );
}
