import { Case, Couleur, EtatDeLaPartie, getPiece, jouer, memeCase, Piece, Plateau } from "./model";
const SAUTS_CAVALIER = [
  [-2, -1], [-2, 1],
  [-1, -2], [-1, 2],
  [1, -2],  [1, 2],
  [2, -1],  [2, 1],
];

const DIRECTIONS_TOUR = [
  [-1, 0], 
  [1, 0],  
  [0, -1], 
  [0, 1],  
];
const DIRECTIONS_FOU = [
  [-1, -1], 
  [-1, 1],  
  [1, -1],  
  [1, 1],  
];

const DIRECTIONS_DAME = [...DIRECTIONS_TOUR, ...DIRECTIONS_FOU];
export function estDansPlateau(position: Case): boolean {
  return position.ligne >= 0 && position.ligne <=7
      && position.colonne >= 0 && position.colonne <=7;
}


export function couleurAdverse(couleur:Couleur):Couleur{
    return couleur==='Blanc'?'Noir':'Blanc';
}

export function trouverRoi(plateau:Plateau, couleur:Couleur):Case{
    let position : Case = {ligne:0,colonne:0};
    for (let l=0;l<plateau.length;l++){
        for (let c=0;c<plateau.length;c++){
            const piece:Piece|null=plateau[l][c];
            if (piece?.piece==='Roi' &&couleur===piece.couleur){
                position= {ligne:l,colonne:c};
                
            }
        }
    }
    return position;
    
}

export function estAttaquee(plateau:Plateau, position:Case, couleurAttaquant:Couleur):boolean{
    for (let l=0;l<plateau.length;l++){
        for (let c=0;c<plateau.length;c++){
            const posChoisie:Case={ligne:l,colonne:c}
            const piece : Piece|null=getPiece(plateau,posChoisie);
            if (destinationPossible(plateau,posChoisie).some((positionAttaque)=>
                (piece?.piece !== null && 
                memeCase(position,positionAttaque) &&
                couleurAttaquant === piece?.couleur
                ))){
                return true;
            }
        }
    }
    return false;
}


export function destinationsLegales(etat:EtatDeLaPartie, position:Case):Array<Case>{
    const caseLegale:Array<Case>=[];
    const destination=destinationPossible(etat.plateau,position);
    const couleur:Couleur=couleurAdverse(etat.joueur);
    const posRoi:Case= trouverRoi(etat.plateau,etat.joueur)
    for (const element of destination){
        const nouvelEtat=jouer(etat,{caseDepart:position,caseArrive:element});
        if (!(estAttaquee(nouvelEtat.plateau,posRoi,couleur))){
            caseLegale.push(element);
        }
    }
    return caseLegale;
}

export function destinationPossible(plateau:Plateau,position:Case):Array<Case>{
    const casePossible :Array<Case>=[];
    const piece:Piece|null=getPiece(plateau,position);

    if (piece?.piece ==='Roi'){
        for (let ligne = position.ligne - 1; ligne <= position.ligne + 1; ligne++) {
            for (let colonne = position.colonne - 1; colonne <= position.colonne + 1; colonne++) {    
                let  arrivee: Case = { ligne, colonne };
                if (estDansPlateau(arrivee)) {
                    const cible = getPiece(plateau,arrivee);
                    if (cible === null || cible.couleur !== piece.couleur) {
                        casePossible.push(arrivee);
                    }
                } 
            }
        }
    }
    if (piece?.piece ==='Cavalier'){
        for (const [dl, dc] of SAUTS_CAVALIER) {
            let  arrivee: Case = { ligne: position.ligne + dl, colonne: position.colonne + dc };
            if (estDansPlateau(arrivee)) {
                const cible = getPiece(plateau,arrivee);
                if (cible === null || cible.couleur !== piece.couleur) {
                    casePossible.push(arrivee);
                }
            } 
        }
    }
    if (piece?.piece ==='Tour'){
          for (const [dl, dc] of DIRECTIONS_TOUR) {
            let arrivee: Case = { ligne: position.ligne + dl, colonne: position.colonne + dc };
            while (estDansPlateau(arrivee)) {
                const cible = getPiece(plateau,arrivee);
                if (cible=== null){
                    casePossible.push(arrivee);
                }
                else if (cible.couleur !== piece.couleur){
                    casePossible.push(arrivee);
                    break
                }
                else {
                    break
                }
                arrivee = { ligne: arrivee.ligne + dl, colonne: arrivee.colonne + dc };
            }
        }
    }
    if (piece?.piece ==='Fou'){
        for (const [dl, dc] of DIRECTIONS_FOU) {
            let arrivee: Case = { ligne: position.ligne + dl, colonne: position.colonne + dc };
            while (estDansPlateau(arrivee)) {
                const cible = getPiece(plateau,arrivee);
                if (cible=== null){
                    casePossible.push(arrivee);
                }
                else if (cible.couleur !== piece.couleur){
                    casePossible.push(arrivee);
                    break
                }
                else {
                    break
                }
                arrivee = { ligne: arrivee.ligne + dl, colonne: arrivee.colonne + dc };
            }
        }
    }
    if (piece?.piece==="Dame"){
        for (const[dl,dc] of DIRECTIONS_DAME){
            let arrivee : Case= {ligne:position.ligne+dl,colonne:position.colonne+dc};
            while(estDansPlateau(arrivee)){
                const cible = getPiece(plateau,arrivee);
                if (cible=== null){
                    casePossible.push(arrivee);
                }
                else if (cible.couleur !== piece.couleur){
                    casePossible.push(arrivee);
                    break
                }
                else {
                    break
                }
                arrivee = { ligne: arrivee.ligne + dl, colonne: arrivee.colonne + dc };
            }
        }
    }
    if (piece?.piece==="Pion"){
        
        const sens = piece.couleur === 'Blanc' ? -1 : 1;
        const ligneDepart = piece.couleur === 'Blanc' ? 6 : 1;
        const unPas: Case = { ligne: position.ligne + sens, colonne: position.colonne };
        
        if (estDansPlateau(unPas) && getPiece(plateau, unPas) === null ) {
            casePossible.push(unPas);

            const deuxPas: Case = { ligne: position.ligne + 2 * sens, colonne: position.colonne };

            if (position.ligne === ligneDepart && getPiece(plateau, deuxPas) === null) {
                casePossible.push(deuxPas);
            }
        }
        const diagGauche: Case = { ligne: position.ligne + sens, colonne: position.colonne -1};

        if (estDansPlateau(diagGauche))  {
            const cible = getPiece(plateau,diagGauche);

            if (cible !== null && cible.couleur !== piece.couleur) {
                casePossible.push(diagGauche);
            }
        } 
        const diagDroite: Case = { ligne: position.ligne + sens, colonne: position.colonne +1};

        if (estDansPlateau(diagDroite))  {
            const cible = getPiece(plateau,diagDroite);

            if (cible !== null && cible.couleur !== piece.couleur) {
                casePossible.push(diagDroite);
            }
        } 
    }
    return casePossible;
}