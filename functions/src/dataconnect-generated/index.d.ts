import { ConnectorConfig } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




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

