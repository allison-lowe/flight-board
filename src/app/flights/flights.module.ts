import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlightsComponent } from './flights.component';
import { FlightListComponent } from './components/flight-list/flight-list.component';
import { FlightDetailComponent } from './components/flight-detail/flight-detail.component';

@NgModule({
  declarations: [
    FlightsComponent,
    FlightListComponent,
    FlightDetailComponent
  ],
  imports: [
    CommonModule  
  ]
})
export class FlightsModule {}
