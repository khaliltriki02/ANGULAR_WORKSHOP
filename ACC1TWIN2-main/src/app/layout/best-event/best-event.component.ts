import { Component } from '@angular/core';
import { EventsService } from '../../shared/service/events.service';
import { Eventy } from '../../model/eventy';


@Component({
  selector: 'app-best-event',
  templateUrl: './best-event.component.html',
  styleUrl: './best-event.component.css'
})
export class BestEventComponent {
  searchTerm = '';
    events:Eventy[]=[];
    constructor(private eventS : EventsService) {
    }
    ngOnInit() {
      this.events=this.eventS.events
    }

}
