import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { Flight } from '../../../models/flight.model';

@Component({
  selector: 'app-flight-list',
  templateUrl: './flight-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlightListComponent {
  @Input() flights: Flight[] | null = [];
  @Output() select = new EventEmitter<Flight>();

  trackById(_: number, flight: Flight) {
    return flight.id;
  }
}
