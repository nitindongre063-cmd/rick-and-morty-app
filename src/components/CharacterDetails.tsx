import { useQuery } from '@tanstack/react-query';
import { useParams } from '@tanstack/react-router';
import axios from 'axios';
import { Link } from '@tanstack/react-router';

interface CharacterDetails {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: { name: string };
  location: { name: string };
  image: string;
}

const fetchCharacterDetails = async (id: string): Promise<CharacterDetails> => {
  const response = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);
  return response.data;
};

export default function CharacterDetails() {
  const { id } = useParams({ from: '/character/$id' });
  const { data, isLoading } = useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacterDetails(id),
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <Link to="/">Back to List</Link>
      <h1>{data?.name}</h1>
      <img src={data?.image} alt={data?.name} />
      <p>Status: {data?.status}</p>
      <p>Species: {data?.species}</p>
      <p>Type: {data?.type || 'N/A'}</p>
      <p>Gender: {data?.gender}</p>
      <p>Origin: {data?.origin.name}</p>
      <p>Location: {data?.location.name}</p>
    </div>
  );
}