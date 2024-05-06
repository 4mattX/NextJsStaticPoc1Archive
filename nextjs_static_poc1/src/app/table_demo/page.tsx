'use client';
import Image from "next/image";

import useSWR from 'swr';

import dynamic from "next/dynamic";
import { table } from "console";

import {useRef, useEffect, createRef} from 'react'

import { createTheme, MantineProvider } from '@mantine/core';

import '@mantine/core/styles.css';
import '@mantine/dates/styles.css'; //if using mantine date picker features
import 'mantine-react-table/styles.css'; //make sure MRT styles were imported in your app root (once)


import Example from './TS';



const fetcher = async (url: string): Promise<string> => {
  const response = await fetch(url);
  return response.json();
};


// const sender = async <JSON = any> (url: string, args:object): Promise<string> => {
//   const response = await fetch(url, {method: "POST", body: JSON.stringify(args)});
//   return response.json();
// };

function handleChange() {
  console.log("Changed")
}

function updateSQLTable(data: any)
{
  console.log(data);
  let first_row = [];
  if (data.length != 0)
  {
    first_row = data[0];

    for (let j = 1; j < data.length; j++)
    {
      let rowData: any = {};
      for (let i = 0; i < first_row.length; i++) {
        console.log(first_row[i])
        rowData[first_row[i]] = data[j][i];
      }
      fetch('/api/insertTable', {method: "POST", body: JSON.stringify(rowData)});
    }
  }
}


export default function Home() {

  //const { data: insertData, error: insertError } = useSWR({ url: '/api/insertTable', args: {"OfferingID": 99, "OfferingName": "Doug", "Price":42.88} }, sender);

  

  //const { data: tableData, error: greetingError } = useSWR('/api/getTable', fetcher);



  // console.log(tableData);

  console.log("Heelo!");

  let first_row = ["Planet", "Diameter", "Mass"];

  // if (tableData != undefined)
  // {
  //   //data.er
  //   for (let i = 0; i < tableData.size; i < 0)
  //   {
  //     data.push(tableData[0]);
  //   }
  //   if (tableData.length != 0)
  //   {
  //     first_row = Object.keys(tableData[0]);
  //   }
  // }

  // let data = [
  //   first_row
  // ];

  // if (tableData != undefined)
  // {
  //   if (tableData.length != 0)
  //   {
  //     for (let i = 0; i < tableData.length; i++) {

  //       let outRow = [];

  //       let row = tableData[i];
      
  //       for (const [key, value] of Object.entries(row)) {
  //         //console.log(key, value);

  //         outRow.push(value);
  //       }

  //       data.push(outRow);
  //   }
  //   }
  // }

  // const columns = first_row.map(item => ({
  //   accessorKey: item,
  //   header: item
  // }));

  // const table = useMantineReactTable({
  //   columns,
  //   data,
  //   enableColumnActions: false,
  //   enablePagination: false,
  //   mantineTableProps: {
  //     highlightOnHover: false,
  //     withColumnBorders: true
  //   },
  // });

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1>Cowabunga Pizza Product List Editor</h1>
      <h2>Click inside a cell to edit! Changes are persisted to a SQL database.</h2>

<MantineProvider>
<Example />
    </MantineProvider>

      
    </main>
  );
}
