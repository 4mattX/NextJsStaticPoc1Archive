'use client'
import React, { useState, useEffect } from 'react';
import useSWR from 'swr';

import { Card, CardBody, Switch, CardHeader, CardFooter, Divider, Accordion, AccordionItem, Code, Chip, Button, RangeCalendar, Checkbox, Select, SelectItem, CheckboxGroup, RangeValue, DateValue } from "@nextui-org/react";

import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Image, NavbarMenu, NavbarMenuItem, NavbarMenuToggle } from "@nextui-org/react";

import { Popover, PopoverTrigger, PopoverContent, Input } from "@nextui-org/react";


import { Spinner } from "@nextui-org/react";


import { IntegrationCard, RunInformation, fetcher, StatusIndicator, styles, styles2, processRunInfoElement, errorMessage } from "./helpers"

import { today, getLocalTimeZone, CalendarDate } from '@internationalized/date';

import { ScrollShadow } from "@nextui-org/react";

import { SettingsIcon } from './settingsIcon';
import { warning } from 'framer-motion';

interface Settings {
  showRunsInRange: boolean;
  runsDateRange: RangeValue<DateValue>;
  filterByStatus: boolean;
  statusFilter: string[];
  autoRefreshInfo: boolean;
  autoRefreshNumberSelection: any;
  autoRefreshUnitSelection: any;
}

const defaultSettings: Settings = {
  showRunsInRange: true,
  runsDateRange: {
    start: today(getLocalTimeZone()).subtract({ weeks: 3 }),
    end: today(getLocalTimeZone()),
  },
  filterByStatus: true,
  statusFilter: ["completed", "running", "failed", "terminated"],
  autoRefreshInfo: true,
  autoRefreshNumberSelection: ["10"],
  autoRefreshUnitSelection: ["seconds"]
};

// Known issue: calling setSettings from outside of the settings component will not rerender the new settings
function SettingsMenu({ settings, setSettings }: { settings: Settings, setSettings: React.Dispatch<React.SetStateAction<Settings>> }) {
  const [showRunsInRange, setShowRunsInRange] = React.useState(settings.showRunsInRange);
  let [runsDateRange, setRunsDateRange] = React.useState(settings.runsDateRange || {
    start: today(getLocalTimeZone()).subtract({ weeks: 3 }),
    end: today(getLocalTimeZone()),
  });

  const [filterByStatus, setFilterByStatus] = React.useState(settings.filterByStatus);
  const [statusFilter, setStatusFilter] = React.useState(settings.statusFilter || ["completed", "running", "failed", "terminated"]);

  const [autoRefreshInfo, setAutoRefreshInfo] = React.useState(settings.autoRefreshInfo);
  const [autoRefreshNumberSelection, setAutoRefreshNumberSelection] = React.useState(settings.autoRefreshNumberSelection || new Set(["10"]));
  const handleNumberSelectionChange = (e: any) => {
    setAutoRefreshNumberSelection(new Set(e.target.value.split(",")));
  };
  const [autoRefreshUnitSelection, setAutoRefreshUnitSelection] = React.useState(settings.autoRefreshUnitSelection || new Set(["seconds"]));
  const handleUnitSelectionChange = (e: any) => {
    setAutoRefreshUnitSelection(new Set(e.target.value.split(",")));
  };
  
  const resetToDefault = () => {
    setShowRunsInRange(defaultSettings.showRunsInRange);
    setRunsDateRange(defaultSettings.runsDateRange);
    setFilterByStatus(defaultSettings.filterByStatus);
    setStatusFilter(defaultSettings.statusFilter);
    setAutoRefreshInfo(defaultSettings.autoRefreshInfo);
    setAutoRefreshNumberSelection(defaultSettings.autoRefreshNumberSelection);
    setAutoRefreshUnitSelection(defaultSettings.autoRefreshUnitSelection);
  }

  React.useEffect(() => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      "showRunsInRange": showRunsInRange,
      "runsDateRange": runsDateRange,
      "filterByStatus": filterByStatus,
      "statusFilter": statusFilter,
      "autoRefreshInfo": autoRefreshInfo,
      "autoRefreshNumberSelection": autoRefreshNumberSelection,
      "autoRefreshUnitSelection": autoRefreshUnitSelection
    }));
  }, [showRunsInRange, runsDateRange, filterByStatus, statusFilter, autoRefreshInfo, autoRefreshNumberSelection, autoRefreshUnitSelection]);

  // const settingsData: Settings = {
  //   "showRunsInRange": showRunsInRange,
  //   "runsDateRange": runsDateRange,
  //   "filterByStatus": filterByStatus,
  //   "statusFilter": statusFilter,
  //   "autoRefreshInfo": autoRefreshInfo,
  //   "autoRefreshNumberSelection": autoRefreshNumberSelection,
  //   "autoRefreshUnitSelection": autoRefreshUnitSelection
  // }

  // console.log("New settings:");
  // console.log(settingsData);


  return (
    <div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 m-5">
        <div className='flex flex-col space-y-2'>
          <Switch isSelected={showRunsInRange} onValueChange={setShowRunsInRange} defaultSelected aria-label="Show Runs In Date Range Only">Show Runs In Date Range Only</Switch>
          <div className="w-full">
            <RangeCalendar
              isDisabled={!showRunsInRange}
              aria-label="Date"
              value={runsDateRange}
              onChange={setRunsDateRange}
            />
          </div>
        </div>
        <div className='flex flex-col space-y-2'>
          <Switch isSelected={filterByStatus} onValueChange={setFilterByStatus} defaultSelected aria-label="Show Runs In Date Range Only">Filter By Status</Switch>
          <div className='m-5'>
            <CheckboxGroup
              isDisabled={!filterByStatus}
              label="Select status"
              value={statusFilter}
              onValueChange={setStatusFilter}
            >
              <Checkbox value="completed">Completed</Checkbox>
              <Checkbox value="running">Running</Checkbox>
              <Checkbox value="failed">Failed</Checkbox>
              <Checkbox value="terminated">Terminated</Checkbox>
            </CheckboxGroup>
          </div>
        </div>
        <div className='flex flex-col space-y-2'>
          <Switch isSelected={autoRefreshInfo} onValueChange={setAutoRefreshInfo} defaultSelected aria-label="Auto Refresh Information">Auto Refresh Information</Switch>
          <div className="w-full flex items-center">
            Every
            <Select isDisabled={!autoRefreshInfo} selectedKeys={autoRefreshNumberSelection} onChange={handleNumberSelectionChange} label="" className="max-w-xs ml-2">
              <SelectItem key="1">
                1
              </SelectItem>
              <SelectItem key="5">
                5
              </SelectItem>
              <SelectItem key="10">
                10
              </SelectItem>
              <SelectItem key="20">
                20
              </SelectItem>
              <SelectItem key="30">
                30
              </SelectItem>
            </Select>
            <Select selectedKeys={autoRefreshUnitSelection} onChange={handleUnitSelectionChange} isDisabled={!autoRefreshInfo} placeholder='seconds' label="" className="max-w-xs ml-2">
              <SelectItem key="seconds">
                Seconds
              </SelectItem>
              <SelectItem key="minutes">
                Minutes
              </SelectItem>
            </Select>
          </div>
        </div>
      </div>
      <Button onPress={resetToDefault} className='flex justify-start m-5'>Reset to Default</Button>
    </div>
  );
}

