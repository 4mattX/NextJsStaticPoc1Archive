//page.tsx
'use client';
import { useState, useMemo } from 'react';
import useSWR from 'swr';
import {Spinner} from "@nextui-org/react";
// Data Service imports
import {getWidgets, type Widget} from '../services/DbxService'
import {
  MantineReactTable,
  useMantineReactTable,
  type MRT_ColumnDef,
} from 'mantine-react-table';

/* Demo page to show databricks data in read-only grid. */

function BasicWidgetGrid({data}: { data: Widget[]}) {

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });
  
  // Table column definitions
  const columns = useMemo<MRT_ColumnDef<Widget>[]>(
    () => [
      {
        accessorKey: 'name.shortName', //access nested data with dot notation
        header: 'Short Name',
      },
      {
        accessorKey: 'name.fullName',
        header: 'Full Name',
      },
      {
        accessorKey: 'manufacturer', //normal accessorKey
        header: 'Manufacturer',
      },
      {
        accessorKey: 'modelNumber',
        header: 'Model Number',
      }
    ],
    [],
  );

  const table = useMantineReactTable({
    columns,
    data, //must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
    enablePagination: true,
    autoResetPageIndex: true,
    onPaginationChange: setPagination, //hoist pagination state to your state when it changes internally
    state: { pagination }, //pass the pagination state to the table
  });

  return (<MantineReactTable table={table} />);
}

export default function Home() {

  const fetcher = getWidgets;
  const {data, error, isLoading, isValidating} = useSWR("stubKey", fetcher);

  let content;
  if (isLoading) {
    content = <Spinner />
  }
  if (data) {
    content = <div className="h-5/6 w-fit"><BasicWidgetGrid data={data} /></div>;
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      {isLoading || <div>C-Level Databricks Data Demo</div>}
    {content}
    </div>
  );
}
    