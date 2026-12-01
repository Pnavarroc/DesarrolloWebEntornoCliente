import { Component, computed, inject } from '@angular/core';
import { ValorantService } from '../../../services/valorant-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-valorant-component',
  styleUrl: './valorant-component.css',
  templateUrl: './valorant-component.html',
})
export class ValorantComponent {
  private readonly valorantService: ValorantService = inject(ValorantService);

  apiResponse = toSignal(this.valorantService.getAgents());

  agents = computed(() => {
    const resp = this.apiResponse();
    if (resp) return resp.data;
    else return [];
  });

  //Mientras esperamos respuesta
  isLoading = computed(() => this.apiResponse() === undefined);
  //Si nos devuelve null la api es que ha habido un error
  isError = computed(() => this.apiResponse === null);
}
