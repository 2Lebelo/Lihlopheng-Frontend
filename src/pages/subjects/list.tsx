import { CreateButton } from '@/components/refine-ui/buttons/create'
import { DataTable } from '@/components/refine-ui/data-table/data-table'
import { Breadcrumb } from '@/components/refine-ui/layout/breadcrumb'
import { ListView } from '@/components/refine-ui/views/list-view'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DEPARTMENTS_OPTIONS } from '@/constants'
import { useTable } from '@refinedev/react-table'
import { Search } from 'lucide-react'
import { subject } from '@/types'
import React, { useMemo, useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { get } from 'http'
import { Badge } from '@/components/ui/badge'

const SubjectsList = () => {

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartments, setSelectedDepartments] = useState('all');

  const departmentFilter = selectedDepartments == 'all' ? [] : [
    {
      field: 'department',
      operator: 'eq' as const,
      value: selectedDepartments
    }
  ];

  const searchFilter = searchQuery ? [
    { field: 'name', operator: 'contains' as const, value: searchQuery }
  ] : [];

  const subjectsTable = useTable<subject>({
    columns: useMemo<ColumnDef<subject>[]>(() => [
      {
        id: 'code',
        accessorKey: 'code',
        header: () => <p className='column-title ml-2'>Code</p>,
        cell: ({ getValue }) => <span className='text-foreground'>{getValue<string>()}</span>
      },
      {
        id: 'name',
        accessorKey: 'name',
        header: () => <p className='column-title'>Name</p>,
        cell: ({ getValue }) => <span className='text-foreground'>{getValue<string>()}</span>,
        filterFn: 'includesString',
      },
      {
        id: 'department',
        accessorKey: 'department',
        size: 300,
        header: () => <p className='column-title'>Department</p>,
        cell: ({ getValue }) => <span className='truncate line-clamp-2'>{getValue<string>()}</span>
      },
      {
        id: 'description',
        accessorKey: 'description',
        header: () => <p className='column-title'>Description</p>,
        cell: ({ getValue }) => <span className='text-foreground'>{getValue<string>()}</span>,
      }
    ], []),
    refineCoreProps: {
      resource: 'subjects',
      pagination: { pageSize: 10, mode: 'server' },
      filters: {
        permanent: [...departmentFilter, ...searchFilter]
      },
      sorters: {
        initial: [
          {field: 'id', order: 'desc'}
        ]
      },
    }
  });

  return (
    <ListView>
      <Breadcrumb />
      <h1 className='page-title'>List</h1>
      <div className='intro-row'>
        <p>Quick access to metrics and management tools</p>
        <div className='actions-row'>
          <div className='search-field'>
            <Search className='search-icon' />
            <input
              type='text'
              placeholder='Search by name'
              className='pl-10 w-full'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className='flex gap-2 w-full sm:w-auto'>
            <Select
              value={selectedDepartments}
              // onChange={(e) => setSelectedDepartments(e.target.value)}
              onValueChange={setSelectedDepartments}
            >
              <SelectTrigger>
                <SelectValue placeholder='filter by departments' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  value='all'>
                  All Departments
                </SelectItem>
                {DEPARTMENTS_OPTIONS.map(department => (
                  <SelectItem
                    key={department.value}
                    value={department.value}>
                    {department.label}
                  </SelectItem>
                ))
                }
              </SelectContent>
            </Select>
            <CreateButton />
          </div>
        </div>
      </div>
      <DataTable table={subjectsTable} />
    </ListView>
  )
}

export default SubjectsList