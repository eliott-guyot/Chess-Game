export type Couleur = 'Blanc' | 'Noir';
export type TypePieces = 'Roi' | 'Dame' | 'Tour' | 'Fou' | 'Cavalier' | 'Pion';

export type Plateau = (Piece | null)[][];

export interface Piece{
    couleur:Couleur;
    piece:TypePieces;
}

// fonction de deplacement a faire en fonction du type de la piece
// la ligne 0 correspond à la rangée 8 (le côté des noirs), la ligne 7 à la rangée 1 ;
// la colonne 0 correspond à la colonne « a », la colonne 7 à « h ».


export type Ligne = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Colonne = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Case{
    ligne:Ligne;
    colonne: Colonne;
}

export function startGame(): Plateau{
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

        // lignes de vide
        plateau[2][colonne]=null;
        plateau[3][colonne]=null;
        plateau[4][colonne]=null;
        plateau[5][colonne]=null;  

    }        
    return plateau;
}

export interface RoquePossible {
    blancFait:Boolean;
    noirFait:Boolean;
    petit:Boolean;
    grand:Boolean;
}

export interface Coup{
    caseDepart:Case;
    caseArrivé:Case;
}

export interface EtatDeLaPartie{
    plateau:Plateau;
    joueur1:Couleur;
    roquePossible:RoquePossible;
    priseEnPassant:Case | null;
    historique:Array<Coup>;
}

