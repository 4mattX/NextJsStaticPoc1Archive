'use client'
import React, { useState, useEffect } from 'react';
import useSWR from 'swr';

import {Card, CardHeader, CardFooter, Divider, Accordion, AccordionItem, Code, Chip, Button} from "@nextui-org/react";

import {Spinner} from "@nextui-org/react";


import {IntegrationCard, RunInformation, fetcher, StatusIndicator, styles, processRunInfoElement, errorMessage} from "./helpers"


import "gantt-task-react/dist/index.css";


function IntegrationListMenu({}) {

    const truncateSize = 20;
    const truncate = (input: string) =>
        input?.length > truncateSize ? `${input.substring(0, truncateSize)}...` : input;

    const { data, error, isLoading } = useSWR('/api/getFuncRuns', fetcher);

    const input: any = data;

    var elements: [ RunInformation ] = [
        { task: "Orchestrate", status: "running", start_time: '5-15-2024 8:06 PM', end_time: '-', instanceId: '', fullElement: {} }
      ];

    if (!isLoading && input != undefined)
    {
        elements = input.map((element: any) => (
          processRunInfoElement(element)
        ));
    }
    
    
    //const response = fetch('/api/functionMonitorTest');
    //console.log("Test")

    const rows = elements.map((element: any) => (
        <AccordionItem key={element.instanceId} aria-label={element.task} title={<>{truncate(element.task)} <Chip>{element.start_time}</Chip> <StatusIndicator status={element.status} /></>}>
            <IntegrationCard runInfo={element}/>
        </AccordionItem>
        ));

    if (isLoading)
    {
        return (
            <div style={styles.container}>
                <Spinner label="Loading..." color="default" labelColor="foreground"/>
            </div>
        );
    }
    else if (error)
    {
      return (<div style={styles.container}>
          {errorMessage}
          </div>)
    }
    else
    {
        return (
            <>
            <Accordion>
                {rows}
            </Accordion>
            </>
        );
    }
}


export default function Main() {

  return (<IntegrationListMenu/>)
  
        
}