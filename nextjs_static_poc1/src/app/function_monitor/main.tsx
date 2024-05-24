'use client'
import React, { useState, useEffect } from 'react';
import { Grid, TableData, Table, Badge } from '@mantine/core';
import { DonutChart } from '@mantine/charts';
import useSWR from 'swr';
import { useMemo } from 'react';

import {Accordion, AccordionItem} from "@nextui-org/react";

import {Button} from "@nextui-org/react";
import {Chip} from "@nextui-org/react";

import {Card, CardHeader, CardBody, CardFooter, Divider, Link, Image} from "@nextui-org/react";

import {Spinner} from "@nextui-org/react";


import {
    MantineReactTable,
    useMantineReactTable,
    type MRT_ColumnDef,
  } from 'mantine-react-table';

// export const data = [
// { name: 'USA', value: 400, color: 'indigo.6' },
// { name: 'India', value: 300, color: 'yellow.6' },
// { name: 'Japan', value: 100, color: 'teal.6' },
// { name: 'Other', value: 200, color: 'gray.6' },
// ];

const fetcher = async (url: string): Promise<string> => {
    const response = await fetch(url);
    return response.json();
  };

const runningStr = "Running";
const completedStr = "Completed";

function formatDateToLocal(date: any): any {
    var utc = new Date(date);
    var offset = utc.getTimezoneOffset();

    var local = new Date(utc.getTime() + offset * 60000);
    return local.toLocaleDateString("en-US", { hour: 'numeric', minute: 'numeric', hour12: true });
}

type RunInformation = {
    task: string;
    status: string;
    start_time: string;
    end_time: string;
    instanceId: string;
  };

function StatusIndicator({status}: {status: string}) {

    return (<>{(status == completedStr ? (<Chip color="success">{status}</Chip>) : (<Chip color="warning">{status}</Chip>))}</>)
  }

function IntegrationCard({runInfo}: {runInfo: RunInformation}) {
    return (<Card>
    <CardHeader className="flex gap-3">
      <div className="flex flex-col">
        <p className="text-md">{runInfo.task}</p>
        <p className="text-small text-default-500">{runInfo.start_time} - {runInfo.end_time}</p>
      </div>
    </CardHeader>
    <Divider/>
    <CardBody>
      <p>Sample integration.</p>
    </CardBody>
    <Divider/>
    <CardFooter>
        <Button>More Details...</Button>
    </CardFooter>
  </Card>)
}

function IntegrationListMenu({}) {

    const styles = {
        container: {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '70%', // full viewport height
          width: '100%',  // full viewport width
          position: 'absolute',
        },
      };

    const truncateSize = 20;
    const truncate = (input: string) =>
        input?.length > truncateSize ? `${input.substring(0, truncateSize)}...` : input;

    const { data, error, isLoading } = useSWR('/api/getFuncRuns', fetcher);

    const input: any = data;

    var elements: [ RunInformation ] = [
        { task: "Orchestrate", status: "running", start_time: '5-15-2024 8:06 PM', end_time: '-', instanceId: '' }
      ];

    if (!isLoading && input != undefined)
    {
        console.log(input)
        elements = input.map((element: any) => (
            {task: element.name, status: element.runtimeStatus, start_time: formatDateToLocal(element.createdTime), end_time: (element.runtimeStatus !== runningStr ? formatDateToLocal(element.lastUpdatedTime) : "Now"), instanceId: element.instanceId}
        ))
    }
    
    
    //const response = fetch('/api/functionMonitorTest');
    //console.log("Test")

    const rows = elements.map((element: any) => (
        <AccordionItem key={element.instanceId} aria-label={element.task} title={<>{truncate(element.task)} <Chip>{element.start_time}</Chip> <StatusIndicator status={element.status} /></>}>
            <IntegrationCard runInfo={element} />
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
          There was an error loading the information. Please contact the C-Level Analytics team.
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
    

    
        // const rows = elements.map((element: any) => (
        //     <Table.Tr key={element.instanceId}>
        //         <Table.Td>{element.task}</Table.Td>
        //         <Table.Td>
        //         <StatusIndicator status={element.status} />
        //         </Table.Td>
        //         <Table.Td>{element.start_time}</Table.Td>
        //         <Table.Td>{element.end_time}</Table.Td>
        //         <Table.Td><Button>More Details...</Button></Table.Td>
        //     </Table.Tr>
        //     ));
    
        //     return (
        //         <>
        //         <Table.ScrollContainer minWidth={250}>
        //         <Table>
        //         <Table.Thead>
        //             <Table.Tr>
        //             <Table.Th>Task</Table.Th>
        //             <Table.Th>Status</Table.Th>
        //             <Table.Th>Start Time ({Intl.DateTimeFormat().resolvedOptions().timeZone})</Table.Th>
        //             <Table.Th>End Time ({Intl.DateTimeFormat().resolvedOptions().timeZone})</Table.Th>
        //             <Table.Th></Table.Th>
        //             </Table.Tr>
        //         </Table.Thead>
        //         <Table.Tbody>{rows}</Table.Tbody>
        //         </Table>
        //     </Table.ScrollContainer>
        //         </>
        //     );
    //    }
    

        // const table = useMantineReactTable({
        //     columns,
        //     elements, //must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
        //   });

        // if (!isLoading)
        // {
        //     return (
        //         <>
        //         <MantineReactTable table={table} />;
        //         </>
        //     );
        // }
        // else
        // {
        //     return (<></>)
        // }
        
}