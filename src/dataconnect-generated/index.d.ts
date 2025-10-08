import { ConnectorConfig, DataConnect, QueryRef, QueryPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export enum PetSize {
  SMALL = "SMALL",
  MEDIUM = "MEDIUM",
  LARGE = "LARGE",
};

export enum PetType {
  DOG = "DOG",
  CAT = "CAT",
  BIRD = "BIRD",
  RODENT = "RODENT",
  OTHER = "OTHER",
};



export interface GetAllPetsNearbyData {
  pets: ({
    id: UUIDString;
    name: string;
    type: PetType;
    size: PetSize;
    geohash?: string | null;
    latitude?: number | null;
    longitude?: number | null;
  } & Pet_Key)[];
}

export interface GetAllPetsNearbyVariables {
  geohash: string;
}

export interface Notification_Key {
  id: UUIDString;
  __typename?: 'Notification_Key';
}

export interface Pet_Key {
  id: UUIDString;
  __typename?: 'Pet_Key';
}

export interface Report_Key {
  id: UUIDString;
  __typename?: 'Report_Key';
}

export interface Sighting_Key {
  id: UUIDString;
  __typename?: 'Sighting_Key';
}

export interface User_Key {
  id: string;
  __typename?: 'User_Key';
}

interface GetAllPetsNearbyRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAllPetsNearbyVariables): QueryRef<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAllPetsNearbyVariables): QueryRef<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
  operationName: string;
}
export const getAllPetsNearbyRef: GetAllPetsNearbyRef;

export function getAllPetsNearby(vars: GetAllPetsNearbyVariables): QueryPromise<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
export function getAllPetsNearby(dc: DataConnect, vars: GetAllPetsNearbyVariables): QueryPromise<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;

