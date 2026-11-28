// Modèle : validation des champs `nom`, `adresse`, `latitude`, `longitude`.
export class ValidationError extends Error {
  constructor(message) { super(message); this.name = 'ValidationError'; this.status = 400; }
}

const CHAMPS = ["nom","adresse","latitude","longitude"];

export function validateItem(body = {}) {
  for (const cle of CHAMPS) {
    const valeur = body[cle];
    if (valeur === undefined || valeur === null || String(valeur).trim() === '') {
      throw new ValidationError('Le champ ' + cle + ' est obligatoire.');
    }
  }
  return true;
}
