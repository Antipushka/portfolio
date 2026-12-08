import floorPlan from '../assets/journal/floor-plan.webp';
import architecture from '../assets/journal/architecture.webp';
import digitalKey from '../assets/journal/digital-key.webp';
import map from '../assets/journal/map.webp';
import materials from '../assets/journal/materials.webp';
import shortlist from '../assets/journal/shortlist.webp';

const images = {
  floorPlan: { image: floorPlan, alt: 'Residential scale model and floor plan on a worktable' },
  architecture: { image: architecture, alt: 'A contemporary apartment building in late-afternoon light' },
  digitalKey: { image: digitalKey, alt: 'A phone displaying a digital key beside a door' },
  map: { image: map, alt: 'Folded city map with a location marker on a tabletop' },
  materials: { image: materials, alt: 'Cutaway samples of ribbed metal panels on a workbench' },
  shortlist: { image: shortlist, alt: 'Overlapping apartment floor plans marked with paper tabs' },
};

export const notes = [
  {
    slug: 'start-with-the-floor-plan',
    title: 'Start with the floor plan',
    cover: images.floorPlan,
    detail: images.shortlist,
    summary: 'How interactive floor plans connect property search results with the building itself.',
    text: 'A results list makes apartments easy to compare by price, area and number of bedrooms. An interactive floor plan answers a different question. It shows where a home sits in the building and how its layout relates to neighbouring units, lifts or stairs.',
    pullLine: 'A floor plan shows where each result sits in the building.',
    closing: 'Keep the same apartment identifier and availability in the list, the floor plan and the detail page. When someone moves between those views, preserve their filters and selected floor. Offer a list alongside the interactive plan so people can reach the same homes using a keyboard or a small screen.',
  },
  {
    slug: 'give-practical-details-room',
    title: 'Give practical details room',
    cover: images.digitalKey,
    detail: images.map,
    summary: 'What to prioritise when designing mobile access for hotels and member spaces.',
    text: 'A mobile key is usually opened at the door, when the user’s attention is divided. Put the access action within easy reach and show which door or location the key is for. Use a text status alongside any colour or animation so the user can tell whether the door is unlocked, the key expired or another step is needed.',
    pullLine: 'At the door, the key is the interface.',
    closing: 'A membership or booking website gives visitors room to explore. The key has a narrower job. Keep the visual identity consistent between them, then make the access screen useful on its own by placing help and any fallback instructions close to the key.',
  },
  {
    slug: 'a-sense-of-place',
    title: 'A sense of place',
    cover: images.architecture,
    detail: images.floorPlan,
    summary: 'How to use architectural photography to give a property catalogue context.',
    text: 'Photographs of a building can take a reader from the street to the rooms inside. An exterior view helps them understand the architecture and its surroundings. A photograph at eye level helps them judge the character of an entrance, courtyard or shared space.',
    pullLine: 'A wide view situates the building. A closer view brings it to a human scale.',
    closing: 'Give each development the same core information so readers can compare location, layouts and availability. Let the photographs vary according to the place. Captions can identify the spaces in each image and distinguish completed buildings from architectural renderings.',
  },
  {
    slug: 'put-the-specification-first',
    title: 'Put the specification first',
    cover: images.materials,
    detail: images.shortlist,
    summary: 'What a B2B product page needs to show when the purchase starts with a technical brief.',
    text: 'A product image helps buyers recognise a component. Dimensions, materials and compatibility help them decide whether it fits the job. Make those specifications easy to scan, and place important constraints alongside the relevant variant instead of burying them at the end of a technical document.',
    pullLine: 'Product specifications belong where the comparison happens.',
    closing: 'The catalogue can expose a few comparable attributes to help buyers narrow the range. The product page provides the full specification, units, tolerances and documents for the selected variant. Use the same labels and units in both places so readers can carry a comparison from one page to the next.',
  },
  {
    slug: 'give-the-catalogue-a-map',
    title: 'Give the catalogue a map',
    cover: images.map,
    detail: images.architecture,
    summary: 'How a map and a list help visitors find the right venue in a multi-location directory.',
    text: 'Geography can be the first filter when someone looks for a club, hotel or workspace. A map makes distances and neighbourhoods easier to understand, while a searchable list makes names and addresses easy to scan. Highlight the same location in both views when a reader makes a selection.',
    pullLine: 'A map answers “where” before the venue page answers “what’s there?”',
    closing: 'After people choose a location, the detail page can focus on the practical questions that follow, such as access, opening hours and facilities. Keep the list usable without the map, including on a touch screen or when map tiles load slowly.',
  },
  {
    slug: 'keep-the-shortlist-within-reach',
    title: 'Keep the shortlist within reach',
    cover: images.shortlist,
    detail: images.floorPlan,
    summary: 'How a saved-apartments view helps buyers return to a property search and compare their options.',
    text: 'Saving an apartment lets someone continue browsing without losing a promising option. Give saved homes their own view and show the details people are likely to compare there, including price, floor, area and current availability.',
    pullLine: 'The shortlist is where browsing turns into comparison.',
    closing: 'Make it easy to add or remove a home from either the catalogue or its detail page. If an apartment becomes unavailable, show its status on the saved list. That gives buyers enough context to update their plans and look for alternatives.',
  },
];
