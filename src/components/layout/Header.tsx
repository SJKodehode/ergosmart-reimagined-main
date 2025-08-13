import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button } from "@heroui/react";
import { motion } from "framer-motion";
import React, { memo, useCallback } from "react";

/**
 * Memoised header component.  Wrapping the component in React.memo avoids
 * unnecessary re‑renders when nothing has changed.  The scroll handler is
 * declared with useCallback so it has a stable identity across renders which
 * prevents Button from re‑binding its onClick prop on every render.
 */
const Header: React.FC = () => {
  // Smoothly scroll to the contact section.  useCallback is used to memoise
  // this function so that its reference stays stable across renders.
  const scrollToContact = useCallback(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className=""
    >
      <Navbar 
        isBlurred={false}
        className="bg-hero-bg backdrop-blur-sm py-10"
        maxWidth="xl"
        height="80px"
      >
        <div className="flex w-full justify-between mx-4 sm:mx-8 lg:mx-20">

        <NavbarBrand>
          <h1 className="text-2xl sm:text-4xl font-bold text-foreground">
            Ergo Smart
          </h1>
        </NavbarBrand>
        
        <NavbarContent justify="end">
          <NavbarItem>
            <Button
              variant="ghost"
              className="text-foreground bg-white border border-border shadow-lg rounded-md"
              onClick={scrollToContact}
              >
              Kontakt oss
            </Button>
          </NavbarItem>
        </NavbarContent>
              </div>
      </Navbar>
    </motion.div>
  );
};

export const HeaderMemo = memo(Header);

// Retain the original named export for backwards compatibility.  Other modules
// within the repository import Header directly.  Exporting both named and
// default variants ensures those imports continue to work after memoisation.
export { HeaderMemo as Header };
export default HeaderMemo;