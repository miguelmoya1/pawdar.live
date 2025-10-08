import { GetAllPetsNearbyData, GetAllPetsNearbyVariables } from '../';
import { ConnectorConfig, DataConnect, QueryRef, QueryPromise} from '@angular/fire/data-connect';
import { CreateQueryResult} from '@tanstack/angular-query-experimental';
import { CreateDataConnectQueryResult, CreateDataConnectQueryOptions } from '@tanstack-query-firebase/angular/data-connect';
import { FirebaseError } from 'firebase/app';
import { Injector } from '@angular/core';

type GetAllPetsNearbyArgs = GetAllPetsNearbyVariables | (() => GetAllPetsNearbyVariables);
export type GetAllPetsNearbyOptions = () => Omit<CreateDataConnectQueryOptions<GetAllPetsNearbyData, GetAllPetsNearbyVariables>, 'queryFn'>;
export function injectGetAllPetsNearby(args: GetAllPetsNearbyArgs, options?: GetAllPetsNearbyOptions, injector?: Injector): CreateDataConnectQueryResult<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
