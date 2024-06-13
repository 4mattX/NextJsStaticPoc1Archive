'use client'
import React from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button, Image, NavbarMenu, NavbarMenuItem, NavbarMenuToggle, Switch } from "@nextui-org/react";
import Main from "./main";

import { Card, CardBody, CardHeader, CardFooter, Divider, Accordion, AccordionItem, Code, Chip,  RangeCalendar, Checkbox, Select, SelectItem, CheckboxGroup } from "@nextui-org/react";

import { Spinner } from "@nextui-org/react";


import { IntegrationCard, RunInformation, fetcher, StatusIndicator, styles, processRunInfoElement, errorMessage } from "./helpers"

import { today, getLocalTimeZone } from '@internationalized/date';

import GradientBackground from "../../../components/background";

function SettingsMenu({ }) {
  return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 m-5">
          <div className='flex flex-col space-y-2'>
            <Switch defaultSelected aria-label="Show Runs In Date Range Only">Show Runs In Date Range Only</Switch>
            <div className="w-full">
              <RangeCalendar
                aria-label="Date (Uncontrolled)"
                defaultValue={{
                  start: today(getLocalTimeZone()).subtract({ weeks: 3 }),
                  end: today(getLocalTimeZone()),
                }}
              />
            </div>
          </div>
          <div className='flex flex-col space-y-2'>
            <Switch defaultSelected aria-label="Show Runs In Date Range Only">Filter By Status</Switch>
            <div className='m-5'>
              <CheckboxGroup
                label="Select status"
                defaultValue={["completed", "running"]}
              >
                <Checkbox value="completed">Completed</Checkbox>
                <Checkbox value="running">Running</Checkbox>
                <Checkbox value="running">Others Here...</Checkbox>
              </CheckboxGroup>
            </div>
          </div>
          <div className='flex flex-col space-y-2'>
            <Switch defaultSelected aria-label="Auto Refresh Information">Auto Refresh Information</Switch>
            <div className="w-full flex items-center">
              Every
              <Select label="" className="max-w-xs ml-2">
                <SelectItem key={10}>
                  10
                </SelectItem>
              </Select>
              <Select label="" className="max-w-xs ml-2">
                <SelectItem key={10}>
                  Seconds
                </SelectItem>
              </Select>
            </div>
          </div>
        </div>
  );
}

export const AppBase = (props: any) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const menuItems = [
    "Profile",
    "Dashboard",
    "Activity",
    "Analytics",
    "System",
    "Deployments",
    "My Settings",
    "Team Settings",
    "Help & Feedback",
    "Log Out",
  ];

  return (

    <GradientBackground>
      <Navbar /*onMenuOpenChange={setIsMenuOpen}*/>
      {/* <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm"
        /> */}
        <NavbarBrand>
          <Image
            src="clevelheader.png"
            radius="md"
            height={50}
            width={150}
          />
        </NavbarBrand>
        <NavbarContent className="sm:flex gap-4" justify="center">
          <NavbarItem>Integration Monitor</NavbarItem>
        </NavbarContent>
        {/* <NavbarMenu>
            <SettingsMenu></SettingsMenu>
      </NavbarMenu> */}
      </Navbar>
      <div>
      {props.children}
      </div>
    </GradientBackground>
  );
}