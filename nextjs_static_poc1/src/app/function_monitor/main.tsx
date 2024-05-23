'use client'
import React, { useState, useEffect } from 'react';
import { Grid, TableData, Table, Badge, Button } from '@mantine/core';
import { DonutChart } from '@mantine/charts';
import useSWR from 'swr';
import { useMemo } from 'react';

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

export default function Main() {

    const { data, error, isLoading } = useSWR('/api/getFuncRuns', fetcher);

    const input: any = data;

    var elements: [ RunInformation ] = [
        { task: "Orchestrate", status: "running", start_time: '5-15-2024 8:06 PM', end_time: '-', instanceId: '' }
      ];

    if (!isLoading && input != undefined)
    {
        console.log(input)
        elements = input.map((element: any) => (
            {task: element.name, status: element.runtimeStatus, start_time: formatDateToLocal(element.createdTime), end_time: (element.runtimeStatus !== runningStr ? formatDateToLocal(element.lastUpdatedTime) : "-"), instanceId: element.instanceId}
        ))
    }

    const columns = useMemo<MRT_ColumnDef<RunInformation>[]>(
        () => [
            {
                accessorKey: 'task',
                header: 'Task',
            },
            {
                accessorKey: 'status',
                header: 'Status',
            }
        ],
        [],
      );
    
    
    //const response = fetch('/api/functionMonitorTest');
    //console.log("Test")
    const rows = elements.map((element: any) => (
        <Table.Tr key={element.instanceId}>
            <Table.Td>{element.task}</Table.Td>
            <Table.Td>
            {(element.status == completedStr ? (<Badge
            size="xl"
            variant="gradient"
            gradient={{ from: 'teal', to: 'green', deg: 132 }}
            >
            {element.status}
            </Badge>) : (<Badge
            size="xl"
            variant="gradient"
            gradient={{ from: 'yellow', to: 'orange', deg: 133 }}
            >
            {element.status}
            </Badge>))}
                
            </Table.Td>
            <Table.Td>{element.start_time}</Table.Td>
            <Table.Td>{element.end_time}</Table.Td>
            <Table.Td><Button variant="filled">More Details...</Button></Table.Td>
        </Table.Tr>
        ));

        return (
            <>
            <Table.ScrollContainer minWidth={250}>
            <Table>
            <Table.Thead>
                <Table.Tr>
                <Table.Th>Task</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Start Time ({Intl.DateTimeFormat().resolvedOptions().timeZone})</Table.Th>
                <Table.Th>End Time ({Intl.DateTimeFormat().resolvedOptions().timeZone})</Table.Th>
                <Table.Th></Table.Th>
                </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
            </Table>
        </Table.ScrollContainer>
            </>
        );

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