import { inject, Service, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { ApiResponseGenres, ApiResponseMovies, MoviePayload } from '../common/models/movie.model';
import { enviroment } from '../enviroment/enviroment';
import { firstValueFrom } from 'rxjs';

@Service()
export class MovieService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  // Paginación
  readonly currentPage = signal(1);
  readonly pageSize = signal(10);

  // Variables control mutaciones
  readonly isMutating = signal(false);
  readonly mutationError = signal<string | null>(null);

  // Get películas | return -> movie[]
  readonly moviesResource = httpResource<ApiResponseMovies>(() => ({
    url: enviroment.baseUrl + '/paginated',
    params: {
      page: this.currentPage(),
      limit: this.pageSize(),
    },
  }));

  // Get géneros | return -> string[]
  readonly genresResource =
    httpResource<ApiResponseGenres>(() => enviroment.baseUrl + '/genres');

  constructor(){
    document.addEventListener('visibilitychange', ()=>{
      if(document.visibilityState === 'visible'){
        this.reloadAll();
      }
    });
  }

  private reloadAll() {
    this.moviesResource.reload();
    this.genresResource.reload();
  }

  setPage(page: number){
    if(page >= 1) this.currentPage.set(page);
  }

  // Post Pelicula DTO
  async createMovie(payload: MoviePayload): Promise<void>{ //payload es un objeto Movie sin id como un DTO
    this.isMutating.set(true);
    this.mutationError.set(null); //Reseteamos error por si tenemos error previo.

    try{
      await firstValueFrom(this.httpClient.post(enviroment.baseUrl, payload)); //Recoger Observable del Post le pasamos en el body el objeto movie sin id
      this.reloadAll();
    }catch (error){
      console.log(error);//Para debugging
      this.mutationError.set('No se pudo crear la película');
      throw error;
    }finally{
      this.isMutating.set(false);
    }
  }

  async updateMovie(id: string, payload: MoviePayload): Promise<void>{
    this.isMutating.set(true);
    this.mutationError.set(null); //Reseteamos error por si tenemos error previo.

    try {
      await firstValueFrom(this.httpClient.put(enviroment.baseUrl + '/update/' + id, payload)); //Recoger Observable del Update le pasamos en el body el objeto movie sin id
      this.reloadAll();
    } catch (error) {
      console.log(error); //Para debugging
      this.mutationError.set('No se pudo actualizar la película');
      throw error;
    } finally {
      this.isMutating.set(false);
    }
  }

  async deleteMovie(id: string): Promise<void>{
    this.isMutating.set(true);
    this.mutationError.set(null); //Reseteamos error por si tenemos error previo.

    try{
      await firstValueFrom(this.httpClient.delete(enviroment.baseUrl + '/delete/' + id));

      const currentItems = this.moviesResource.value()?.data ?? [];
      if(currentItems.length === 1 && this.currentPage() > 1){
        this.currentPage.update(page => page - 1);
      }else{
        this.reloadAll();
      }
    }catch (error){
      console.log(error);
      this.mutationError.set('No se pudo eliminar la película')
    }finally{
      this.isMutating.set(false);
    }

  }

}
