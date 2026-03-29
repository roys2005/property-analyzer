/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, SavedDeal } from '../types';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'DEAL-9921',
    address: '842 Silver Oak Drive',
    city: 'Austin',
    state: 'TX',
    price: 425000,
    beds: 4,
    baths: 3,
    sqft: 2450,
    image: 'https://picsum.photos/seed/house1/800/600',
    type: 'Single Family',
    estYield: 6.8
  },
  {
    id: 'DEAL-1200',
    address: '1200 Sunset Boulevard',
    city: 'Los Angeles',
    state: 'CA',
    price: 850000,
    beds: 5,
    baths: 4.5,
    sqft: 3800,
    image: 'https://picsum.photos/seed/house2/800/600',
    type: 'Luxury Estate',
    estYield: 4.2
  },
  {
    id: 'DEAL-4549',
    address: '45-49 North Beacon St',
    city: 'Boston',
    state: 'MA',
    price: 1250000,
    beds: 9,
    baths: 6,
    sqft: 5200,
    image: 'https://picsum.photos/seed/house3/800/600',
    type: 'Multi-Family',
    estYield: 8.1
  },
  {
    id: 'DEAL-2201',
    address: '2201 Cedar Ridge',
    city: 'Portland',
    state: 'OR',
    price: 340000,
    beds: 3,
    baths: 2,
    sqft: 1850,
    image: 'https://picsum.photos/seed/house4/800/600',
    type: 'Long-term Rental',
    estYield: 7.4
  }
];

export const INITIAL_SAVED_DEALS: SavedDeal[] = [
  {
    ...MOCK_PROPERTIES[0],
    cashFlow: 842.15,
    capRate: 7.2,
    cocReturn: 11.4,
    status: 'High Priority'
  },
  {
    ...MOCK_PROPERTIES[1],
    cashFlow: 1250.00,
    capRate: 16.5,
    cocReturn: 15.1,
    status: 'Watching'
  },
  {
    ...MOCK_PROPERTIES[2],
    cashFlow: 540.00,
    capRate: 12.8,
    cocReturn: 10.2,
    status: 'Watching'
  }
];
