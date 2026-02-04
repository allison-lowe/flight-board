import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FlightService } from '../core/services/flight.service';
import { Flight } from '../models/flight.model';

@Component({
  selector: 'app-flights',
  templateUrl: './flights.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlightsComponent {
  private flightsSubject = new BehaviorSubject<Flight[]>([]);
  private statusFilter$ = new BehaviorSubject<string>('All');

  flights$ = combineLatest([
    this.flightsSubject,
    this.statusFilter$
  ]).pipe(
    map(([flights, status]) =>
      status === 'All' ? flights : flights.filter(f => f.status === status)
    )
  );

  selectedFlight?: Flight;
  flightForm: FormGroup;

  constructor(
    private flightService: FlightService,
    private fb: FormBuilder
  ) {
    this.flightForm = this.fb.group({
      number: ['', Validators.required],
      origin: ['', Validators.required],
      destination: ['', Validators.required],
      status: ['On Time', Validators.required]
    });

    this.flightService.getFlights().subscribe(flights => {
      this.flightsSubject.next(flights);
    });
  }

  filter(status: string) {
    this.statusFilter$.next(status);
  }

  selectFlight(flight: Flight) {
    this.selectedFlight = flight;
  }

  addFlight() {
    if (this.flightForm.invalid) return;

    const newFlight: Flight = {
      id: Date.now(),
      ...this.flightForm.value
    };

    this.flightsSubject.next([
      ...this.flightsSubject.value,
      newFlight
    ]);

    this.flightForm.reset({ status: 'On Time' });
  }
}
