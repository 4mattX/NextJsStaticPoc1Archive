'use client';
import { useMemo, useState } from 'react';
import {
  MantineReactTable,
  // createRow,
  type MRT_ColumnDef,
  type MRT_Row,
  type MRT_TableOptions,
  useMantineReactTable,
} from 'mantine-react-table';
import { ActionIcon, Button, Text, Tooltip } from '@mantine/core';
import { ModalsProvider, modals } from '@mantine/modals';
import { IconTrash } from '@tabler/icons-react';
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { type User, fakeData } from './makeData';

import useSWR from 'swr';

const fetcher = async (url: string): Promise<string> => {
  const response = await fetch(url);
  return response.json();
};

function simpleHash(s1: string, s2: string): number {
  // Combine the two strings
  const combined = s1 + s2;
  
  // Variable to hold the hash
  let hash = 0;
  
  // If the string is empty, return 0
  if (combined.length === 0) return hash;
  
  // Iterate over each character in the string
  for (let i = 0; i < combined.length; i++) {
      // Get the character code.
      const char = combined.charCodeAt(i);
      
      // Update the hash
      hash = (hash << 5) - hash + char;
      // Convert to 32bit integer
      hash |= 0;
  }
  
  return hash;
}

function deleteFromSQLTable(id: any)
{

  fetch('/api/deleteFromTable', {method: "POST", body: JSON.stringify({id: id})});
}

const Example = () => {
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string | undefined>
  >({});

  console.log("Deleting item");
  deleteFromSQLTable(0);

  //keep track of rows that have been edited
  const [editedUsers, setEditedUsers] = useState<Record<string, User>>({});

  //call CREATE hook
  const { mutateAsync: createUser, isPending: isCreatingUser } =
    useCreateUser();
  //call READ hook
  const {
    data: fetchedUsers = [],
    isError: isLoadingUsersError,
    isFetching: isFetchingUsers,
    isLoading: isLoadingUsers,
  } = useGetUsers();
  //call UPDATE hook
  const { mutateAsync: updateUsers, isPending: isUpdatingUser } =
    useUpdateUsers();
  //call DELETE hook
  const { mutateAsync: deleteUser, isPending: isDeletingUser } =
    useDeleteUser();

  //CREATE action
  const handleCreateUser: MRT_TableOptions<User>['onCreatingRowSave'] = async ({
    values,
    exitCreatingMode,
  }) => {
    const newValidationErrors = validateUser(values);
    if (Object.values(newValidationErrors).some((error) => !!error)) {
      setValidationErrors(newValidationErrors);
      return;
    }
    setValidationErrors({});
    await createUser(values);
    exitCreatingMode();
  };

  //UPDATE action
  const handleSaveUsers = async () => {
    if (Object.values(validationErrors).some((error) => !!error)) return;
    await updateUsers(Object.values(editedUsers));
    setEditedUsers({});
  };

  //DELETE action
  const openDeleteConfirmModal = (row: MRT_Row<User>) =>
    modals.openConfirmModal({
      title: 'Are you sure you want to delete this user?',
      children: (
        <Text>
          Are you sure you want to delete the row? This action cannot be undone.
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => deleteUser(row.original.OfferingID),
    });

  const columns = useMemo<MRT_ColumnDef<User>[]>(
    () => [
      {
        accessorKey: 'OfferingID',
        header: 'Offering ID',
        enableEditing: false,
        size: 80,
      },
      {
        accessorKey: 'OfferingName',
        header: 'Offering Name',
        mantineEditTextInputProps: ({ cell, row }) => ({
          required: true,
          error: validationErrors?.[cell.id],
          //store edited user in state to be saved later
          onBlur: (event) => {
            const validationError = !validateRequired(event.currentTarget.value)
              ? 'Required'
              : undefined;
            setValidationErrors({
              ...validationErrors,
              [cell.id]: validationError,
            });
            // console.log("ROW ROW")
            // console.log();
            let combined:any = row._valuesCache;

            let orRow: any = row.original

            for (const key in orRow) {
              if (orRow.hasOwnProperty(key)) { // Check to make sure the property is not from the prototype chain
                const value:any = orRow[key];
                
                if (!(key in combined))
                {
                  combined[key] = value;
                }
                
              }
            }

            setEditedUsers({ ...editedUsers, [row.id]: combined });
          },
        }),
      },
      {
        accessorKey: 'Price',
        header: 'Price',
        mantineEditTextInputProps: ({ cell, row }) => ({
          required: true,
          error: validationErrors?.[cell.id],
          //store edited user in state to be saved later
          onBlur: (event) => {
            const validationError = !validateRequired(event.currentTarget.value)
              ? 'Required'
              : undefined;
            setValidationErrors({
              ...validationErrors,
              [cell.id]: validationError,
            });

            let combined:any = row._valuesCache;

            let orRow: any = row.original

            for (const key in orRow) {
              if (orRow.hasOwnProperty(key)) { // Check to make sure the property is not from the prototype chain
                const value:any = orRow[key];
                
                if (!(key in combined))
                {
                  combined[key] = value;
                }
                
              }
            }

            setEditedUsers({ ...editedUsers, [row.id]: combined });
          },
        }),
      }
    ],
    [editedUsers, validationErrors],
  );

  const table = useMantineReactTable({
    columns,
    data: fetchedUsers,
    createDisplayMode: 'row', // ('modal', and 'custom' are also available)
    editDisplayMode: 'table', // ('modal', 'row', 'cell', and 'custom' are also available)
    enableEditing: true,
    enableRowActions: true,
    positionActionsColumn: 'last',
    getRowId: (row) => String(row.OfferingID),
    mantineToolbarAlertBannerProps: isLoadingUsersError
      ? {
          color: 'red',
          children: 'Error loading data',
        }
      : undefined,
    mantineTableContainerProps: {
      
    },
    onCreatingRowCancel: () => setValidationErrors({}),
    onCreatingRowSave: handleCreateUser,
    // renderRowActions: ({ row }) => (
    //   <Tooltip label="Delete">
    //     <ActionIcon color="red" onClick={() => openDeleteConfirmModal(row)}>
    //       <IconTrash />
    //     </ActionIcon>
    //   </Tooltip>
    // ),
    renderBottomToolbarCustomActions: () => (
      <Button
        color="blue"
        onClick={handleSaveUsers}
        disabled={
          Object.keys(editedUsers).length === 0 ||
          Object.values(validationErrors).some((error) => !!error)
        }
        loading={isUpdatingUser}
      >
        Save
      </Button>
    ),
    renderTopToolbarCustomActions: ({ table }) => (
      <Button
        onClick={() => {
          table.setCreatingRow(true); //simplest way to open the create row modal with no default values
          //or you can pass in a row object to set default values with the `createRow` helper function
          // table.setCreatingRow(
          //   createRow(table, {
          //     //optionally pass in default values for the new row, useful for nested data or other complex scenarios
          //   }),
          // );
        }}
      >
        Create New Offering
      </Button>
    ),
    state: {
      isLoading: isLoadingUsers,
      isSaving: isCreatingUser || isUpdatingUser || isDeletingUser,
      showAlertBanner: isLoadingUsersError,
      showProgressBars: isFetchingUsers,
    },
  });

  return <MantineReactTable table={table} />;
};

//CREATE hook (post new user to api)
function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (user: User) => {
      //send api update request here
      await new Promise((resolve) => setTimeout(resolve, 1000)); //fake api call
      
      console.log("NEW USER MADE")
      console.log(user)

      const inUser:any = user;

      const { ["mrt-row-actions"]: _, ...newObject } = inUser;
      // TODO: Fix bug where editing row after adding it makes duplicate
      // IDs not flowing in
      newObject["OfferingID"] = simpleHash(newObject.OfferingName, String(newObject.Price));

      updateSQLTable([newObject]);

      return Promise.resolve();
    },
    //client side optimistic update
    onMutate: (newUserInfo: User) => {
      // TODO: Fix bug where editing row after adding it makes duplicate
      queryClient.setQueryData(
        ['users'],
        (prevUsers: any) =>
          [
            ...prevUsers,
            {
              ...newUserInfo,
              OfferingID: simpleHash(newUserInfo.OfferingName, String(newUserInfo.Price)),
            },
          ] as User[],
      );
    },
    //onSettled: () => queryClient.invalidateQueries({ queryKey: ['users'] }), //refetch users after mutation, disabled for demo
  });
}

