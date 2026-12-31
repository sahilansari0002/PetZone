import { petsData } from '../data/petsData';
import { productsData } from '../data/productsData';

function fallback(img: HTMLImageElement) {
  if (img.dataset.replaced) return;
  const breed = img.dataset.breed?.toLowerCase();
  const species = img.dataset.species?.toLowerCase();
  const pet = petsData.find((p) => p.breed.toLowerCase() === breed);
  const product = productsData.find((p) => p.name === img.alt);
  const example =
    species === 'cat'
      ? 2
      : species === 'dog'
        ? 0
        : species === 'bird'
          ? 8
          : species === 'shelter'
            ? 9
            : 11;
  img.dataset.replaced = 'true';
  img.src =
    product?.imageUrl || pet?.imageUrl || '/photos/pet-' + example + '.webp';
  if (!product) {
    img.alt = 'Illustration · ' + (breed || species || 'Pet Zone');
    img.title = 'Example image. Original photo unavailable.';
    if (img.parentElement?.classList.contains('relative')) {
      const label = document.createElement('span');
      label.className =
        'absolute top-2 left-2 px-2 py-1 text-xs text-white rounded bg-black/70 pointer-events-none';
      label.textContent = 'Example image';
      img.parentElement.append(label);
    }
  }
}
export function installPhotoFallback() {
  document.addEventListener(
    'error',
    (event) => {
      if (event.target instanceof HTMLImageElement) fallback(event.target);
    },
    true,
  );
}
