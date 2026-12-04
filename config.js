/**
 * =========================================================================
 * CATALUNYA: REPTE ENERGÈTIC - CONFIGURACIÓ DE VISIBILITAT I ACCÉS
 * =========================================================================
 * 
 * Modifica els valors següents (true = visible/actiu, false = ocult/desactivat)
 * per controlar quines pestanyes i eines estan disponibles per als alumnes.
 */

window.APP_CONFIG = {
  // PESTANYES DE LA NAVEGACIÓ PRINCIPAL
  tabs: {
    repte: true,        // 'El Repte de Govern' (Portada / Introducció)
    fonts: true,        // 'Fonts d'Energia'
    centrals: true,     // 'Catàleg de Centrals'
    xarxa: true,        // 'Distribució, Xarxa i Demanda' (Smart Grid i Balanç)
    actors: true        // 'Actors Socials i Polítiques Públiques'
  },

  // ACCÉS AL SIMULADOR DE GOVERN
  // Si és false:
  // 1) S'oculta el botó/targeta de la capçalera a la portada.
  // 2) Es bloqueja l'accés directe a la URL /joc/index.html amb una pantalla de bloqueig.
  simulator: true
};
