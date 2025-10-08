import { queryRef, executeQuery, validateArgs } from 'firebase/data-connect';

export const PetSize = {
  SMALL: "SMALL",
  MEDIUM: "MEDIUM",
  LARGE: "LARGE",
}

export const PetType = {
  DOG: "DOG",
  CAT: "CAT",
  BIRD: "BIRD",
  RODENT: "RODENT",
  OTHER: "OTHER",
}

export const connectorConfig = {
  connector: 'example',
  service: 'pawdarlive',
  location: 'europe-west1'
};

export const getAllPetsNearbyRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAllPetsNearby', inputVars);
}
getAllPetsNearbyRef.operationName = 'GetAllPetsNearby';

export function getAllPetsNearby(dcOrVars, vars) {
  return executeQuery(getAllPetsNearbyRef(dcOrVars, vars));
}

