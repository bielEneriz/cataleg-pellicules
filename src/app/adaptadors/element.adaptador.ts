import { ElementApiResponse, ElementCataleg } from '../models/element.model';

/**
 * Transforma un sol element de l'API al model intern de l'aplicació.
 */
export function adaptarElementApi(apiResponse: ElementApiResponse): ElementCataleg {
  return {
    id: apiResponse.id,
    titol: apiResponse.nom,
    descripcio: apiResponse.descripcio,
    categoria: apiResponse.categoria,
    preu: apiResponse.preu,
    imatgeUrl: apiResponse.imatge,
    esPopular: apiResponse.popular,
    unitats: apiResponse.stock,
    notes: []
  };
}

/**
 * Transforma un array d'elements de l'API al model intern.
 */
export function adaptarElementsApi(apiResponses: ElementApiResponse[]): ElementCataleg[] {
  return apiResponses.map(adaptarElementApi);
}
