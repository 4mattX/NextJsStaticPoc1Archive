'use client'
import React from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button, Image, NavbarMenu, NavbarMenuItem, NavbarMenuToggle, Switch } from "@nextui-org/react";
import Main from "./main";

import { Card, CardBody, CardHeader, CardFooter, Divider, Accordion, AccordionItem, Code, Chip,  RangeCalendar, Checkbox, Select, SelectItem, CheckboxGroup } from "@nextui-org/react";

import { Spinner } from "@nextui-org/react";


import { IntegrationCard, RunInformation, fetcher, StatusIndicator, styles, processRunInfoElement, errorMessage } from "./helpers"

import { today, getLocalTimeZone } from '@internationalized/date';

import GradientBackground from "../../../components/background";
import { CompanyLogo } from "./companyLogo";


export const AppBase = (props: any) => {


  return (

    <GradientBackground>
      <Navbar>
        <NavbarBrand>
          <CompanyLogo/>
        </NavbarBrand>
        <NavbarContent className="sm:flex gap-4" justify="center">
          <NavbarItem>Integration Monitor</NavbarItem>
        </NavbarContent>
      </Navbar>
      <div>
      {props.children}
      </div>
    </GradientBackground>
  );
}