//READ hook (get users from api)
function useGetUsers() {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      //send api request here
      const response = await fetch('/api/getTable');

      let jsonR = await response.json();

      //const { data: tableData, error: greetingError } = useSWR('/api/getTable', fetcher);

      if (jsonR != undefined)
      {
          const users: User[] = jsonR.map((offer: User) => ({
            OfferingID: offer.OfferingID,
            OfferingName: offer.OfferingName,
            Price: offer.Price
        }));

        return Promise.resolve(users);
      }
      else
      {
        return Promise.resolve(fakeData);
      }


    },
    refetchOnWindowFocus: false,
  });
}

//deleteFromTable



function updateSQLTable(data: any)
{
  console.log(data);
  if (data != undefined && data.length != 0)
  {
    for (let j = 0; j < data.length; j++)
    {
      console.log("test1")
      console.log(data[j])

      const { ["mrt-row-actions"]: _, ...newObject } = data[j];

      fetch('/api/insertTable', {method: "POST", body: JSON.stringify(newObject)});
    }
  }
}

//UPDATE hook (put users in api)
function useUpdateUsers() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (users: User[]) => {
      //send api update request here
      await new Promise((resolve) => setTimeout(resolve, 1000)); //fake api call
      console.log("Users");
      console.log(users);

      updateSQLTable(users);


      // console.log("Data");
      // console.log(queryClient.getQueryData(['users']));
      

      return Promise.resolve();
    },
    //client side optimistic update
    onMutate: (newUsers: User[]) => {
      queryClient.setQueryData(
        ['users'],
        (prevUsers: any) =>
          prevUsers?.map((user: User) => {
            const newUser = newUsers.find((u) => u.OfferingID === user.OfferingID);


            return newUser ? newUser : user;
          }),
      );
    },
    // onSettled: () => queryClient.invalidateQueries({ queryKey: ['users'] }), //refetch users after mutation, disabled for demo
  });
}

//DELETE hook (delete user in api)
function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: number) => {
      //send api update request here
      await new Promise((resolve) => setTimeout(resolve, 1000)); //fake api call
      return Promise.resolve();
    },
    //client side optimistic update
    onMutate: (userId: number) => {
      queryClient.setQueryData(
        ['users'],
        (prevUsers: any) =>
          prevUsers?.filter((user: User) => user.OfferingID !== userId),
      );
    },
    // onSettled: () => queryClient.invalidateQueries({ queryKey: ['users'] }), //refetch users after mutation, disabled for demo
  });
}

const queryClient = new QueryClient();

const ExampleWithProviders = () => (
  //Put this with your other react-query providers near root of your app
  <QueryClientProvider client={queryClient}>
    <ModalsProvider>
      <Example />
    </ModalsProvider>
  </QueryClientProvider>
);

export default ExampleWithProviders;

const validateRequired = (value: string) => !!value?.length;
const validateEmail = (email: string) =>
  !!email.length &&
  email
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );

function validateUser(user: User) {
  return {
    OfferingID: '',
    OfferingName:  '',
    Price:  '',
  };
}
