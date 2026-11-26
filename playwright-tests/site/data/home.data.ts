export type PetListing = {
  readonly name: string;
  readonly species: string;
  readonly breed: string;
  readonly age: number;
  readonly gender: string;
  readonly size: string;
  readonly description: string;
  readonly imageUrl: string | null;
  readonly status: string;
};

export type AuthenticationErrorResponse = {
  readonly error: {
    readonly message: string;
  };
};

export type PetListResponse = {
  readonly pets: readonly PetListing[];
};

export type JsonRouteResponse<T> = {
  readonly status: number;
  readonly contentType: 'application/json';
  readonly body: T;
};

export type HomePageExpectedValues = {
  readonly documentTitle: string;
  readonly heroHeading: string;
  readonly browseLink: string;
  readonly petsListingHeading: string;
  readonly findAPetForm: string;
  readonly loginHeading: string;
  readonly petName: string;
};

export type HomePageData = {
  readonly routes: {
    readonly authMe: string;
    readonly pets: string;
  };
  readonly authMe: JsonRouteResponse<AuthenticationErrorResponse>;
  readonly pets: JsonRouteResponse<PetListResponse>;
  readonly expected: HomePageExpectedValues;
};

const homePagePet: PetListing = {
  name: 'Luna',
  species: 'dog',
  breed: 'Labrador mix',
  age: 3,
  gender: 'female',
  size: 'large',
  description: 'A friendly, energetic dog.',
  imageUrl: null,
  status: 'available',
};

export const homePageData: HomePageData = {
  routes: {
    authMe: '**/api/auth/me',
    pets: '**/api/pets**',
  },
  authMe: {
    status: 401,
    contentType: 'application/json',
    body: { error: { message: 'Authentication is required' } },
  },
  pets: {
    status: 200,
    contentType: 'application/json',
    body: { pets: [homePagePet] },
  },
  expected: {
    documentTitle: 'Pet Adoption',
    heroHeading: 'Find your new best friend.',
    browseLink: 'Browse available pets',
    petsListingHeading: 'Pets looking for a home',
    findAPetForm: 'Find a pet',
    loginHeading: 'Welcome back',
    petName: homePagePet.name,
  },
};
