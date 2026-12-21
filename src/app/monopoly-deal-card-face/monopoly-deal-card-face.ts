import { Component, Input } from '@angular/core';
import { MonoDealCard } from '../satchel';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-monopoly-deal-card-face',
  imports: [FontAwesomeModule],
  templateUrl: './monopoly-deal-card-face.html',
  styleUrl: './monopoly-deal-card-face.scss'
})
export class MonopolyDealCardFace {
  @Input() monoCard!: MonoDealCard;
}
