import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Observable, BehaviorSubject, combineLatest, map } from 'rxjs';
import { FlightService } from '../core/services/flight.service';
import { Flight } from '../models/flight.model';

@Component({
  selector: 'app-flights',
  templateUrl: './flights.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlightsComponent {
  private statusFilter$ = new BehaviorSubject<string>('All');

  flights$ = combineLatest([
    this.flightService.getFlights(),
    this.statusFilter$
  ]).pipe(
    map(([flights, status]) =>
      status === 'All' ? flights : flights.filter(f => f.status === status)
    )
  );

  selectedFlight?: Flight;

  constructor(private flightService: FlightService) {}

  filter(status: string) {
    this.statusFilter$.next(status);
  }

  selectFlight(flight: Flight) {
    this.selectedFlight = flight;
  }
}
