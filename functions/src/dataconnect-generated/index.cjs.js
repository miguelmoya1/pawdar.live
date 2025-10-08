const { queryRef, executeQuery, validateArgs } = require('firebase/data-connect');

const PetSize = {
  SMALL: "SMALL",
  MEDIUM: "MEDIUM",
  LARGE: "LARGE",
}
exports.PetSize = PetSize;

const PetType = {
  DOG: "DOG",
  CAT: "CAT",
  BIRD: "BIRD",
  RODENT: "RODENT",
  OTHER: "OTHER",
}
exports.PetType = PetType;

const connectorConfig = {
  connector: 'example',
  service: 'pawdarlive',
  location: 'europe-west1'
};
exports.connectorConfig = connectorConfig;

const getAllPetsNearbyRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAllPetsNearby', inputVars);
}
getAllPetsNearbyRef.operationName = 'GetAllPetsNearby';
exports.getAllPetsNearbyRef = getAllPetsNearbyRef;

exports.getAllPetsNearby = function getAllPetsNearby(dcOrVars, vars) {
  return executeQuery(getAllPetsNearbyRef(dcOrVars, vars));
};
