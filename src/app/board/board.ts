import { Component, signal,computed } from '@angular/core';
import { nouvellePartie, jouer, EtatDeLaPartie,Case, Piece, getPiece, Coup,memeCase } from '../chess/model';
import { destinationPossible, destinationsLegales } from '../chess/regles';

@Component({
  imports: [],
  selector: 'app-board',
  styleUrl: './board.css',
  templateUrl: './board.html',
})
export class Board {
  etat = signal<EtatDeLaPartie>(nouvellePartie());
  selection = signal<Case | null>(null);
  destinations = computed(()=> {
    const position= this.selection();
    if (position===null){
      return [];
    }
    return destinationsLegales(this.etat(), position);
  })

  symbole(piece: Piece | null): string {
    if (piece?.piece==='Roi' && piece.couleur==='Blanc'){return '♔'}
    else if (piece?.piece==='Dame' && piece.couleur==='Blanc'){return '♕'}
    else if (piece?.piece==='Tour' && piece.couleur==='Blanc'){return '♖'}
    else if (piece?.piece==='Cavalier'&&piece.couleur==='Blanc'){return '♘'}
    else if (piece?.piece==='Fou'&&piece.couleur==='Blanc'){return '♗'}
    else if (piece?.piece==='Pion'&&piece.couleur==='Blanc'){return '♙'}
    else if (piece?.piece==='Roi'&&piece.couleur==='Noir'){return '♚'}
    else if (piece?.piece==='Dame'&&piece.couleur==='Noir'){return '♛'}
    else if (piece?.piece==='Tour'&&piece.couleur==='Noir'){return '♜'}
    else if (piece?.piece==='Fou'&&piece.couleur==='Noir'){return '♝'}
    else if (piece?.piece==='Cavalier'&&piece.couleur==='Noir'){return '♞'}
    else if (piece?.piece==='Pion'&&piece.couleur==='Noir'){return '♟'}
    else {return  ''};

  }

  decision(l: number,c:number):void{
    const position:Case= {ligne:l,colonne:c};
    const etat = this.etat();
    const piece : Piece |null = getPiece(etat.plateau, position);
    const depart = this.selection();

    if (depart===null) {   
      if (piece !==null && piece.couleur ===etat.joueur){
        this.selection.set(position);
      }
    } 
    else if (memeCase(depart, position)) {      
        this.selection.set(null);
    }
    else if ( piece !== null && piece.couleur ===etat.joueur ){
      this.selection.set(position);
    }
    else{
      if (this.estPossible(l,c)){

      const coup: Coup = { caseDepart: depart, caseArrive: position };
      const nouvelEtat: EtatDeLaPartie = jouer(etat, coup);
      this.etat.set(nouvelEtat);
      this.selection.set(null);
      }
      else{
        return;
      }
    }
  }
  estPossible(l: number, c: number): boolean{
    const position : Case = {ligne:l,colonne:c}
      return this.destinations().some((destination) => memeCase(destination, position));
  }
}
