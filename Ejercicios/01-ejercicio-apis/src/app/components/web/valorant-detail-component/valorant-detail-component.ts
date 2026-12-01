import { Component, inject, input } from '@angular/core';
import { ValorantService } from '../../../services/valorant-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [JsonPipe],
  selector: 'app-valorant-detail-component',
  styleUrl: './valorant-detail-component.css',
  templateUrl: './valorant-detail-component.html',
})
export class ValorantDetailComponent {
  id = input.required<string>();
  private readonly valorantService: ValorantService = inject(ValorantService);

  resourceAgent = rxResource({
    params: () => ({ idAgent: this.id() }),
    stream: ({ params }) => {
      console.log('Id recibido: ' + params.idAgent);
      return this.valorantService.getAgentById(params.idAgent);
    },
  });
}
