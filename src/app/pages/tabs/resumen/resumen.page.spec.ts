import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResumenPage } from './resumen.page';
import { DBService } from '../../../services/db.service';
import { ApiService } from '../../../services/api.service';
import { ToastController } from '@ionic/angular';
import { of } from 'rxjs';

describe('ResumenPage', () => {
  let component: ResumenPage;
  let fixture: ComponentFixture<ResumenPage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResumenPage],
      providers: [
        { provide: DBService, useValue: {} },
        { provide: ApiService, useValue: { obtenerPlatosRecomendados: () => of([]) } },
        { provide: ToastController, useValue: {} }
      ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(ResumenPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});