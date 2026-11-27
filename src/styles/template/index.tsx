import Footer from "@/components/footer";
import NavBar from "@/components/navbar";
import { FC, ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const RootStructure: FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col h-screen">
      <main className="flex-grow">{children}</main>
    </div>
  );
};

export default RootStructure;
