// Resources
import type { User } from "@/lib/auth";
import { m } from "@/paraglide/messages";

// Hooks
import { usePostApiUsersLogout } from "@/generated/api";
import { useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";

// Components
import { Button } from "@/components/untitled/base/buttons/button";
import { Avatar } from "@/components/untitled/base/avatar/avatar";
import { Dropdown } from "@/components/untitled/base/dropdown/dropdown";
import { Button as BaseButton } from "react-aria-components";
import { AvatarLabelGroup } from "@/components/untitled/base/avatar/avatar-label-group";

// Icons
import {
  Settings,
  User as UserIcon,
  Shield,
  SquareArrowRightExit,
  House,
  type LucideIcon,
} from "lucide-react";

/** The properties for the header component. */
export interface HeaderProperties {
  user: User;
  repository: RepositoryStatistics;
}

/** The statistics of the repository. */
export interface RepositoryStatistics {
  stars: number;
  path: string;
}

/** A navigation item to be displayed in the header. */
export interface NavigationItem {
  text: string;
  path: string;
  icon?: LucideIcon;
}

/** A dropdown navigational item to be displayed in the dropdown menu. */
export interface DropdownItem extends NavigationItem {
  key: string;
}

/** The navigation items to be displayed in the header. */
const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    icon: House,
    path: "/",
    text: m["common.home"](),
  },
  {
    icon: Settings,
    path: "/settings",
    text: m["common.settings"](),
  },
];

/** The navigational items to be displayed in the dropdown menu. */
const DROPDOWN_ITEMS: DropdownItem[] = [
  {
    icon: UserIcon,
    key: "P",
    path: "/profile",
    text: "View Profile",
  },
  {
    icon: Settings,
    key: "S",
    path: "/settings",
    text: "Settings",
  },
  {
    icon: Shield,
    key: "A",
    path: "/admin",
    text: "Admin",
  },
];

/** The application's header to display navigation items in. */
const Header = ({ user, repository }: HeaderProperties) => {
  // Hooks
  const navigate = useNavigate();
  const { mutateAsync: logout, isPending: loggingOut } = usePostApiUsersLogout();

  /** Handles the process of revoking the cookie for the user's current session. */
  const handleLogout = useCallback(async () => {
    await logout();
    await navigate({
      to: "/auth/login",
    });
  }, [logout, navigate]);

  return (
    <header
      className={
        "flex h-14 items-center justify-between gap-4 border-b border-secondary px-3 bg-black"
      }
    >
      <nav aria-label={"Dashboard"} className={"flex shrink-0 items-center gap-1"}>
        {NAVIGATION_ITEMS.map((item) => (
          <Button
            href={item.path}
            iconLeading={item.icon}
            key={item.path}
            color={"tertiary"}
            size={"sm"}
          >
            {item.text}
          </Button>
        ))}
      </nav>
      <div className={"flex min-w-0 items-center gap-2"}>
        <div className={"prose"}>
          <p>{`${repository.path} (${repository.stars})`}</p>
        </div>
        <Dropdown.Root>
          <BaseButton className={"cursor-pointer"}>
            <Avatar
              status={"online"}
              size={"sm"}
              initials={user.username.trim().slice(0, 1).toUpperCase()}
            />
          </BaseButton>

          <Dropdown.Popover className={"w-54"}>
            <div className={"flex gap-3 border-b border-secondary p-3"}>
              <AvatarLabelGroup
                size={"md"}
                title={user.username}
                subtitle={user.email}
                status={"online"}
              />
            </div>
            <Dropdown.Menu>
              {DROPDOWN_ITEMS.map((item) => (
                <Dropdown.Item key={item.path} href={item.path} addon={item.key} icon={item.icon}>
                  {item.text}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>

            <div className={"flex flex-col gap-3 border-t border-secondary p-3"}>
              <Button
                isLoading={loggingOut}
                onClick={() => {
                  void handleLogout();
                }}
                color={"secondary"}
                iconLeading={SquareArrowRightExit}
              >
                {"Logout"}
              </Button>
            </div>
          </Dropdown.Popover>
        </Dropdown.Root>
      </div>
    </header>
  );
};

export default Header;
