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

import { FiltersIcon } from './filtersIcon';
import { warning } from 'framer-motion';
import { SettingsIcon } from './settingsIcon';
import { SunIcon } from './sunIcon';
import { useTheme } from 'next-themes'
import { MoonIcon } from './moonIcon';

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
    start: today(getLocalTimeZone()).subtract({ weeks: 9 }),
    end: today(getLocalTimeZone()).add({ days: 1 }),
  },
  filterByStatus: true,
  statusFilter: ["Completed", "Running", "Failed", "Terminated", "ContinuedAsNew", "Canceled"],
  autoRefreshInfo: false,
  autoRefreshNumberSelection: ["10"],
  autoRefreshUnitSelection: ["seconds"]
};

// Known issue: calling setSettings from outside of the settings component will not rerender the new settings
function FiltersMenu({ settings, setSettings }: { settings: Settings, setSettings: React.Dispatch<React.SetStateAction<Settings>> }) {
  const [showRunsInRange, setShowRunsInRange] = React.useState(settings.showRunsInRange);
  let [runsDateRange, setRunsDateRange] = React.useState(settings.runsDateRange || defaultSettings.runsDateRange);

  const [filterByStatus, setFilterByStatus] = React.useState(settings.filterByStatus);
  const [statusFilter, setStatusFilter] = React.useState(settings.statusFilter || defaultSettings.statusFilter);

  const [autoRefreshInfo, setAutoRefreshInfo] = React.useState(settings.autoRefreshInfo);
  const [autoRefreshNumberSelection, setAutoRefreshNumberSelection] = React.useState(settings.autoRefreshNumberSelection || new Set(defaultSettings.autoRefreshNumberSelection));
  const handleNumberSelectionChange = (e: any) => {
    setAutoRefreshNumberSelection(new Set(e.target.value.split(",")));
  };
  const [autoRefreshUnitSelection, setAutoRefreshUnitSelection] = React.useState(settings.autoRefreshUnitSelection || new Set(defaultSettings.autoRefreshUnitSelection));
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
              <Checkbox value="Completed">Completed</Checkbox>
              <Checkbox value="Running">Running</Checkbox>
              <Checkbox value="Failed">Failed</Checkbox>
              <Checkbox value="Terminated">Terminated</Checkbox>
              <Checkbox value="ContinuedAsNew">Continued As New</Checkbox>
              <Checkbox value="Canceled">Canceled</Checkbox>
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

function SettingsMenu({ }) {

  const [showRunsInRange, setShowRunsInRange] = React.useState(true);

  const resetToDefault = () => {

  }

  return (
    <div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 m-5">
        <div className='flex flex-col space-y-2'>
          <Switch isSelected={showRunsInRange} onValueChange={setShowRunsInRange} defaultSelected aria-label="Show Runs In Date Range Only">Show Runs In Date Range Only</Switch>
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
    if (settingsUnits == "minutes") {
      multiplier = 1000 * 60;
    }
    else if (settingsUnits == "seconds") {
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

function turnUIDateToUTC(dateRangePiece: any): string {
  const { year, month, day } = dateRangePiece;
  const localDate = new Date(year, month - 1, day, 0, 0, 0, 0);
  const utcDate = new Date(localDate.getTime() - localDate.getTimezoneOffset() * 60000);
  return utcDate.toISOString();
}

function ChangeThemeButton() {
  const { resolvedTheme, forcedTheme, setTheme } = useTheme()
  const toggleTheme = () => {
    if (resolvedTheme == "dark")
    {
      setTheme("light")
    }
    else
    {
      setTheme("dark")
    }
  }
  if (forcedTheme) {
    return (null)
  }
  return (<Button size='sm' onPress={toggleTheme} isIconOnly variant='light'>{resolvedTheme == "dark" ? <SunIcon/> : <MoonIcon/>}</Button>)
}

function IntegrationList({ settings }: { settings: Settings }) {

  const truncateSize = 20;
  const truncate = (input: string) =>
    input?.length > truncateSize ? `${input.substring(0, truncateSize)}...` : input;

  let swrSettings = undefined;

  let baseURL = '/api/getFuncRuns';

  let urlAppend = '';

  if (settings.autoRefreshInfo) {
    const refreshTime = getAutoRefreshTimeInMsFromSettings(settings);
    if (refreshTime != 0) {
      swrSettings = { refreshInterval: refreshTime };
    }
  }
  if (settings.filterByStatus) {
    const arrayJson = JSON.stringify(settings.statusFilter);
    const encodedArrayJson = encodeURIComponent(arrayJson);
    urlAppend = `?filters=${encodedArrayJson}`;
  }
  if (settings.showRunsInRange) {
    const startDate = turnUIDateToUTC(settings.runsDateRange.start);
    const endDate = turnUIDateToUTC(settings.runsDateRange.end);
    if (urlAppend == '') {
      urlAppend = `?startdate=${startDate}&enddate=${endDate}`
    }
    else {
      urlAppend += `&startdate=${startDate}&enddate=${endDate}`
    }
  }

  baseURL += urlAppend;

  const { data, error, isLoading } = useSWR(baseURL, fetcher, swrSettings);

  const input: any = data;

  var elements: RunInformation[] = [];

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
    // If input is valid
    if (input != undefined && Object.keys(input).length !== 0) {
      const sorted = sortByCreatedTime(input);
      elements = sorted.map((element: any) => (
        processRunInfoElement(element)
      ));
    }

    const rows = elements.map((element: any) => (
      <AccordionItem key={element.instanceId} aria-label={element.task} title={<>{truncate(element.task)} <Chip>{element.start_time}</Chip> <StatusIndicator status={element.status} /></>}>
        <IntegrationCard runInfo={element} swrSettings={swrSettings} />
      </AccordionItem>
    ));

    if (rows.length === 0) {
      return (<div style={styles.container}>
        No runs found for this combination of filters.
      </div>)
    }
    else {
      return (
        <>
          <div className='flex lg:mx-10 md:mx-5'>
            <Accordion>
              {rows}
            </Accordion>
          </div>
        </>
      );
    }


  }
}

function IntegrationListScreen({ }) {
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

  useEffect(() => {
    if (typeof window !== "undefined" && window != undefined && window != null) {
      window.localStorage.setItem('filters', enumerateSettings(settings));
    }

  }, [settings])

  return (<>
    <div className='flex items-center justify-end lg:mx-10 md:mx-5 mx-2 my-3'>
      {/* <ChangeThemeButton/> */ /* Disabled for now */}
      <div className='ml-2' >
        <Popover placement="bottom" offset={10}>
          <PopoverTrigger>
            <Button >Filters <FiltersIcon /></Button>
          </PopoverTrigger>
          <PopoverContent>
            <FiltersMenu settings={settings} setSettings={setSettings}></FiltersMenu>
          </PopoverContent>
        </Popover>
      </div>
    </div>
    <Divider />
    <IntegrationList settings={settings} />
  </>)
}




export default function Main() {

  return (<IntegrationListScreen />)

}