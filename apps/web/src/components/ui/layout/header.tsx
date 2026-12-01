// Resources
import type { User } from "@/lib/auth";

// Components
import { Button } from "@/components/untitled/base/buttons/button";
import Card from "../card";
import { AvatarLabelGroup } from "@/components/untitled/base/avatar/avatar-label-group";

export interface HeaderProperties {
  user: User;
}

export interface NavigationItem {
  text: string;
  path: string;
}

const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    path: "/",
    text: "Home",
  },
  {
    path: "/settings",
    text: "Settings",
  },
];

/** The application's header to display navigation items in. */
const Header = ({ user }: HeaderProperties) => (
  <header className={"p-3 w-1/3 mx-auto"}>
    <Card className={"p-2 flex gap-2 justify-between items-center rounded-xl"}>
      <div className={"flex gap-1 items-center"}>
        {NAVIGATION_ITEMS.map((item) => (
          <Button key={item.path} color={"tertiary"}>
            {item.text}
          </Button>
        ))}
      </div>
      <AvatarLabelGroup
        className={"flex-none"}
        size={"md"}
        title={user.username}
        subtitle={user.email}
        initials={user.username
          .trim()
          .split(/\s+/u)
          .map((word) => word[0].toUpperCase())
          .join("")}
      />
    </Card>
  </header>
);

export default Header;
