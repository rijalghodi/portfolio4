import { Mail } from "lucide-react";
import Link from "next/link";

import { contactGithubLink, contactLinkedIn, contactMailToLink } from "@/data/contact";

import { Button } from "../ui/button";
import { IconGithub } from "../ui/icon-github";
import { IconLinkedin } from "../ui/icon-linkedin";
export function SocialLinks() {
  return (
    <div className="flex gap-2">
      <Button variant="ghost" size="icon-lg" asChild radius="full">
        <Link href={contactGithubLink} aria-label="Github" target="_blank" className="">
          <IconGithub />
        </Link>
      </Button>
      <Button variant="ghost" size="icon-lg" asChild radius="full">
        <Link href={contactLinkedIn} aria-label="LinkedIn" target="_blank" className="">
          <IconLinkedin />
        </Link>
      </Button>
      <Button variant="ghost" size="icon-lg" asChild radius="full">
        <a href={contactMailToLink} aria-label="Email">
          <Mail />
        </a>
      </Button>
    </div>
  );
}