const sortByCreatedTime = (elements: any[]): any => {
  return elements.sort((b, a) => {
    return (new Date(a.createdTime)).getTime() - (new Date(b.createdTime)).getTime();
  });
};

function getAutoRefreshTimeInMsFromSettings(settings: Settings): number {
  const settingsNumber = settings.autoRefreshNumberSelection.values().next().value;
  const settingsUnits = settings.autoRefreshUnitSelection.values().next().value;
  if (settingsNumber != null && settingsUnits != null && settingsNumber != "" && settingsUnits != "") {
    let multiplier = 0;
    if (settingsUnits == "minutes")
    {
      multiplier = 1000 * 60;
    }
    else if (settingsUnits == "seconds")
    {
      multiplier = 1000;
    }
    return parseInt(settingsNumber) * multiplier;
  }
  // Default to zero
  return 0;
}

function parseSettings(settingsString: string): Settings {
  let objectData = JSON.parse(settingsString);

  const startDate: number[] = objectData.startDate;
  const endDate: number[] = objectData.endDate;
  objectData.runsDateRange.start = (new CalendarDate(startDate[0], startDate[1], startDate[2]));
  objectData.runsDateRange.end = (new CalendarDate(endDate[0], endDate[1], endDate[2]));
  objectData.autoRefreshNumberSelection = new Set(objectData.autoRefreshNumberSelection);
  objectData.autoRefreshUnitSelection = new Set(objectData.autoRefreshUnitSelection);

  return objectData;
}

function enumerateSettings(settings: Settings): string {
  const modifiedSettings = {
    ...settings,
    "startDate": [settings.runsDateRange.start.year, settings.runsDateRange.start.month, settings.runsDateRange.start.day],
    "endDate": [settings.runsDateRange.end.year, settings.runsDateRange.end.month, settings.runsDateRange.end.day],
    "autoRefreshNumberSelection": Array.from(settings.autoRefreshNumberSelection),
    "autoRefreshUnitSelection": Array.from(settings.autoRefreshUnitSelection)
  }

  let stringified = JSON.stringify(modifiedSettings);
  return stringified;
}

function IntegrationListMenu({ }) {

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const truncateSize = 20;
  const truncate = (input: string) =>
    input?.length > truncateSize ? `${input.substring(0, truncateSize)}...` : input;

  let settingsInput = null;
  const browserSavedFilters = typeof window !== "undefined" ? window.localStorage.getItem('filters') : null;
  if (browserSavedFilters != null) {
    try {
      settingsInput = parseSettings(browserSavedFilters);
    } catch (e: any) {
      console.warn("Issue parsing settings... Ignoring!");
      console.warn("Error:");
      console.warn(e);
    }

  }

  // Known issue: calling setSettings from outside of the settings component will not rerender the new settings
  const [settings, setSettings] = React.useState(settingsInput || defaultSettings);

  let swrSettings = undefined;

  if (settings.autoRefreshInfo) {
    const refreshTime = getAutoRefreshTimeInMsFromSettings(settings);
    if (refreshTime != 0)
    {
      swrSettings = { refreshInterval: refreshTime };
    }
  }

  const { data, error, isLoading } = useSWR('/api/getFuncRuns', fetcher, swrSettings);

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



  useEffect(() => {
    if (typeof window !== "undefined" && window != undefined && window != null) {
      window.localStorage.setItem('filters', enumerateSettings(settings));
    }

  }, [settings])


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
        <div className='flex justify-end lg:mx-10 md:mx-5 mx-2 my-3'>
          <Popover placement="bottom" offset={10}>
            <PopoverTrigger>
              <Button >Filters <SettingsIcon color="#FFFFFF" /></Button>
            </PopoverTrigger>
            <PopoverContent>
              <SettingsMenu settings={settings} setSettings={setSettings}></SettingsMenu>
            </PopoverContent>
          </Popover>
        </div>
        <Divider></Divider>
        <div className='flex lg:mx-10 md:mx-5'>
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