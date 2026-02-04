import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Flight } from '../../../models/flight.model';

@Component({
  selector: 'app-flight-detail',
  templateUrl: './flight-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlightDetailComponent {
  @Input() flight!: Flight;
}
