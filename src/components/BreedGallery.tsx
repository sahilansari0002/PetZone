import { petsData } from '../data/petsData';
import { Link } from 'react-router-dom';

export function BreedGallery({ compact = false }: { compact?: boolean }) {
  return (
    <section className="container mx-auto px-4 text-center py-12">
      <h2 className="font-bold text-3xl">Explore dog and cat breeds</h2>
      <p className="mt-2 text-gray-600">
        Illustrative photos. Contact a shelter for current adoption
        availability.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-7">
        {petsData.slice(0, compact ? 4 : 8).map((pet) => (
          <figure
            key={pet.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm"
          >
            <img
              className="aspect-square object-cover w-full hover:scale-105 transition-transform"
              src={pet.imageUrl}
              alt={pet.breed}
            />
            <figcaption className="py-4 font-semibold">{pet.breed}</figcaption>
          </figure>
        ))}
      </div>
      <Link className="meet" to="/shelters">
        Find a shelter
      </Link>
    </section>
  );
}
