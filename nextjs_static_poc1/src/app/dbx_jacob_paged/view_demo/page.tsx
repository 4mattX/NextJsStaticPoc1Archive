//page.tsx
'use client';
import { useState, useEffect, useMemo, useLayoutEffect } from 'react';
import useSWR from 'swr';
import {Spinner} from "@nextui-org/react";
// Data Service imports
import {getWidgets, type Widget as LineItem} from '../services/DbxService'
import {
  MantineReactTable,
  useMantineReactTable,
  type MRT_ColumnDef,
} from 'mantine-react-table';

/* Demo page to show databricks data in read-only grid. */

function BasicWidgetGrid({data, setPagination, pagination, rowCount}: { data: LineItem[], setPagination: any, pagination: any, rowCount: number}) {

  // const [rowCount, setRowCount] = useState(0);


  // const tableSizeRequest = fetch('/api/GetDbxDataCount', 
  //   {method: "POST"}
  // );
  // tableSizeRequest.then((value) => {
  //   (value.body?.getReader().read())?.then((value) => {
  //     const tableR = JSON.parse((new TextDecoder().decode(value.value)));
  //     const rowCount = tableR.result.data_array[0][0];
  //     setRowCount(rowCount);
  //   });
    
  // });
  
  
  // Table column definitions
  const columns = useMemo<MRT_ColumnDef<LineItem>[]>(
    () => [
      {
        accessorKey: 'l_orderkey',
        header: 'Order Key',
      },
      {
        accessorKey: 'l_partkey',
        header: 'Part Key',
      },
      {
        accessorKey: 'l_suppkey',
        header: 'Supplier Key',
      },
      {
        accessorKey: 'l_linenumber',
        header: 'Line Number',
      },
      {
        accessorKey: 'l_quantity',
        header: 'Quantity',
      },
      {
        accessorKey: 'l_extendedprice',
        header: 'Extended Price',
      },
      {
        accessorKey: 'l_discount',
        header: 'Discount',
      },
      {
        accessorKey: 'l_tax',
        header: 'Tax',
      },
      {
        accessorKey: 'l_returnflag',
        header: 'Return Flag',
      },
      {
        accessorKey: 'l_linestatus',
        header: 'Line Status',
      },
      {
        accessorKey: 'l_shipdate',
        header: 'Ship Date',
      },
      {
        accessorKey: 'l_commitdate',
        header: 'Commit Date',
      },
      {
        accessorKey: 'l_receiptdate',
        header: 'Receipt Date',
      },
      {
        accessorKey: 'l_shipinstruct',
        header: 'Ship Instructions',
      },
      {
        accessorKey: 'l_shipmode',
        header: 'Ship Mode',
      },
      {
        accessorKey: 'l_comment',
        header: 'Comment',
      },
    ],
    [],
);

  const table = useMantineReactTable({
    columns,
    data, //must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
    enablePagination: true,
    enableFullScreenToggle: false,
    autoResetPageIndex: true,
    manualPagination: true,
    rowCount: rowCount,
    onPaginationChange: setPagination, //hoist pagination state to your state when it changes internally
    state: { pagination, isFullScreen: true }, //pass the pagination state to the table
  });

  return (<MantineReactTable table={table} />);
}

export default function Home() {

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });


  const fetcher = getWidgets;
  // Temporarily use stringify
  const {data, error, isLoading, isValidating} = useSWR(JSON.stringify({pageIndex: pagination.pageIndex, pageSize: pagination.pageSize}), fetcher);

  let content;
  if (isLoading) {
    content = <Spinner />
  }
  if (data) {
    content = <div className="h-5/6 w-fit"><BasicWidgetGrid data={data.rows} setPagination={setPagination} pagination={pagination} rowCount={data.rowCount} /></div>;
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      {isLoading || <div>C-Level Databricks Data Demo - Displaying tpch.lineitem from C-Level databricks instance</div>}
    {content}
    </div>
  );
}
    