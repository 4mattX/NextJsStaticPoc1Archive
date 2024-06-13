'use client'
import React, { useState, useEffect } from 'react';
import useSWR from 'swr';

import { Card, CardBody, Switch, CardHeader, CardFooter, Divider, Accordion, AccordionItem, Code, Chip, Button, RangeCalendar, Checkbox, Select, SelectItem, CheckboxGroup } from "@nextui-org/react";

import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Image, NavbarMenu, NavbarMenuItem, NavbarMenuToggle } from "@nextui-org/react";

import {Popover, PopoverTrigger, PopoverContent, Input} from "@nextui-org/react";


import { Spinner } from "@nextui-org/react";


import { IntegrationCard, RunInformation, fetcher, StatusIndicator, styles, styles2, processRunInfoElement, errorMessage } from "./helpers"

import { today, getLocalTimeZone } from '@internationalized/date';

import {ScrollShadow} from "@nextui-org/react";

import { SettingsIcon } from './settingsIcon';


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

const sortByCreatedTime = (elements: any[]): any => {
  return elements.sort((b, a) => {
    return (new Date(a.createdTime)).getTime() - (new Date(b.createdTime)).getTime();
  });
};

function IntegrationListMenu({ }) {

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const truncateSize = 20;
  const truncate = (input: string) =>
    input?.length > truncateSize ? `${input.substring(0, truncateSize)}...` : input;

  const { data, error, isLoading } = useSWR('/api/getFuncRuns', fetcher);

  const input: any = data;

  var elements: [RunInformation] = [
    { task: "Orchestrate", status: "running", start_time: '5-15-2024 8:06 PM', end_time: '-', instanceId: '', fullElement: {} }
  ];

  if (!isLoading && input != undefined) {
    const sorted = sortByCreatedTime(input);
    elements = sorted.map((element: any) => (
      processRunInfoElement(element)
    ));
  }


  //const response = fetch('/api/functionMonitorTest');
  //console.log("Test")

  const rows = elements.map((element: any) => (
    <AccordionItem key={element.instanceId} aria-label={element.task} title={<>{truncate(element.task)} <Chip>{element.start_time}</Chip> <StatusIndicator status={element.status} /></>}>
      <IntegrationCard runInfo={element} />
    </AccordionItem>
  ));

  if (isLoading) {
    return (
      <div style={styles.container}>
        <Spinner label="Loading..." color="default" labelColor="foreground" />
      </div>
    );
  }
  else if (error) {
    return (<div style={styles.container}>
      {errorMessage}
    </div>)
  }
  else {
    return (
      <>
      <div className='flex justify-end m-5'>
      <Popover placement="bottom" offset={10}>
      <PopoverTrigger>
        <Button >Filters <SettingsIcon color = "#FFFFFF"/></Button>
      </PopoverTrigger>
      <PopoverContent>
        {(titleProps) => (
            <SettingsMenu></SettingsMenu>
        )}
      </PopoverContent>
    </Popover>
    </div>
    <Divider></Divider>
    <div className='flex justify-end m-10'>
      <Accordion>
        {rows}
      </Accordion>
    </div>
      </>
    );
  }
}


export default function Main() {

  return (<IntegrationListMenu />)

}