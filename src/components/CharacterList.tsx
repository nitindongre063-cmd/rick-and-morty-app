import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearch } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { getCoreRowModel, useReactTable, type ColumnDef } from '@tanstack/react-table';
import axios from 'axios';
import { Link } from '@tanstack/react-router';

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
}

interface ApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

const fetchCharacters = async (page: number): Promise<ApiResponse> => {
  const response = await axios.get(`https://rickandmortyapi.com/api/character?page=${page}`);
  return response.data;
};

export default function CharacterList() {
  const queryClient = useQueryClient();
  const { page = 1 } = useSearch({ from: '/' });
  const [currentPage, setCurrentPage] = useState(page);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['characters', currentPage],
    queryFn: () => fetchCharacters(currentPage),
  });

  const columns = useMemo<ColumnDef<Character>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => (
          <Link to="/character/$id" params={{ id: String(row.original.id) }}>
            {row.getValue('name')}
          </Link>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <span>{getValue() as string}</span>,
      },
      {
        accessorKey: 'species',
        header: 'Species',
        cell: ({ getValue }) => <span>{getValue() as string}</span>,
      },
    ],
    []
  );

  const table = useReactTable({
    data: data?.results || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    window.history.pushState({}, '', `/?page=${newPage}`);
  };

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['characters', currentPage] });
    refetch();
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Rick and Morty Characters</h1>
      <button onClick={handleRefresh}>Refresh</button>
      <table>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id}>{header.column.columnDef.header as string}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>{cell.getValue() as string}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <button
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          Previous
        </button>
        <span>Page {currentPage} of {data?.info.pages}</span>
        <button
          disabled={currentPage === data?.info.pages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}