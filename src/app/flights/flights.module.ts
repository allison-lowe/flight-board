import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlightsComponent } from './flights.component';
import { FlightListComponent } from './components/flight-list/flight-list.component';
import { FlightDetailComponent } from './components/flight-detail/flight-detail.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    FlightsComponent,
    FlightListComponent,
    FlightDetailComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class FlightsModule {}
