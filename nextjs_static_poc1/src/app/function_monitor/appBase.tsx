'use client'
import React from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button, Image } from "@nextui-org/react";
import Main from "./main";

import GradientBackground from "../../../components/background";

export const AppBase = (props: any) => {
  return (

    <GradientBackground>
      <Navbar>
        <NavbarBrand>
          <Image
            src="clevelheader.png"
            radius="md"
            height={50}
            width={150}
          />
        </NavbarBrand>
        <NavbarContent>
          Integration Monitor
        </NavbarContent>
      </Navbar>
      {props.children}
    </GradientBackground>
  );
}