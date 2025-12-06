import PublicNavbar from "@/components/shared/PublicNavbar";
import { Button } from "@/components/ui/button";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Button />
            <PublicNavbar />
            {children}
        </div>
    )
}

export default CommonLayout;