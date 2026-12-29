export type Couleur = 'Blanc' | 'Noir';
export type TypePieces = 'Roi' | 'Dame' | 'Tour' | 'Fou' | 'Cavalier' | 'Pion';

export type Plateau = (Piece | null)[][];

export interface Piece{
    couleur:Couleur;
    piece:TypePieces;
}

// fonction de deplacement a faire en fonction du type de la piece
// la ligne 0 correspond à la rangee 8 (le côte des noirs), la ligne 7 à la rangee 1 ;
// la colonne 0 correspond à la colonne « a », la colonne 7 à « h ».


export type Ligne = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Colonne = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Case{
    ligne:number;
    colonne: number;
}


export interface RoquePossible {
    petitBlanc:boolean;
    grandBlanc:boolean;

    petitNoir:boolean;
    grandNoir:boolean;

}

export interface Coup{
    caseDepart:Case;
    caseArrive:Case;
}

export interface EtatDeLaPartie{
    plateau:Plateau;
    joueur:Couleur;
    roquePossible:RoquePossible;
    priseEnPassant:Case | null;
    historique:Array<Coup>;
}



export function nouvellePartie(): EtatDeLaPartie{
    const plateau : Plateau =[];

    const listeDepart : TypePieces[] = ['Tour','Cavalier','Fou','Dame','Roi','Fou','Cavalier','Tour'];
    
    for (let ligne=0;ligne<8;ligne++){
        plateau[ligne] = [];

        for (let colonne=0;colonne<8;colonne++){
            plateau[ligne][colonne] = null;

        }
    }
    for (let colonne=0;colonne<8;colonne++){
        // lignes de pieces majeures
        const pieceNoir : Piece = {couleur:"Noir", piece:listeDepart[colonne]};
        plateau[0][colonne]= pieceNoir;

        const pieceBlanc : Piece = {couleur:"Blanc", piece:listeDepart[colonne]};
        plateau[7][colonne]= pieceBlanc;

        // lignes de pions
        const pionNoir: Piece= {couleur:'Noir',piece:'Pion'};
        plateau[1][colonne]=pionNoir;

        const pionBlanc: Piece= {couleur:'Blanc',piece:'Pion'};
        plateau[6][colonne]=pionBlanc;

    }
    const etatDeLaPartie:EtatDeLaPartie={plateau:plateau,
                                        joueur:'Blanc',
                                        roquePossible:{petitBlanc:true,grandBlanc:true,petitNoir:true,grandNoir:true},
                                        priseEnPassant:null,
                                        historique:[]};
    return etatDeLaPartie;
}

export function getPiece(plateau: Plateau, position: Case): Piece | null {
  return plateau[position.ligne][position.colonne];
}

export function copiePlateau(plateau:Plateau):Plateau{
    const nouveauPlateau:Plateau=[];

    for (let ligne=0;ligne<8;ligne++){
        nouveauPlateau[ligne] = [];
        for (let colonne=0;colonne<8;colonne++){
            nouveauPlateau[ligne][colonne] = plateau[ligne][colonne];
        }
    }

  return nouveauPlateau;
}

export function jouer(etatDeLaPartie:EtatDeLaPartie, coup:Coup):EtatDeLaPartie{
    const plateau:Plateau=copiePlateau(etatDeLaPartie.plateau);
    const piece:Piece|null=getPiece(plateau,coup.caseDepart);
    plateau[coup.caseArrive.ligne][coup.caseArrive.colonne]=piece;
    plateau[coup.caseDepart.ligne][coup.caseDepart.colonne]=null;

    let couleurJeu:Couleur=etatDeLaPartie.joueur;
    if (couleurJeu==='Blanc'){
        couleurJeu='Noir';
    }
    else{
        couleurJeu='Blanc';
    }
    const historique: Array<Coup> = [...etatDeLaPartie.historique, coup];

    const etatDeLaPartieApresCoup:EtatDeLaPartie={plateau:plateau,
                                                joueur:couleurJeu,
                                                roquePossible:etatDeLaPartie.roquePossible,
                                                priseEnPassant:null,historique:historique};
    return etatDeLaPartieApresCoup;   
}
export function memeCase(a: Case, b: Case): boolean {
  return a.ligne === b.ligne && a.colonne === b.colonne;
}