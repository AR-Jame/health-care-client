import { Button } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import Logo from "@/assets/icons/Logo";
import { Menu } from "lucide-react";
import Link from "next/link";



interface MenuItem {
    id: number;
    title: string;
    url: string;
}

interface NavbarProps {
    menu?: MenuItem[];
}

const PublicNavbar = ({
    menu = [
        {
            id: 1,
            title: "Home",
            url: "/"
        },
        {
            id: 2,
            title: "About Us",
            url: "about-us",
        },
        {
            id: 3,
            title: "Features",
            url: "features",
        },
        {
            id: 4,
            title: "Contact",
            url: "contact",
        },
        {
            id: 5,
            title: "FAQ",
            url: "faq",
        },
    ],
}: NavbarProps) => {

    return (
        <section className="py-4">
            <div className="container mx-auto">
                {/* Desktop Menu */}
                <nav className="hidden justify-between lg:flex">
                    <div className="flex items-center gap-6">
                        <Logo />
                        <div className="flex items-center">
                            <NavigationMenu>
                                <NavigationMenuList>
                                    {menu.map((item) => (renderMenuItem(item)))}
                                </NavigationMenuList>
                            </NavigationMenu>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Link className="cursor-pointer" href={'/login'}>
                            <Button className="">Login</Button>
                        </Link>

                    </div>
                </nav>

                {/* Mobile Menu */}
                <div className="block lg:hidden">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href={'/'}>
                            <Logo />
                        </Link>
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon">
                                    <Menu className="size-4" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="overflow-y-auto">
                                <SheetHeader>
                                    <SheetTitle>
                                        <Logo />
                                    </SheetTitle>
                                </SheetHeader>
                                <div className="flex flex-col gap-6 p-4">
                                    {menu.map((item) => (renderMobileMenuItem(item)))}
                                    <div className="flex flex-col gap-3">
                                        <Link className="cursor-pointer" href={'/login'}>
                                            <Button className="w-full">Login</Button>
                                        </Link>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </section >
    );
};

const renderMenuItem = (item: MenuItem) => {
    return (
        <NavigationMenuItem key={item.id}>
            <Link
                className="bg-background hover:bg-muted hover:text-accent-foreground group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors"
                href={item.url}>
                {item.title}
            </Link>
        </NavigationMenuItem>
    );
};

const renderMobileMenuItem = (item: MenuItem) => {
    return (
        <Link key={item.id} href={item.url} className="text-md font-semibold">
            {item.title}
        </Link>
    );
};


export default PublicNavbar;