import { Component, computed, inject, signal } from '@angular/core';
import { MovieService } from '../../../services/movie-service';
import { Movie, MoviePayload } from '../../../common/models/movie.model';
import { form, max, min, minLength, required, submit } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-inicio-component',
  styleUrl: './inicio-component.css',
  templateUrl: './inicio-component.html',
})
export class InicioComponent {
  private readonly movieService: MovieService = inject(MovieService);

  readonly editingId = signal<string | null>(null);
  readonly newGenreInput = signal('');
  private readonly customCreatedGenres = signal<string[]>([]);
  adminMovies = signal<boolean>(false);

  readonly formModel = signal<MoviePayload>(this.getEmptyModel());

  readonly movieForm = form(this.formModel, schema =>{
    required(schema.title, {message: 'Título es obligatorio'});
    minLength(schema.title, 2, {message: 'Mínimo 2 caracteres'});
    required(schema.director, { message: 'director es obligatorio' });
    required(schema.plot, { message: 'Plot es obligatorio' });
    required(schema.poster, { message: 'Poster es obligatorio' });
    required(schema.year, { message: 'Año es obligatorio' });
    min(schema.year, 1888, {message: 'El año debe ser igual o posterior a 1888'});
    max(schema.year, new Date().getFullYear, {message: 'El año debe ser igual o anterior a' +new Date().getFullYear()+ "."});
    min(schema.imdb.rating, 0, { message: 'El rating debe ser igual o posterior a 0' });
    max(schema.imdb.rating, 10, {
      message: 'El rating como máximo es 10',
    });
    min(schema.imdb.votes, 0,{message: 'El numero de votos tiene que ser positivo'});
    minLength(schema.genres, 1, {message: 'Selecciona o crea al menos un género'});
  });

  readonly availableGenres = computed(() => {
    const dbGenres = this.movieService.genresResource.value()?.data ?? [];
    const merged = new Set([...dbGenres, ...this.customCreatedGenres()]);

    return Array.from(merged).sort((a,b)=> a.localeCompare(b));
  });


  readonly totalPages = computed(() =>{
    const info = this.movieService.moviesResource.value()?.info;
    if(!info) return 1;
    const total = Number(info.total);
    const size = Number(info.pageSize) || this.movieService.pageSize();

    return Math.max(1, Math.ceil(total / size));
  });

  readonly pagesArray = computed(() => Array.from({length: this.totalPages()}, (_,i)=> i +1))

  toggleGenre(genre: string){
    this.formModel.update(current =>{
      const exists = current.genres.includes(genre);
      const updateGenres = exists ? current.genres.filter(g => g !== genre) : [...current.genres, genre];

      return {...current, genres: updateGenres};
    });

    this.movieForm.genres().markAsTouched();
  }

  addCustomGenre(){
    const raw = this.newGenreInput().trim();
    if(!raw) return;
    const formatted = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
    this.customCreatedGenres.update(list => list.includes(formatted) ? list: [...list, formatted]);
    if(!this.formModel().genres.includes(formatted)){
      this.toggleGenre(formatted);
    }
    this.newGenreInput.set('');
  }

  startEdit(movie: Movie){
    this.editingId.set(movie._id);
    this.formModel.set({
      title: movie.title,
      year: movie.year,
      director: movie.director,
      plot: movie.plot,
      poster: movie.poster,
      genres: [...movie.genres],
      imdb: {
        rating: movie.imdb.rating,
        votes: movie.imdb.votes,
      },
    });
    this.movieForm().reset();
    window.scrollTo({top: 0, behavior: 'smooth'});

    if(this.adminMovies() === false) this.adminMovies.set(true);

  }

  cancelEdit(){
    this.editingId.set(null);
    this.formModel.set(this.getEmptyModel());
    this.movieForm().reset();
  }

  async onSubmit(event: Event){
    event.preventDefault();
    this.movieForm.genres().markAsTouched();
    await submit(this.movieForm, async (formTree) =>{
      const payload = formTree().value();
      const id = this.editingId();
      if(id){
        await this.movieService.updateMovie(id, payload);
      }else{
        await this.movieService.createMovie(payload);
      }

      this.customCreatedGenres.set([]);
      this.cancelEdit();
    });

  }

  async remove(id: string){
    if(this.editingId() === id) this.cancelEdit();

    await this.movieService.deleteMovie(id);
  }

  showAdmin(){
    this.adminMovies.update(data => !data);
  }

  private getEmptyModel(): MoviePayload {
    return {
      title: '',
      year: new Date().getFullYear(),
      director: '',
      plot: '',
      poster: '',
      genres: [],
      imdb: {
        rating: 0,
        votes: 0
      },
    };
  }
}
