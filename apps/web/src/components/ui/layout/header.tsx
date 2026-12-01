// Resources
import type { User } from "@/lib/auth";

// Components
import { Button } from "@/components/untitled/base/buttons/button";
import { Avatar } from "@/components/untitled/base/avatar/avatar";
import { Dropdown } from "@/components/untitled/base/dropdown/dropdown";
import { Button as BaseButton } from "react-aria-components";

// Icons
import { Settings, User as UserIcon, Shield, SquareArrowRightExit } from "lucide-react";
import { usePostApiUsersLogout } from "@/generated/api";
import { useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";

/** The properties for the header component. */
export interface HeaderProperties {
  user: User;
}

/** A navigation item to be displayed in the header. */
export interface NavigationItem {
  text: string;
  path: string;
}

/** The navigation items to be displayed in the header. */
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
const Header = ({ user }: HeaderProperties) => {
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
      className={"flex h-14 items-center justify-between gap-4 border-b border-secondary px-3"}
    >
      <nav aria-label={"Dashboard"} className={"flex shrink-0 items-center gap-1"}>
        {NAVIGATION_ITEMS.map((item) => (
          <Button key={item.path} color={"tertiary"} size={"sm"}>
            {item.text}
          </Button>
        ))}
      </nav>
      <div className={"flex min-w-0 items-center gap-2"}>
        <span className={"truncate text-sm font-medium text-secondary"}>{user.username}</span>
        <Dropdown.Root>
          <BaseButton className={"cursor-pointer"}>
            <Avatar size={"sm"} initials={user.username.trim().slice(0, 1).toUpperCase()} />
          </BaseButton>

          <Dropdown.Popover className={"w-54"}>
            <Dropdown.Menu>
              <Dropdown.Item icon={UserIcon}>{"View Profile"}</Dropdown.Item>
              <Dropdown.Item icon={Settings}>{"Settings"}</Dropdown.Item>
              <Dropdown.Item icon={Shield}>{"Admin"}</Dropdown.Item>

              <Dropdown.Separator />
            </Dropdown.Menu>

            <div className={"flex flex-col gap-3 p-3"}>
              <Button
                isLoading={loggingOut}
                onClick={() => {
                  void handleLogout();
                }}
                color={"primary-destructive"}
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
