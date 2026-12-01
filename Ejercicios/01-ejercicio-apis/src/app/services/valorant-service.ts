import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';
import { ValorantAgent, ValorantApiResponse } from '../common/models/valorant.model';
import { enviroment } from '../enviroment/enviroment';

@Service()
export class ValorantService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getAgents(): Observable<ValorantApiResponse | null> {
    return this.httpClient.get<ValorantApiResponse>(enviroment.UrlValorant).pipe(
      catchError((error) => {
        console.log(error);
        return of(null);
      }),
    );
  }

  getAgentById(id: string): Observable<ValorantAgent | null> {
    return this.httpClient
      .get<{ status: number; data: ValorantAgent }>(enviroment.UrlValorant + '/' + id)
      .pipe(
        map((response) => response.data),
        catchError((error) => {
          console.log(error);
          return of(null);
        }),
      );
  }
}
