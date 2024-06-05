'use client'
import React, { useState, useEffect } from 'react';
import useSWR from 'swr';
import { useSearchParams } from 'next/navigation';

import {IntegrationCard, RunInformation, fetcher, StatusIndicator, styles, processRunInfoElement, errorMessage, TimeSince, UTCStrToLocal, HistoryTable, GanttChart} from "../helpers"

import {Spinner} from "@nextui-org/react";

import {Card, CardHeader, CardFooter, Divider, Accordion, AccordionItem, Code, Chip, Button} from "@nextui-org/react";

import { Properties } from 'csstype';

import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell} from "@nextui-org/react";

import {Tabs, Tab} from "@nextui-org/react";

import { Suspense } from 'react'


function DetailsPage({}) {
  const searchParams = useSearchParams()
 
  const uuid = searchParams.get('uuid')
  //const uuid = '6ee54f0a-dc3c-46c5-9d6b-79b0e72b7e3f';

  const { data, error, isLoading } = useSWR(`/api/getDetails?instance=${uuid}`, fetcher);

  if (uuid == undefined || error)
  {
    return (<div style={styles.container}>
      {errorMessage}
      </div>);
  }
  else if (isLoading)
  {
    return (
      <div style={styles.container}>
          <Spinner label="Loading..." color="default" labelColor="foreground"/>
      </div>
    );
  }
  if (data == undefined)
  {
    return (<div style={styles.container}>
      {errorMessage}
      </div>);
  }

  const input: any = data;
  const runInfo = processRunInfoElement(input);
  return (<>
  <Card>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 m-5">
    <div>Name: {runInfo.task}</div>
    <div>Run Status: <StatusIndicator status={runInfo.status}></StatusIndicator></div>
    <div>Instance ID: <Code>{runInfo.instanceId}</Code></div>
    <div>Run time: <TimeSince isEndDateNow={runInfo.end_time == "Now"} startDate={UTCStrToLocal(runInfo.fullElement.createdTime)} endDate={UTCStrToLocal(runInfo.fullElement.lastUpdatedTime)}></TimeSince></div>
    <div>Start Time: {runInfo.start_time}</div>
    {runInfo.end_time == "Now" ? null : <div>End Time: {runInfo.end_time}</div>} 
    </div>
  </Card>
  <Tabs aria-label="Options">
  <Tab key="runinfo" title="Run Info">
      <HistoryTable instanceId={runInfo.instanceId}/>
    </Tab>
    <Tab key="chart" title="Chart">
      <GanttChart instanceId={runInfo.instanceId}/>
    </Tab>
  </Tabs>
  </>);
}

export default function Main() {

  return (
    <Suspense
      fallback={
      <div style={styles.container}>
        <Spinner label="Loading..." color="default" labelColor="foreground"/>
      </div>
      }>
      <DetailsPage/>
    </Suspense>)
        
}