'use client'
import React, { useState, useEffect } from 'react';
import { DonutChart } from '@mantine/charts';
import useSWR from 'swr';
import { useMemo } from 'react';

import {Accordion, AccordionItem} from "@nextui-org/react";

import {Button} from "@nextui-org/react";
import {Chip} from "@nextui-org/react";

import {Card, CardHeader, CardBody, CardFooter, Divider, Link, Image} from "@nextui-org/react";

import {Spinner} from "@nextui-org/react";

import {Code} from "@nextui-org/code";

import { Properties } from 'csstype';

import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell} from "@nextui-org/react";



import {
    MantineReactTable,
    useMantineReactTable,
    type MRT_ColumnDef,
  } from 'mantine-react-table';
import { run } from 'node:test';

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

function UTCStrToLocal(date: any): any {
  var utc = new Date(date);
  var offset = utc.getTimezoneOffset();

  var local = new Date(utc.getTime() + offset * 60000);

  return local;
}

function formatDateToLocal(date: any): any {
    var local = UTCStrToLocal(date);
    return local.toLocaleDateString("en-US", { hour: 'numeric', minute: 'numeric', hour12: true });
}

function formatMSAsTime(timeMS: number): string {
  const seconds = Math.floor((timeMS / 1000) % 60);
  const minutes = Math.floor((timeMS / (1000 * 60)) % 60);
  const hours = Math.floor((timeMS / (1000 * 60 * 60)) % 24);
  const days = Math.floor(timeMS / (1000 * 60 * 60 * 24));

  const timeComponents: string[] = [];

  if (days > 0) {
      timeComponents.push(`${days} day${days !== 1 ? 's' : ''}`);
  }
  if (hours > 0) {
      timeComponents.push(`${hours} hour${hours !== 1 ? 's' : ''}`);
  }
  if (minutes > 0) {
      timeComponents.push(`${minutes} minute${minutes !== 1 ? 's' : ''}`);
  }
  timeComponents.push(`${seconds} second${seconds !== 1 ? 's' : ''}`);

  return timeComponents.join(', ') || '0 seconds';
}

const TimeSince = ({ startDate, endDate, isEndDateNow }: {startDate: Date, endDate: Date, isEndDateNow: boolean}) => {
  const [seconds, setSeconds] = useState(0);

    useEffect(() => {
      const calculateSecondsPassed = () => {
        const now = new Date();
        const difference = now.getTime() - startDate.getTime();
        setSeconds(difference);
      };

      // Calculate initially
      calculateSecondsPassed();

      const interval = setInterval(calculateSecondsPassed, 1000);

      // Cleanup interval on component unmount
      return () => clearInterval(interval);
    }, [startDate]);
  
  if (isEndDateNow)
  {
    return (
        <>{formatMSAsTime(seconds)}</>
    );
  }
  else
  {
    return (
      <>{formatMSAsTime(endDate.getTime() - startDate.getTime())}</>
    );
  }
  
};

type RunInformation = {
    task: string;
    status: string;
    start_time: string;
    end_time: string;
    instanceId: string;
    fullElement: any;
  };

function StatusIndicator({status}: {status: string}) {

    return (<>{(status == completedStr ? (<Chip color="success">{status}</Chip>) : (<Chip color="warning">{status}</Chip>))}</>)
  }

function IntegrationCard({runInfo}: {runInfo: RunInformation}) {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
  
      // Cleanup interval on component unmount
      return () => clearInterval(interval);
    }, []);

    return (<Card>
    <CardHeader className="flex gap-3">
      <div className="flex flex-col">
        <p className="text-md">{runInfo.task}</p>
        <p className="text-small text-default-500">{runInfo.start_time} - {runInfo.end_time}</p>
      </div>
    </CardHeader>
    <Divider/>
    <Divider/>
    <CardFooter>
        <Accordion>
      <AccordionItem key="1" aria-label="Run Information" subtitle="Press to expand" title="Run Information">
      <div className="flex flex-col gap-5">
        <p>Run Status: <StatusIndicator status={runInfo.status}></StatusIndicator></p>
        <p>Instance ID: <Code>{runInfo.instanceId}</Code></p>
        <p>Run time: <TimeSince isEndDateNow={runInfo.end_time == "Now"} startDate={UTCStrToLocal(runInfo.fullElement.createdTime)} endDate={UTCStrToLocal(runInfo.fullElement.lastUpdatedTime)}></TimeSince></p>
        
      <Table aria-label="Example static collection table">
      <TableHeader>
        <TableColumn>NAME</TableColumn>
        <TableColumn>ROLE</TableColumn>
        <TableColumn>STATUS</TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow key="1">
          <TableCell>Tony Reichert</TableCell>
          <TableCell>CEO</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
        <TableRow key="2">
          <TableCell>Zoey Lang</TableCell>
          <TableCell>Technical Lead</TableCell>
          <TableCell>Paused</TableCell>
        </TableRow>
        <TableRow key="3">
          <TableCell>Jane Fisher</TableCell>
          <TableCell>Senior Developer</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
        <TableRow key="4">
          <TableCell>William Howard</TableCell>
          <TableCell>Community Manager</TableCell>
          <TableCell>Vacation</TableCell>
        </TableRow>
      </TableBody>
      </Table>
        
        <Button>More Details...</Button>
        </div>
      </AccordionItem>
    </Accordion>
    </CardFooter>
  </Card>)
}

function IntegrationListMenu({}) {

    const styles: { container: Properties<string | number> } = {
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
        { task: "Orchestrate", status: "running", start_time: '5-15-2024 8:06 PM', end_time: '-', instanceId: '', fullElement: {} }
      ];

    if (!isLoading && input != undefined)
    {
        console.log(input)
        elements = input.map((element: any) => (
            {
              task: element.name,
              status: element.runtimeStatus,
              start_time: formatDateToLocal(element.createdTime),
              end_time: (element.runtimeStatus !== runningStr ? formatDateToLocal(element.lastUpdatedTime) : "Now"),
              instanceId: element.instanceId,
              fullElement: element
            }
        ))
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

  fetch("/api/functionMonitorTest")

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